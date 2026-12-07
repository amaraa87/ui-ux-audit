"""Regenerate references/rules/*.md from a rules JSON file (a list of rules with id, area, title, rule, detect,
applies_to, pages, severity and sources; optionally wcag, the success criterion a rule restates).

    python3 build-rules.py [/path/to/rules.json]   (default: ../data/rules.json, the copy kept with the skill)

One file per audit step, so a step loads only its own rules. Ids lose their source prefix, in headings and where
one rule's text names another; each rule keeps its source links. Mongolian texts, finding templates and the
quote that backs a rule stay in the source file.
"""
import json
import os
import re
import sys

GROUPS = [  # (file, title, areas) in the order the audit walks a site
    ('navigation', 'Home page and navigation', ['home', 'navigation']),
    ('lists', 'Lists, filters and sorting', ['list']),
    ('detail', 'Detail pages and media', ['detail', 'media']),
    ('forms', 'Forms and error messages', ['forms', 'errors']),
    ('checkout', 'Checkout, booking, inquiry and accounts', ['checkout-inquiry', 'account']),
    ('search', 'Search', ['search']),
    ('app', 'Web apps: states, feedback and data', ['app']),
    ('mobile', 'Mobile', ['mobile']),
    ('accessibility', 'Accessibility', ['accessibility']),
    ('visual', 'Visual design', ['visual']),
    ('motion', 'Motion and interaction feel', ['motion']),
    ('trust-content', 'Trust and content', ['trust', 'content']),
    ('performance', 'Performance', ['performance']),
]
# Rules about running an audit are not checks on a site, and several assume a test site that may be written to.
# What applies to a read-only review is in references/method.md.
SKIPPED = {'method'}
HOW = {'dom': 'measure on the page', 'spec': 'read the content', 'human': 'judge'}


def main(src):
    rules = json.load(open(src, encoding='utf-8'))
    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'references', 'rules')
    os.makedirs(here, exist_ok=True)
    known = {a for _, _, areas in GROUPS for a in areas}
    missing = {r['area'] for r in rules} - known - SKIPPED
    assert not missing, f'areas without a file: {missing}'
    short = lambda text: re.sub(r'\b(?:baymard|own)\.(?=[a-z-]+\.[a-z])', '', text)
    total = 0
    for name, title, areas in GROUPS:
        part = [r for r in rules if r['area'] in areas]
        part.sort(key=lambda r: ({'high': 0, 'medium': 1, 'low': 2}[r['severity']], r['id']))
        index = [f"- {r['id'].split('.', 1)[1]} ({r['severity']}): {r['title']['en']}" for r in part]
        lines = [f'# {title}: {len(part)} rules', '',
                 'Read the contents list, then only the entries that fit the task: search this file for `### <id>`.',
                 '', '## Contents', ''] + index + ['', '## Rules', '',
                 'Highest severity first. Each rule: id, severity, how to check it, the site types and pages it '
                 'fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. '
                 'A check describes the whole test: on a live site run the read-only part and report the rest as not tested.', '']
        for r in part:
            rid = r['id'].split('.', 1)[1]
            fits = ', '.join(r['applies_to']) + ' / ' + ', '.join(r['pages'])
            lines += [f"### {rid}: {r['title']['en']}",
                      f"{r['severity']} | {HOW[r['detect']['from']]} | {fits}",
                      '', short(r['rule']), '', f"Check: {short(r['detect']['how'])}", '']
            if r.get('wcag'):
                lines += [f"WCAG 2.2: {r['wcag']}", '']
            lines += ['Sources: ' + ' '.join(r['sources']), '']
        open(os.path.join(here, name + '.md'), 'w', encoding='utf-8').write('\n'.join(lines))
        total += len(part)
        print(f'{name}.md {len(part)}')
    skipped = sum(r['area'] in SKIPPED for r in rules)
    assert total == len(rules) - skipped
    print(total, 'rules;', skipped, 'process rules left in the source file')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'rules.json'))
