// The site is not ready for use (owner, 19 Dec 2026): search engines are asked not to list it. The tag only works while
// robots.txt lets crawlers read the page, so a Disallow there would quietly undo it. Remove this file at release 1.
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');

test('index.html asks search engines not to list the site', () => {
  expect(html).toMatch(/<meta name="robots" content="noindex"\s*\/?>/);
});

test('robots.txt still lets crawlers read the page, so they can see the tag', () => {
  expect(robots).not.toMatch(/^\s*Disallow:\s*\/\s*$/m);
});
