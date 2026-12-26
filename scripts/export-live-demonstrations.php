#!/usr/bin/env php
<?php
declare(strict_types=1);
require_once __DIR__.'/site-base.php';
require_once __DIR__.'/framework-language-file.php';
$root=dirname(__DIR__);$build=$root.'/build_production';$base=ui_doc_site_base($root);
$lock=json_decode(file_get_contents($root.'/simai-framework.lock.json'),true,512,JSON_THROW_ON_ERROR);
$core=$base.'_docara/vendor/simai-framework/runtime/'.$lock['runtime']['ui']['commit'].'/distr/';
// These standalone documents are generated after Docara's page transforms.
$langRoot = $build . '/_docara/vendor/simai-framework/runtime/' . $lock['runtime']['ui']['commit'] . '/distr/core/lang';
$langIndex = json_decode(file_get_contents($langRoot . '/index.json'), true, flags: JSON_THROW_ON_ERROR);
$languageScript = static function (string $locale) use ($langIndex, $langRoot, $core): string {
    $file = ui_doc_framework_language_file($locale, $langIndex);
    if ($file === null) return '';
    if (!is_file($langRoot . '/' . $file)) throw new RuntimeException('Missing Framework language file: ' . $file);
    return '<script defer src="' . $core . 'core/lang/' . $file . '"></script>';
};
$page=file_get_contents($build.'/ru/index.html');
preg_match('/<link[^>]+href="([^"]+)"[^>]+data-docara-framework-asset="simai.framework.core.css"/', $page, $css);
if (!isset($css[1])) throw new RuntimeException('Core CSS missing from built document');
$files=[]; $inputs=[];
$demoCount = 0;
$fixtureCount = 0;
$config = json_decode(file_get_contents($root . '/docara.json'), true, flags: JSON_THROW_ON_ERROR);
$locales = array_filter($config['locales'], 'is_array');
$inputs['scripts/framework-language-file.php'] = hash_file('sha256', __DIR__ . '/framework-language-file.php');
$inputs['docara.json'] = hash_file('sha256', $root . '/docara.json');
$titleFile = 'examples/guide/titles.json';
$guideTitles = json_decode(file_get_contents($root . '/' . $titleFile), true, flags: JSON_THROW_ON_ERROR);
$inputs[$titleFile] = hash_file('sha256', $root . '/' . $titleFile);
$ids=['smart-composition','layout-inspector','smart-button','product-block','composition-recipe','page-editor'];
foreach ($ids as $id) {
    $source=$root.'/examples/guide/'.$id;
    foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($source)) as $input) if($input->isFile()) $inputs[substr($input->getPathname(),strlen($root)+1)]=hash_file('sha256',$input->getPathname());
    foreach ($locales as $locale => $settings) {
        $prefix = $locale === 'ru' ? '' : $settings['public_prefix'] . '/';
        if ($locale !== 'ru' && !is_file($source . '/index.' . $locale . '.html')) continue;
        $suffix = $locale === 'ru' ? '' : '.' . $locale;
        $target = $build . '/demos/guide/' . $prefix . $id;
        if (!is_dir($target)) mkdir($target,0775,true);
        if (is_dir($source.'/assets')) foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($source.'/assets')) as $f) {
            if (!$f->isFile()) continue;
            $relative = substr($f->getPathname(), strlen($source) + 1);
            if (preg_match('/\.([a-z]{2,3}(?:-[A-Za-z0-9]+)*)\.json$/', $relative, $variant)
                && isset($locales[$variant[1]])) {
                if ($variant[1] !== $locale) continue;
            } elseif ($suffix !== '' && str_ends_with($relative, '.json')
                && is_file($source . '/' . substr($relative, 0, -5) . $suffix . '.json')) {
                continue;
            }
            $dest = $target . '/' . $relative;
            if(!is_dir(dirname($dest)))mkdir(dirname($dest),0775,true);
            copy($f->getPathname(),$dest);
        }
        if ($id === 'composition-recipe') {
            $fixture = $locale === 'ru'
                ? $root . '/assets/examples/composition/header-switch.json'
                : $source . '/assets/header-switch' . $suffix . '.json';
            if (!copy($fixture, $target . '/header-switch.json')) {
                throw new RuntimeException('Cannot export guide fixture: ' . $fixture);
            }
            $fixtureCount++;
            $inputs[substr($fixture,strlen($root)+1)]=hash_file('sha256',$fixture);
        }
        $htmlSource = $source . '/index' . $suffix . '.html';
        if (!is_file($htmlSource)) throw new RuntimeException('Missing guide demonstration: ' . $htmlSource);
        $body = file_get_contents($htmlSource);
        $scriptSource = $source . '/index' . $suffix . '.js';
        if (is_file($source . '/index.js') && !is_file($scriptSource)) {
            throw new RuntimeException('Missing guide demonstration script: ' . $scriptSource);
        }
        $js=is_file($scriptSource)?'<script src="index.js" defer></script>':'';
        if ($js!=='')copy($scriptSource,$target.'/index.js');
        $title = $guideTitles[$locale][$id] ?? null;
        if (!is_string($title) || trim($title) === '') {
            throw new RuntimeException("Missing guide demonstration title: $locale/$id");
        }
        $html='<!doctype html><html lang="'.$locale.'" dir="'.$settings['direction'].'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>'.htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8').' — SIMAI Framework</title>'

        .'<link rel="stylesheet" href="'.$css[1].'">'
        .'<script>window.sfPath='.json_encode($core).';window.sfSmartPath='.json_encode($base.'_docara/framework-runtime',JSON_UNESCAPED_SLASHES).';window.SF_BOOT_CONFIG={theme:false,icons:{enabled:false,accumulate:false},smart:{base:true},minified:false};</script>'
        .$languageScript($locale).'<script src="'.$core.'core/js/core.js" defer></script>'.$js
        .'<style>body{padding:16px;margin:0;min-height:0;overflow-wrap:anywhere}project-counter,project-order,project-product,project-quantity,project-greeting{display:block}pre{max-width:100%;overflow:auto}textarea{box-sizing:border-box}button{cursor:pointer}iframe{box-sizing:border-box}</style></head><body>'.$body
        .'<script>function syncTheme(){if(parent===window)return;try{document.documentElement.dir=parent.document.documentElement.dir||"ltr";document.documentElement.classList.toggle("theme-dark",parent.document.documentElement.classList.contains("theme-dark"));document.documentElement.classList.toggle("theme-light",!parent.document.documentElement.classList.contains("theme-dark"));}catch(e){}}syncTheme();try{if(parent!==window)new MutationObserver(syncTheme).observe(parent.document.documentElement,{attributes:true,attributeFilter:["class","dir"]});}catch(e){}</script>'
        .'</body></html>';
        if (file_put_contents($target . '/index.html', $html) === false) {
            throw new RuntimeException('Cannot export demonstration: ' . $target);
        }
        $demoCount++;
        foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($target)) as $f) if($f->isFile()) $files[]=['path'=>substr($f->getPathname(),strlen($build)+1),'sha256'=>hash_file('sha256',$f->getPathname())];
    }
}
// Translate the demo data, JavaScript literals and HTML with the same dictionary.
function homeDemoTranslator(array $dictionary, array &$untranslated): array {
    $translate=static function(string $text) use ($dictionary,&$untranslated): string {
        $core=trim($text);
        if ($core==='' || in_array($core,$dictionary['keep'],true)) return $text;
        $lead=substr($text,0,strlen($text)-strlen(ltrim($text)));$trail=substr($text,strlen(rtrim($text)));
        if (array_key_exists($core,$dictionary['strings'])) return $lead.$dictionary['strings'][$core].$trail;
        if (preg_match('/[\p{Cyrillic}№]/u', $core) !== 1) return $text;
        foreach ($dictionary['patterns'] as $pattern) {
            if (preg_match('/'.$pattern['match'].'/u',$core,$m)!==1 || !isset($pattern['words'][$m[1]])) continue;
            $rest=substr($core,strlen($m[0]));
            if ($rest!=='' && !array_key_exists($rest,$dictionary['strings'])) break;
            return $lead.str_replace(['{1}','{2}'],[$pattern['words'][$m[1]],$m[2]],$pattern['replace']).($rest===''?'':$dictionary['strings'][$rest]).$trail;
        }
        $untranslated[$core]=true;
        return $text;
    };
    $translateFile=static function(string $path,string $content) use ($translate,$dictionary): string {
        $extension=pathinfo($path,PATHINFO_EXTENSION);
        if ($extension==='json') {
            $walk=static function($value) use (&$walk,$translate){
                if (is_array($value)) return array_map($walk,$value);
                return is_string($value)?$translate($value):$value;
            };
            $data=$walk(json_decode($content,true,512,JSON_THROW_ON_ERROR));
            // Values other than text, such as the person's language that the admin
            // menu gives the page.
            foreach ($dictionary['values'][$path] ?? [] as $key=>$value) {
                $node=&$data;
                foreach (explode('.',$key) as $step) {
                    if (!is_array($node) || !array_key_exists($step,$node)) throw new RuntimeException('Home demonstrations: '.$path.' has no '.$key);
                    $node=&$node[$step];
                }
                $node=$value;
                unset($node);
            }
            return json_encode($data,JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
        }
        if ($extension==='js') return preg_replace_callback('/`((?:[^`\\\\]|\\\\.)*)`|\'((?:[^\'\\\\\n]|\\\\.)*)\'|"((?:[^"\\\\\n]|\\\\.)*)"/',
            static function(array $m) use ($translate): string {
                $quote = $m[0][0];
                $literal = substr($m[0], 1, -1);
                $parts = preg_split('/(\$\{[^}]*\})/', $literal, -1, PREG_SPLIT_DELIM_CAPTURE);
                foreach ($parts as &$part) {
                    if (str_starts_with($part, '${')) continue;
                    $translated = $translate($part);
                    if ($translated !== $part) $part = addcslashes($translated, "\\\r\n" . $quote);
                }
                return $quote . implode('', $parts) . $quote;
            },$content);
        if ($extension==='html') {
            $parts=static fn(string $value): string=>implode('|',array_map(static function(string $part) use ($translate): string {
                return preg_match('/\A([a-z-]+:)(.*)\z/s',$part,$m)===1?$m[1].$translate($m[2]):$translate($part);
            },explode('|',$value)));
            $content=preg_replace('/<!--.*?-->/s','',$content);
            return preg_replace_callback('/>([^<>]+)<|="([^"]*)"/',static fn(array $m): string=>isset($m[2])?'="'.htmlspecialchars($parts($m[2]), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8', false).'"':'>'.htmlspecialchars($parts($m[1]), ENT_NOQUOTES | ENT_SUBSTITUTE, 'UTF-8', false).'<',$content);
        }
        return $content;
    };
    return [$translate, $translateFile];
}

// The administrative interface on the home page (examples/home/admin): a
// standalone page rather than a sandboxed example frame, because it runs its
// own data host, reads its data files and opens records in place. Its
// components come from the product package the site pins (the lock's
// package_projections), so the page declares that package to the Loader the
// way the documentation pages do. Links inside it never navigate (index.js).
// The home page showcase (examples/home/showcase): tabs of the admin, the chat
// and the editor. The admin is the page above in a frame; the chat and the
// editor come from the same product package and are made when their tab opens.
// The components come from the component sets the site serves (admin, view,
// chat, editor, mail): the page declares every set the lock projects, each by
// its base alone (the Loader's set form), as the documentation pages do.
$packageBoot=[];
foreach (array_keys($lock['package_projections'] ?? []) as $packageName) {
    $mount=$lock['package_projections'][$packageName]['mount'] ?? null;
    if (!is_string($mount) || preg_match('~\A_docara/framework-packages/'.$packageName.'/[0-9a-f]{40}\z~', $mount) !== 1) throw new RuntimeException('Admin demonstration: package '.$packageName.' mount missing from the lock');
    $packageBoot[$packageName]=isset($lock['package_projections'][$packageName]['files']['set.json']) ? $base.$mount.'/smart' : ['base'=>$base.$mount.'/smart'];
}
// Icons through the Loader's own icon subset (about 100 KB for both pages):
// the menu and the list use many more glyphs than the documentation's subset
// carries, some of them filled, and the subset follows each icon's own axes.
// The pages load the minified files, as the documentation pages do: with
// minified off the Loader took core-loader.js, smart-base.js and every
// component's plain script and stylesheet, more than half of the home page's
// bytes.
$adminBoot=['theme'=>false,'icons'=>['enabled'=>true,'accumulate'=>false],'smart'=>['base'=>true],'minified'=>true,'packages'=>$packageBoot];
$themeFirst='<script>(function(){var d=window.matchMedia("(prefers-color-scheme: dark)").matches;try{if(parent!==window)d=parent.document.documentElement.classList.contains("theme-dark");}catch(e){}document.documentElement.classList.toggle("theme-dark",d);document.documentElement.classList.toggle("theme-light",!d);})();</script>';
$themeSync='<script>function syncTheme(){if(parent===window)return;try{var d=parent.document.documentElement.classList.contains("theme-dark");document.documentElement.classList.toggle("theme-dark",d);document.documentElement.classList.toggle("theme-light",!d);}catch(e){}}try{if(parent!==window)new MutationObserver(syncTheme).observe(parent.document.documentElement,{attributes:true,attributeFilter:["class"]});}catch(e){}</script>';
$boot='<script>window.sfPath='.json_encode($core,JSON_UNESCAPED_SLASHES).';window.sfSmartPath='.json_encode($base.'_docara/framework-runtime',JSON_UNESCAPED_SLASHES).';window.SF_BOOT_CONFIG='.json_encode($adminBoot,JSON_UNESCAPED_SLASHES).';</script>';
$homeLocales = ['ru' => ''];
foreach ($locales as $tag => $settings) {
    if ($tag !== 'ru' && is_file($root . '/examples/home/i18n/' . $tag . '.json')) {
        $homeLocales[$tag] = $settings['public_prefix'] . '/';
    }
}
if (!isset($homeLocales['en'])) throw new RuntimeException('Missing English home demo dictionary');
// Older pages may link to the shared Russian URL. Resolve its locale from
// the embedding page or from a same-site referring documentation page.
$routeMap = json_encode($homeLocales, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
$basePath = json_encode($base, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
$toLocalized = '<script>(()=>{const routes='.$routeMap.',base='.$basePath.';let prefix;try{if(parent!==window)prefix=routes[parent.document.documentElement.lang];}catch{}if(prefix===undefined&&document.referrer){const url=new URL(document.referrer);if(url.origin===location.origin&&url.pathname.startsWith(base))prefix=Object.values(routes).find(p=>p&&url.pathname.slice(base.length).startsWith(p));}const home=base+"demos/home/";if(prefix&&location.pathname.startsWith(home))location.replace(home+prefix+location.pathname.slice(home.length)+location.search+location.hash);})();</script>';
// The page holds the box (owner C463). The utility classes of a page's own
// markup (flex, h-full, p-4, gap-2 ...) are drawn by small sheets the Loader
// fetches after core.js has run; until then the page stood without its layout
// and took it in steps (the menu column full width, the list moving four times).
// The sheets that hold those classes are linked in the head: the same files at
// the same addresses the Loader asks for later, so nothing is fetched twice.
$utilityRoot=$build.'/_docara/vendor/simai-framework/runtime/'.$lock['runtime']['ui']['commit'].'/distr/utility';
$utilitySheets=static function(string $markup) use ($utilityRoot,$core): string {
    preg_match_all('/\bclass="([^"]*)"/',$markup,$found);
    $classes=array_values(array_filter(array_unique(preg_split('/\s+/',implode(' ',$found[1])))));
    if ($classes===[]) return '';
    $sheets=glob($utilityRoot.'/*/default/css/default.min.css');
    if ($sheets===[] || $sheets===false) throw new RuntimeException('Home demonstrations: no utility sheets under '.$utilityRoot);
    $links='';
    foreach ($sheets as $sheet) {
        $css=file_get_contents($sheet);
        foreach ($classes as $class) {
            if (preg_match('/\.'.preg_quote(str_replace('/','\\/',$class),'/').'[{,]/',$css)!==1) continue;
            $links.='<link rel="stylesheet" href="'.$core.'utility/'.basename(dirname($sheet,3)).'/default/css/default.min.css">';
            break;
        }
    }
    return $links;
};
$homeDemos=[
    'admin'=>['html'=>'class="max-h-screen h-full" data-sf-density="compact"','title'=>'Административный интерфейс','modules'=>['index.js','demo.js'],'body'=>'class="flex h-full"'],
    'showcase'=>['html'=>'','title'=>'Что можно собрать','modules'=>['index.js'],'body'=>''],
];
foreach ($homeLocales as $language => $prefix) {
    $untranslated = [];
    $registerWords = '';
    if ($language === 'ru') {
        $tr = static fn(string $path, string $content): string => $content;
    } else {
        $dictPath = 'examples/home/i18n/' . $language . '.json';
        $inputs[$dictPath] = hash_file('sha256', $root . '/' . $dictPath);
        $dictionary = json_decode(file_get_contents($root . '/' . $dictPath), true, flags: JSON_THROW_ON_ERROR);
        [$translate, $tr] = homeDemoTranslator($dictionary, $untranslated);
        if (!empty($dictionary['components'])) {
            $words = json_encode($dictionary['components'], JSON_THROW_ON_ERROR | JSON_HEX_TAG | JSON_UNESCAPED_UNICODE);
            $registerWords = '<script>(()=>{const register=()=>SF.language.registerAll(document.documentElement.lang,' . $words . ');if(window.SF?.language)register();else window.addEventListener("sf-loader-init",register,{once:true});})();</script>';
        }
    }
    foreach ($homeDemos as $name=>$demo) {
        $source=$root.'/examples/home/'.$name;
        $target=$build.'/demos/home/'.$prefix.$name;
        if (!is_dir($target)) mkdir($target,0775,true);
        foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($source, FilesystemIterator::SKIP_DOTS)) as $input) {
            if (!$input->isFile()) continue;
            $relative=substr($input->getPathname(),strlen($source)+1);
            $inputs[substr($input->getPathname(),strlen($root)+1)]=hash_file('sha256',$input->getPathname());
            if ($relative==='index.html') continue;
            $dest=$target.'/'.$relative;
            if(!is_dir(dirname($dest)))mkdir(dirname($dest),0775,true);
            file_put_contents($dest,$tr($name.'/'.$relative,file_get_contents($input->getPathname())));
        }
        $title=$language==='ru'?$demo['title']:$translate($demo['title']);
        $html='<!doctype html><html lang="'.$language.'" dir="'.$locales[$language]['direction'].'"'.($demo['html']!==''?' '.$demo['html']:'').'><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>'.$title.'</title>'
            .($language==='ru'?$toLocalized:'')
            .'<link rel="stylesheet" href="'.$css[1].'">'
            .$utilitySheets('<html '.$demo['html'].'><body '.$demo['body'].'>'.file_get_contents($source.'/index.html'))
            .'<link rel="stylesheet" href="index.css">'
            .$themeFirst.$boot.$languageScript($language).$registerWords
            .'<script src="'.$core.'core/js/core.min.js" defer></script>'
            .implode('',array_map(static fn(string $module): string=>'<script type="module" src="'.$module.'"></script>',$demo['modules'])).'</head>'
            .'<body'.($demo['body']!==''?' '.$demo['body']:'').'>'.$tr('index.html',file_get_contents($source.'/index.html'))
            .$themeSync
            .'</body></html>';
        if (file_put_contents($target . '/index.html', $html) === false) {
            throw new RuntimeException('Cannot export demonstration: ' . $target);
        }
        $demoCount++;
        foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($target, FilesystemIterator::SKIP_DOTS)) as $f) if($f->isFile()) $files[]=['path'=>substr($f->getPathname(),strlen($build)+1),'sha256'=>hash_file('sha256',$f->getPathname())];
    }
    if ($untranslated !== []) throw new RuntimeException('Missing home demo text for ' . $language . ': ' . implode(' | ', array_keys($untranslated)));
}

usort($files,static fn($a,$b)=>strcmp($a['path'],$b['path']));ksort($inputs);
file_put_contents($build.'.docara/standalone-examples.json',json_encode(['schema'=>'docara.standalone_examples.v1','generator_sha256'=>hash_file('sha256',__FILE__),'inputs_sha256'=>hash('sha256',json_encode($inputs)),'files'=>$files],JSON_PRETTY_PRINT|JSON_UNESCAPED_SLASHES)."\n");
echo json_encode(['status'=>'pass','live_demonstrations'=>$demoCount,'verified_fixtures'=>$fixtureCount])."\n";
