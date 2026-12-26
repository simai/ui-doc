<?php
declare(strict_types=1);

// Use the language codes and aliases shipped by the pinned Framework release.
// English labels are built into the components.
function ui_doc_framework_language_file(string $locale, array $index): ?string
{
    $locale = strtolower($locale);
    $base = explode('-', $locale, 2)[0];
    if ($base === 'en') {
        return null;
    }
    $aliases = $index['aliases'] ?? [];
    foreach ([$locale, $aliases[$locale] ?? null, $base, $aliases[$base] ?? null] as $code) {
        if (is_string($code) && in_array($code, $index['languages'], true)) {
            return $code . '.js';
        }
    }
    return null;
}
