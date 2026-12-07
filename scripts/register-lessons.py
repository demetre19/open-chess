#!/usr/bin/env python3
"""Regenerates the import/registration block of systems/index.ts and tracks/index.ts from the
lesson modules on disk. A system file exports `<NAME>: Lesson[]` and `<NAME>_INFO: SystemInfo`;
a track file exports `<NAME>: Lesson[]`. Order: SYSTEM_ORDER below, then anything new, alphabetical."""
import re, pathlib
root = pathlib.Path('src/features/lessons')
# only modules the integrator has re-checked green get registered; in-progress files are ignored
VERIFIED = set(pathlib.Path('scripts/verified-lessons.txt').read_text().split())
SYSTEM_ORDER = ['london', 'stonewall', 'queens-gambit', 'catalan', 'italian', 'vienna', 'english',
                'caro-kann', 'sicilian', 'french', 'pirc', 'slav', 'kings-indian', 'nimzo', 'dutch', 'anti-london']

def exports(path):
    src = path.read_text()
    lessons = re.findall(r'export const (\w+): Lesson\[\]', src)
    infos = re.findall(r'export const (\w+_INFO): SystemInfo', src)
    return lessons, infos

# systems
sys_files = [p for p in (root / 'systems').glob('*.ts') if p.stem not in ('index', 'build') and (p.stem == 'london' or f'systems/{p.stem}' in VERIFIED)]
LONDON_VERIFIED = 'systems/london' in VERIFIED
sys_files.sort(key=lambda p: (SYSTEM_ORDER.index(p.stem) if p.stem in SYSTEM_ORDER else 99, p.stem))
imports, lesson_names, info_names = [], [], []
for p in sys_files:
    les, inf = exports(p)
    if not les:
        continue
    # london-1 is the committed exemplar registered inline; its INFO joins only once London is verified
    if p.stem == 'london' and not LONDON_VERIFIED:
        inf = []
    names = les + inf
    imports.append(f"import {{ {', '.join(names)} }} from './{p.stem}'")
    lesson_names += les
    info_names += inf
idx = root / 'systems' / 'index.ts'
s = idx.read_text()
s = re.sub(r"(?ms)^import \{[^}]*\} from '\./(?!build)[\w-]+'\n", '', s)
s = s.replace("import type { L10n, Lesson } from '../lessonData'\n", "import type { L10n, Lesson } from '../lessonData'\n" + '\n'.join(imports) + '\n')
# SYSTEMS: keep inline entries (london) and append the _INFO consts
m = re.search(r'(?s)export const SYSTEMS: SystemInfo\[\] = \[(.*?)\n\]\n', s)
body = m.group(1)
body = re.sub(r'\n  \w+_INFO,', '', body)
if LONDON_VERIFIED:
    body = re.sub(r"(?s)\n  \{\n    id: 'london'.*?\n  \},", '', body)
body = body.rstrip() + ''.join(f'\n  {n},' for n in info_names)
s = s[:m.start()] + f'export const SYSTEMS: SystemInfo[] = [{body}\n]\n' + s[m.end():]
s = re.sub(r'export const SYSTEM_LESSONS: Lesson\[\] = \[.*?\]\n', 'export const SYSTEM_LESSONS: Lesson[] = [' + ', '.join(f'...{n}' for n in lesson_names) + ']\n', s, flags=re.S)
idx.write_text(s)
print('systems:', lesson_names, info_names)

# tracks
tr_files = sorted(p for p in (root / 'tracks').glob('*.ts') if p.stem != 'index' and f'tracks/{p.stem}' in VERIFIED)
timports, tnames = [], []
for p in tr_files:
    les, _ = exports(p)
    if les:
        timports.append(f"import {{ {', '.join(les)} }} from './{p.stem}'")
        tnames += les
tidx = root / 'tracks' / 'index.ts'
t = tidx.read_text()
t = re.sub(r"(?m)^import \{[^}]*\} from '\./[\w-]+'\n", '', t)
t = t.replace("import type { Lesson } from '../lessonData'\n", "import type { Lesson } from '../lessonData'\n" + ''.join(i + '\n' for i in timports))
t = re.sub(r'export const TRACK_LESSONS: Lesson\[\] = \[.*?\]\n', 'export const TRACK_LESSONS: Lesson[] = [' + ', '.join(f'...{n}' for n in tnames) + ']\n', t, flags=re.S)
tidx.write_text(t)
print('tracks:', tnames)
