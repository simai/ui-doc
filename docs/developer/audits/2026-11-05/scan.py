#!/usr/bin/env python3
"""Read-only source inventory. Run from any cwd; writes only beside this script.

Findings are candidates for review, not runtime or semantic acceptance.
"""
import collections
import csv
import hashlib
import json
from pathlib import Path
import re
import subprocess

OUT = Path(__file__).resolve().parent
ROOT = OUT.parents[3]
RENAMES = dict(zip(
    'data-view table property-view line-chart bar-chart pie-chart sparkline parts-bar icon-button copy-button close code-input color country-code datepicker image-field lookup quantity rich-text textarea avatars context-menu page-header site-header inline-editor content-editor composition-overlay thread-list change-confirm tooltip help-mark message-log metric download-file range-slider'.split(),
    'view view-table view-properties chart-line chart-bar chart-pie chart-sparkline chart-parts button-icon button-copy button-close input-code input-color input-country input-date input-image input-lookup input-quantity input-rich input-textarea avatar-group menu-context header-page header-site editor-inline editor-content editor-overlay chat-threads confirm-change popover popover view-feed chart-metric file-download slider-range'.split(),
))
RENAMES = {'sf-' + k: 'sf-' + v for k, v in RENAMES.items()}
OLD = re.compile(r'(?<![\w-])(' + '|'.join(sorted(RENAMES, key=len, reverse=True)) + r')(?![\w-])')
TAG = re.compile(r'<(sf-[\w-]+)(?=[\s>/])')
rows, hits, examples_missing = [], [], []
pages = sorted((ROOT / 'content/ru').rglob('*.md'))
all_text = '\n'.join(p.read_text() for p in pages)
for p in pages:
    text = p.read_text()
    rel = p.relative_to(ROOT).as_posix()
    tags = sorted(set(TAG.findall(text)))
    old = sorted(set(OLD.findall(text)))
    ids = re.findall(r':::example\s*\{[^}]*\bid="([^"]+)"', text)
    missing = [x for x in ids if not (ROOT / 'examples' / x).is_dir()]
    examples_missing.extend({'page': rel, 'id': x} for x in missing)
    front = text.split('---', 2)[1] if text.startswith('---\n') else ''
    for n, line in enumerate(text.splitlines(), 1):
        for m in OLD.finditer(line):
            hits.append({'path': rel, 'line': n, 'old': m[0], 'target': RENAMES[m[0]], 'quote': line.strip()})
    notes = []
    if old: notes.append('старые имена: сверить миграцию, не заменять CSS/события автоматически')
    if missing: notes.append('проверить отсутствующие папки примеров')
    if not re.search(r'^description:', front, re.M): notes.append('нет description во front matter')
    rows.append({'path': rel, 'route': '/ru/' + (p.relative_to(ROOT/'content/ru').as_posix()[:-3].removesuffix('index').rstrip('/')) + '/', 'sha256': hashlib.sha256(p.read_bytes()).hexdigest(), 'h1_count': len(re.findall(r'^# ', text, re.M)), 'example_count': len(ids), 'tags': ' '.join(tags), 'old_tags': ' '.join(old), 'review': '; '.join(notes) or 'автоматических сигналов нет; семантика не принята'})
    rows[-1]['route'] = rows[-1]['route'].replace('//', '/')
for name, data in [('pages.csv', rows), ('rename-hits.csv', hits)]:
    with (OUT/name).open('w') as f:
        w = csv.DictWriter(f, fieldnames=list(data[0]), lineterminator='\n'); w.writeheader(); w.writerows(data)
lock = json.loads((ROOT/'simai-framework.lock.json').read_text())
registry = json.loads((ROOT/'contracts/generated/framework-contract-registry.json').read_text())
contracts = []
for e in registry['entries']:
    if e['kind'] != 'smart-component': continue
    for tag in e.get('runtime', {}).get('tags', []):
        rx = re.compile(r'(?<![\w-])' + re.escape(tag) + r'(?![\w-])')
        owners = [p.relative_to(ROOT).as_posix() for p in pages if p.relative_to(ROOT/'content/ru').parts[0] in ['smart','pro'] and rx.search(p.read_text())]
        contracts.append({'entity': e['id'], 'tag': tag, 'reference_mentions': owners, 'status': 'mentions_only' if owners else 'no_reference_mention'})
example_hits = []
for p in sorted((ROOT/'examples').rglob('*')):
    if p.is_file() and p.suffix in ['.html', '.js', '.json', '.md']:
        for n, line in enumerate(p.read_text().splitlines(), 1):
            for m in OLD.finditer(line): example_hits.append({'path': str(p.relative_to(ROOT)), 'line': n, 'old': m[0], 'target': RENAMES[m[0]]})
with (OUT/'example-rename-hits.csv').open('w') as f:
    w = csv.DictWriter(f, fieldnames=['path','line','old','target'], lineterminator='\n');w.writeheader();w.writerows(example_hits)
summary = {
    'base': subprocess.check_output(['git','rev-parse','HEAD:content'], cwd=ROOT, text=True).strip(),
    'framework_pair': lock['runtime']['pair_id'],
    'ru_pages': len(rows),
    'section_counts': dict(collections.Counter(p.relative_to(ROOT/'content/ru').parts[0] for p in pages)),
    'pages_with_old_names': sum(bool(r['old_tags']) for r in rows),
    'rename_occurrences_in_pages': len(hits),
    'example_files_with_old_names': len(set(h['path'] for h in example_hits)),
    'rename_occurrences_in_examples': len(example_hits),
    'missing_description_pages': [r['path'] for r in rows if 'нет description' in r['review']],
    'missing_example_directories': examples_missing,
    'locked_smart_reference_mentions': contracts,
    'decided_names_missing_from_locked_runtime': sorted(set(RENAMES.values()) - set(lock['runtime']['components'])),
    'note': 'Exact token matches include code, prose, migration notes and historical examples. They are review candidates, not proven bugs. Runtime not tested.'
}
(OUT/'inventory.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2)+'\n')
print(json.dumps({k:v for k,v in summary.items() if k not in ['locked_smart_reference_mentions','missing_description_pages']}, ensure_ascii=False, indent=2))
