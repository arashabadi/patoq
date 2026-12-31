"""Build the reader's topic map from the authored groups and lesson inventory."""
from html import escape

import lessons as L

MARKER = '<!-- roadmap-paths -->'


def both(en, fa):
    return f'<span lang="en">{escape(en)}</span><span lang="fa">{escape(fa)}</span>'


def render():
    source = L.page('index').folder / 'paths.json'
    groups = L.load(source)['groups']
    lessons = {lesson.id: lesson for lesson in L.LESSONS}
    listed = [id_ for group in groups for id_ in group['lessons']]
    if set(listed) != set(lessons) or len(listed) != len(lessons):
        missing = ', '.join(sorted(set(lessons) - set(listed))) or 'none'
        extra = ', '.join(sorted(set(listed) - set(lessons))) or 'none'
        raise ValueError(f'{source.name}: group every lesson once. Missing: {missing}. Unknown: {extra}.')
    label = both('All learning paths', 'همه مسیرهای یادگیری')
    out = [f'<section class="part path-library" id="all-paths"><h2>{label}</h2>']
    for group in groups:
        title = both(group['en'], group['fa'])
        out.append(f'<details class="path-group"><summary>{title}</summary><ul>')
        for id_ in group['lessons']:
            page = lessons[id_]
            out.append(f'<li><a href="{page.id}.html">{both(page.en, page.fa)}</a></li>')
        out.append('</ul></details>')
    return '\n'.join(out + ['</section>'])
