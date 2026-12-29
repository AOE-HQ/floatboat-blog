#!/usr/bin/env python3
"""Check the built marketplace against the shared resource catalog (run after build)."""
import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


class Node:
    def __init__(self, tag='', attrs=None):
        self.tag, self.attrs, self.children, self.data = tag, dict(attrs or []), [], ''

    def find(self, predicate):
        return ([self] if predicate(self) else []) + [item for child in self.children for item in child.find(predicate)]

    def text(self):
        return self.data + ''.join(child.text() for child in self.children)


class Page(HTMLParser):
    voids = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}

    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.root = Node()
        self.stack = [self.root]
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs)
        assert tag != 'a' or not any(p.tag == 'a' for p in self.stack), 'Nested anchors'
        self.stack[-1].children.append(node)
        if tag not in self.voids:
            self.stack.append(node)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                self.stack = self.stack[:i]
                return

    def handle_data(self, data):
        self.stack[-1].data += data


def find(node, tag=None, attr=None, value=None):
    return node.find(lambda n: (tag is None or n.tag == tag) and (attr is None or attr in n.attrs and (value is None or n.attrs[attr] == value)))


def labels(node):
    groups = find(node, attr='data-resource-labels')
    assert len(groups) == 1
    return [li.text().strip() for li in groups[0].children if li.tag == 'li']



def check_reachability(pages):
    graph = {}
    for source, root in pages.items():
        targets = set()
        for link in find(root, 'a', 'href'):
            href = urlsplit(urljoin(f'https://floatboat.ai{source}', link.attrs['href']))
            if href.netloc == 'floatboat.ai' and href.path in pages and href.path != source:
                targets.add(href.path)
        graph[source] = targets

    for hub in ('/skills-marketplace', '/zh/skills-marketplace'):
        same_locale = {path for path in pages if path == hub or path.startswith(hub + '/')}
        visited = {hub}
        pending = [hub]
        while pending:
            source = pending.pop()
            for target in graph[source] & same_locale - visited:
                visited.add(target)
                pending.append(target)
        assert same_locale == visited, ('Unreachable marketplace pages from ' + hub, sorted(same_locale - visited))

