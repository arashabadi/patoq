"""Validate lesson metadata and collect the sources used by the book build."""
import json
import re

import lessons as L


def read_object(file):
    def unique(pairs):
        result = {}
        for key, value in pairs:
            if key in result:
                raise ValueError(f'duplicate key {key!r}')
            result[key] = value
        return result

    try:
        data = json.loads(file.read_text(), object_pairs_hook=unique)
        if not isinstance(data, dict):
            raise ValueError('expected an object keyed by section anchor')
        return data
    except ValueError as error:
        raise ValueError(f'{file.relative_to(L.ROOT)}: {error}') from error


def strings(value):
    return (
        isinstance(value, list) and bool(value)
        and all(isinstance(item, str) and item.strip() and item == item.strip() for item in value)
        and len(value) == len(set(value))
    )


def metadata(page, anchors):
    file = page.folder / 'knowledge.json'
    source = file.relative_to(L.ROOT)
    if not file.exists():
        return {}
    sections = read_object(file)
    for anchor, fields in sections.items():
        where = f'{source} at {anchor!r}'
        if anchor not in anchors[page.id]:
            raise ValueError(f'{where}: use an explicit section anchor from text.qmd')
        names = {'concepts', 'questions', 'related'}
        if not isinstance(fields, dict) or not fields or fields.keys() - names:
            raise ValueError(f'{where}: expected concepts, questions or related')
        if 'concepts' in fields:
            ids = fields['concepts']
            if not strings(ids) or any(not re.fullmatch(r'[a-z][a-z0-9-]*', key) for key in ids):
                raise ValueError(f'{where}: concepts must be unique lowercase slugs')
        if 'questions' in fields:
            questions = fields['questions']
            if (not isinstance(questions, dict) or questions.keys() != {'en', 'fa'}
                    or not all(strings(items) for items in questions.values())):
                raise ValueError(f'{where}: supply a nonempty question list in both en and fa')
        if 'related' in fields:
            targets = fields['related']
            if not strings(targets):
                raise ValueError(f'{where}: related must contain unique lesson#section addresses')
            for target in targets:
                lesson, _, section = target.partition('#')
                if section not in anchors.get(lesson, set()) or (lesson, section) == (page.id, anchor):
                    raise ValueError(f'{where}: {target!r} must point to another explicit section')
    return sections


def catalog():
    anchors = {page.id: set(page.sections()) for page in L.PAGES}
    return [
        {
            'id': page.id,
            'en': page.en,
            'fa': page.fa,
            'source': f'{page.place}/text.qmd',
            'license': 'CC-BY-NC-SA-4.0' if page.part == '3-nextflow' else 'MIT',
            'sections': metadata(page, anchors),
        }
        for page in L.PAGES
    ]
