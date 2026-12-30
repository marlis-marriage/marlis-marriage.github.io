const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'build');
const content = require('../src/data/generated-content.json');
const base = (process.env.DOCS_BASE_URL || '/').replace(/\/$/, '');
const hasDemo = content.recipes.some((recipe) => recipe.id === 'demo-apple-cake')
  && content.contributors.some((contributor) => contributor.id === 'demo-guest');

for (const [locale, prefix, label, title] of [
  ['de', '', 'Beigesteuert von', 'Demo-Apfelkuchen'],
  ['sk', '/sk', 'Prispel/a', 'Ukážkový jablkový koláč'],
]) {
  test(`${locale}: recipe and contributor link to one another`, {skip: !hasDemo}, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const recipe = fs.readFileSync(path.join(root, localeDir, 'recipes', 'demo-apple-cake', 'index.html'), 'utf8');
    const guest = fs.readFileSync(path.join(root, localeDir, 'guests', 'demo-guest', 'index.html'), 'utf8');
    assert.ok(recipe.includes(label));
    assert.ok(recipe.includes(`href=${base}${prefix}/guests/demo-guest>Demo-Gast</a>`));
    assert.ok(guest.includes(`href=${base}${prefix}/recipes/demo-apple-cake>${title}</a>`));
  });

  test(`${locale}: contributor without recipes displays an empty state`, {
    skip: !content.contributors.some((contributor) => contributor.id === 'grace')
      || content.recipes.some((recipe) => recipe.contributors?.some((item) => item.id === 'grace')),
  }, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const guest = fs.readFileSync(path.join(root, localeDir, 'guests', 'grace', 'index.html'), 'utf8');
    assert.ok(guest.includes(locale === 'sk' ? 'Zatiaľ žiadne recepty.' : 'Noch keine Rezepte.'));
  });

  test(`${locale}: legacy routes redirect to English paths`, {skip: !hasDemo}, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const routes = [
      ['geschichte', 'story'],
      ['familie', 'guests'],
      ['family', 'guests'],
      ['gaeste', 'guests'],
      ['rezepte', 'recipes'],
      ['gaeste/demo-guest', 'guests/demo-guest'],
      ['rezepte/demo-apple-cake', 'recipes/demo-apple-cake'],
    ];
    for (const [oldPath, newPath] of routes) {
      const redirect = fs.readFileSync(path.join(root, localeDir, oldPath, 'index.html'), 'utf8');
      assert.ok(redirect.includes(`url=${base}${prefix}/${newPath}`), `${oldPath} should redirect to ${newPath}`);
    }
  });

  test(`${locale}: guest list is available without a search filter`, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const guests = fs.readFileSync(path.join(root, localeDir, 'guests', 'index.html'), 'utf8');
    assert.ok(guests.includes(locale === 'sk' ? 'Zoznam hostí' : 'Alle Gäste'));
    assert.ok(!guests.includes('type=search'));
    assert.ok(!guests.includes('type="search"'));
  });

  test(`${locale}: pets appear in the guest list and use contributor portraits`, {
    skip: !content.contributors.some((contributor) => contributor.id === 'grace'),
  }, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const guests = fs.readFileSync(path.join(root, localeDir, 'guests', 'index.html'), 'utf8');
    const grace = fs.readFileSync(path.join(root, localeDir, 'guests', 'grace', 'index.html'), 'utf8');
    assert.ok(guests.includes(`href=${base}${prefix}/guests/grace>Grace</a>`));
    if (!content.gallery.image || !content.contributors.find((contributor) => contributor.id === 'grace').portrait) {
      assert.ok(grace.includes(locale === 'sk' ? 'Ukážkový avatar' : 'DEMO-Platzhalteravatar'));
    }
  });
}