def main():
    # Load the actual reviewed catalog instead of duplicating its membership in this check.
    source = """
    const catalog = require("./src/lib/skills/skill-categories.ts");
    const publishers = require("./src/lib/skills/publisher-profiles.ts");
    console.log(JSON.stringify({
      locales: Object.fromEntries(["en", "zh"].map(locale => [locale, {
        public: catalog.getStoreCatalog(locale), inventory: catalog.getCatalogInventory(locale),
      }])),
      publishers: publishers.PUBLISHER_PROFILE_HANDLES.map(handle => ({
        handle, type: publishers.getPublisherProfile(handle).type,
        organizationProfile: publishers.isOrganizationProfilePublisher(handle),
      })),
    }));
    """
    catalog = json.loads(subprocess.check_output(['node', '--import', 'tsx', '-e', source], text=True))
    review = json.loads(Path("src/data/skills/review-guidance.json").read_text())
    media = json.loads(Path("src/data/skills/media-guidance.json").read_text())
    assert {k.split("/")[0] for k in media["resources"]} == set(media["publishers"])
    categories = json.loads(Path('src/data/skills/categories.json').read_text())
    for slug, category in categories.items():
        for section in ('hero', 'seo', 'intro', 'faq'):
            copy = json.dumps(category[section], ensure_ascii=False)
            assert not re.search(
                r'(?:目前|当前)(?:公开)?收录[一二三四五六七八九十0-9]+个|'
                r'currently lists (?:one|[0-9]+) |(?:one|[0-9]+) projects? (?:is|are) currently listed',
                copy, re.I), (slug, section, 'Derive counts from the catalog')
    def membership(locale):
        return {(e['id'], e['entryType'], e['authorHandle'], e['href'].removeprefix('/zh/').lstrip('/'), tuple(sorted(e['categories'])))
                for e in catalog['locales'][locale]['public']}
    assert membership('en') == membership('zh')
    pages = {}
    for file in Path('.next/server/app').rglob('*.html'):
        if 'skills-marketplace' not in str(file):
            continue
        page = Page(file.read_text())
        canonical = find(page.root, 'link', 'rel', 'canonical')
        if canonical:
            route = urlsplit(canonical[0].attrs['href']).path
            assert route not in pages, ('Duplicate canonical', route)
            pages[route] = page.root
    checked = 0
    comparisons = {}
    reference_owners = {}
    for route, page in pages.items():
        for anchor in find(page, 'a', 'href'):
            target = urlsplit(urljoin('https://floatboat.ai'+route, anchor.attrs['href']))
            if target.netloc == 'floatboat.ai' and target.fragment and target.path in pages:
                assert len(find(pages[target.path], attr='id', value=unquote(target.fragment))) == 1, (route, target)

    for locale, prefix in [('en', ''), ('zh', '/zh')]:
        entries = catalog['locales'][locale]['public']
        inventory = catalog['locales'][locale]['inventory']
        assert all(e['categories'] and set(e['categories']) <= categories.keys() for e in entries), locale
        guides = {**media['resources'], **review['resources']}
        for handle, copy in {**media['publishers'], **review['publishers']}.items():
            publisher = pages[f'{prefix}/skills-marketplace/{handle}']
            assert any(node.text().strip() == copy[locale][0] for node in find(publisher, 'h2')), handle
        video_guides = {
            **{k: v['kind'] for k, v in media['resources'].items()},
            'fal-ai-community/fal-video-generation': 'skill',
            'runwayml/runway-cli': 'cli',
            'lightricks/ltx-desktop': 'desktop',
        }
        review_guides = {k: v['kind'] for k, v in review['resources'].items()}
        assert {k.split('/')[0] for k in review_guides} == set(review['publishers'])
        for resource, kind in {**video_guides, **review_guides}.items():
            page = pages[f'{prefix}/skills-marketplace/{resource}']
            guide, = find(page, 'section', 'data-guide', kind)
            assert len(find(guide, 'dt')) == len(find(guide, 'dd')) == 4, resource
            assert len(find(guide, 'nav')) == 1
            if resource in guides:
                target = prefix + '/skills-marketplace/' + guides[resource]['alternate']
                assert target in pages and len(find(guide, 'a', 'href', target)) == 1, resource
        hub = pages[f'{prefix}/skills-marketplace']
        active_publishers = {e['authorHandle'] for e in entries}
        hub_sections = {
            'publishers': [f"{prefix}/skills-marketplace/{p['handle']}" for p in catalog['publishers']
                           if (p['handle'] in active_publishers or p['organizationProfile']) and p['type'] == 'Organization'],
            'browse': [e['href'] for e in entries if e['entryType'] == 'project'],
        }
        for section, expected in hub_sections.items():
            directory = find(hub, 'section', 'id', section)[0]
            rows = find(directory, 'li', 'data-directory-row')
            assert [find(row, 'a')[0].attrs['href'] for row in rows] == expected, (locale, section)
        public_paths = {e['href'] for e in entries}
        assert len(public_paths) == len(entries) == len({e['id'] for e in entries}), locale
        assert active_publishers <= {p['handle'] for p in catalog['publishers']}
        base = f'{prefix}/skills-marketplace/'
        details = {url for url in pages if url.startswith(base)
                   and url[len(base):].count('/') == 1 and not url.startswith(base + 'categories/')}
        references = set()
        reference_owners[locale] = set()
        category_paths = set()
        expected_reference_publishers = {
            f"{prefix}/skills-marketplace/{p['handle']}" for p in catalog['publishers']
            if p['handle'] not in active_publishers and not p['organizationProfile']
        }
        category_hub = pages[f'{prefix}/skills-marketplace/categories']
        reference_sections = find(category_hub, 'section', 'aria-labelledby', 'reference-publishers-title')
        assert len(reference_sections) == bool(expected_reference_publishers)
        if reference_sections:
            assert {a.attrs['href'] for a in find(reference_sections[0], 'a')} == expected_reference_publishers
        for publisher in catalog['publishers']:
            handle = publisher['handle']
            root = pages[f'{prefix}/skills-marketplace/{handle}']
            works = [e for e in entries if e['authorHandle'] == handle]
            tier = ('multiple' if len(works) > 1 else 'single' if works else
                    'profile' if publisher['organizationProfile'] else 'reference')
            summary, = find(root, 'div', 'data-publisher-tier', tier)
            assert int(summary.attrs['data-listed']) == len(works), (locale, handle)
            links = [a.attrs['href'] for a in find(summary, 'a')]
            destinations = [urlsplit(urljoin('https://floatboat.ai' + base + handle, href))
                            for href in links if not href.startswith('#')]
            direct = [u.path for u in destinations if u.hostname == 'floatboat.ai']
            expected_direct = ([base + 'categories'] if not works else
                               [works[0]['href']] if len(works) == 1 else [])
            assert direct == expected_direct, (locale, handle, direct)
            jumps = {href for href in links if href.startswith('#publisher-')}
            expected_jumps = {f"#publisher-{e['entryType']}s-title" for e in works} if len(works) > 1 else set()
            assert jumps == expected_jumps, (handle, jumps)
            if not works:
                assert f'{prefix}/skills-marketplace/categories' in links, handle
            expected_references = {
                e['href'] for e in inventory
                if e['authorHandle'] == handle and e['href'].startswith('/') and e['href'] not in public_paths
            }
            reference_sections = find(root, 'section', 'aria-labelledby', 'publisher-references-title')
            assert len(reference_sections) == bool(expected_references), (locale, handle, 'references')
            if reference_sections:
                actual = [a.attrs['href'] for a in find(reference_sections[0], 'a')]
                assert references.isdisjoint(actual), ('Reference listed twice', handle)
                assert all(url.startswith(base + handle + '/') for url in actual), (handle, actual)
                reference_owners[locale].update((handle, url[len(base):]) for url in actual)
                references.update(actual)
                assert len(actual) == len(expected_references) and set(actual) == expected_references, (locale, handle)
            for kind in ['skill', 'project']:
                selected = [e for e in entries if e['entryType'] == kind and e['authorHandle'] == handle]
                sections = find(root, 'section', 'aria-labelledby', f'publisher-{kind}s-title')
                assert len(sections) == bool(selected), (locale, handle, kind)
                if selected:
                    cards = find(sections[0], 'article')
                    assert [find(card, 'a')[0].attrs['href'] for card in cards] == [e['href'] for e in selected]
        assert public_paths.isdisjoint(references)
        assert details == public_paths | references, (locale, details ^ (public_paths | references))
        for entry in inventory:
            if entry['href'].startswith('/'):
                assert entry['href'] in pages, ('Missing existing detail route', entry['href'])
        for slug in categories:
            root = pages[f'{prefix}/skills-marketplace/categories/{slug}']
            selected = [e for e in entries if slug in e['categories']]
            panel, = find(root, 'div', 'data-category-size', str(len(selected)))
            if slug in ('video-production', 'code-review'):
                expected = video_guides if slug == 'video-production' else review_guides
                expected_paths = {prefix + '/skills-marketplace/' + item for item in expected}
                assert expected_paths == {e['href'] for e in selected}, locale
                ids = [row.attrs['data-compare'] for row in find(panel, 'tr', 'data-compare')]
                assert len(ids) >= 2 and len(ids) == len(set(ids)), ids
                if slug == 'code-review':
                    assert set(ids) == set(review_guides)
                comparisons.setdefault(locale, {})[slug] = ids
                for item in ids:
                    href = f'{prefix}/skills-marketplace/{item}'
                    assert href in {e['href'] for e in selected}, href
                    row, = find(panel, 'tr', 'data-compare', item)
                    assert len(find(row, 'a', 'href', href)) == 1, href
            assert len(find(root, 'section', 'id', 'choose')) == 1
            for kind in ['skill', 'project']:
                expected = [e for e in selected if e['entryType'] == kind]
                sections = find(root, 'section', 'id', f'category-{kind}s')
                assert len(sections) == bool(expected), (locale, slug, kind)
                if not expected:
                    continue
                cards = find(sections[0], 'article')
                assert len(cards) == len(expected), (locale, slug, kind)
                for card, entry in zip(cards, expected):
                    assert find(card, 'h3')[0].text().strip() == entry['name']
                    assert labels(card) == [t['label'] for t in entry['taxonomy']['categories'] + entry['taxonomy']['tags']]
                    target = find(card, 'a')[0].attrs['href']
                    assert target == entry['href']
                    category_paths.add(target)
            schemas = [json.loads(n.data) for n in find(root, 'script', 'type', 'application/ld+json')]
            collection = next(s for s in schemas if s.get('@type') == 'CollectionPage')['mainEntity']
            assert collection['numberOfItems'] == len(selected)
            assert [e['name'] for e in collection['itemListElement']] == [e['name'] for e in selected]
        assert category_paths == public_paths, (locale, category_paths ^ public_paths)
        print(f'{locale}: {len(details)} details, {len(public_paths)} listed, '
              f'{len(references)} references, {len(active_publishers)} active publishers')
        for entry in entries:
            if not entry['href'].startswith('/'):
                continue
            root = pages[entry['href']]
            # A paired project can share a Skill's canonical guide; its Skill labels own that page.
            if entry['entryType'] == 'project' and any(e['entryType'] == 'skill' and e['href'] == entry['href'] for e in inventory):
                continue
            profile = find(root, 'aside', 'data-profile-card')
            assert len(profile) == 1, entry['href']
            expected = [t['label'] for t in entry['taxonomy']['categories'] + entry['taxonomy']['tags']]
            assert labels(profile[0])[:len(expected)] == expected, entry['href']
            checked += 1
    assert reference_owners['en'] == reference_owners['zh']
    assert comparisons['en'] == comparisons['zh']
    sitemap = ElementTree.parse('.next/server/app/blog/sitemap.xml.body')
    marketplace_sitemap = {
        path for loc in sitemap.findall('.//{*}loc')
        if (path := urlsplit(loc.text).path).startswith(('/skills-marketplace', '/zh/skills-marketplace'))
    }
    assert set(pages) == marketplace_sitemap, ('Marketplace sitemap and built pages differ', sorted(set(pages) ^ marketplace_sitemap))
    anchors = {path: {node.attrs['id'] for node in find(root, attr='id')} for path, root in pages.items()}
    for route, root in pages.items():
        for a in find(root, 'a'):
            href = a.attrs.get('href', '')
            parts = urlsplit(href)
            if '/skills-marketplace' in parts.path:
                assert 'type=' not in parts.query and 'tag=' not in parts.query, (route, href)
                if not parts.netloc or parts.netloc == 'floatboat.ai':
                    assert parts.path in pages, (route, href)
            target = urlsplit(urljoin(f'https://floatboat.ai{route}', href))
            if target.netloc == 'floatboat.ai' and target.path in pages and target.fragment:
                assert unquote(target.fragment) in anchors[target.path], ('Missing marketplace anchor', route, href)
            if find(a, attr='data-resource-labels'):
                raise AssertionError(('Metadata links nested inside a resource link', route))
    check_reachability(pages)
    print(f'OK: {len(pages)} reachable marketplace pages, {len(categories) * 2} localized category pages, {checked} localized detail profiles; exact directory rows, publisher and category cards, metadata, schema and internal links')


if __name__ == '__main__':
    main()
