import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import YAML from 'yaml';
import {validatePortrait} from './portrait-validation.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const contentRoot = path.join(root, 'content');
const outputFile = path.join(root, 'website/src/data/generated-content.json');

function readYml(file) {
  return YAML.parse(fs.readFileSync(file, 'utf8'));
}

function listDirs(dir) {
  return fs.existsSync(dir)
    ? fs.readdirSync(dir, {withFileTypes: true}).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
    : [];
}

const collectionRoot = path.join(contentRoot, 'collections');
const collections = fs.existsSync(collectionRoot)
  ? fs.readdirSync(collectionRoot)
    .filter((file) => file.endsWith('.yml'))
    .map((file) => readYml(path.join(collectionRoot, file)))
  : [];

const contributors = listDirs(path.join(contentRoot, 'contributors')).map((dir) => {
  const base = path.join(contentRoot, 'contributors', dir);
  return readYml(path.join(base, 'contributor.yml'));
});

const gallery = readYml(path.join(contentRoot, 'gallery', 'wedding.yml'));
if (!gallery || !gallery.alt?.de || !gallery.alt?.sk) {
  throw new Error('Wedding gallery requires German and Slovak alt text');
}
const staticRoot = path.join(root, 'website', 'static');
function validatePublicImage(image, description) {
  if (image == null) return;
  if (typeof image !== 'string' || !/^\/img\/[a-zA-Z0-9._/-]+\.(?:jpg|jpeg|png|webp)$/i.test(image)
    || image.split('/').includes('..')) {
    throw new Error(`Invalid public image path for ${description}`);
  }
  const file = path.join(staticRoot, image.slice(1));
  if (!fs.existsSync(file)) throw new Error(`Missing public image for ${description}: ${image}`);
  const resolvedRoot = fs.realpathSync(staticRoot);
  const resolvedFile = fs.realpathSync(file);
  if (!resolvedFile.startsWith(`${resolvedRoot}${path.sep}`)) {
    throw new Error(`Image for ${description} must be inside website/static`);
  }
}
validatePublicImage(gallery.image, 'wedding gallery');

const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const contributorIds = new Set();
for (const contributor of contributors) {
  if (typeof contributor.id !== 'string' || !validId.test(contributor.id) || contributorIds.has(contributor.id)) {
    throw new Error(`Invalid or duplicate contributor id: ${contributor.id}`);
  }
  contributorIds.add(contributor.id);
  validatePortrait(contributor.portrait, contributor.id);
}
const recipeIds = new Set();
const recipeCollectionIds = new Set(collections.map((item) => item.id));
const recipes = listDirs(path.join(contentRoot, 'recipes')).map((dir) => {
  const base = path.join(contentRoot, 'recipes', dir);
  const metadata = readYml(path.join(base, 'recipe.yml'));
  validatePublicImage(metadata.originalImage, `recipe ${metadata.id}`);

  if (!metadata.id || !validId.test(metadata.id)) throw new Error(`Recipe in ${dir} has invalid id: ${metadata.id}`);
  if (recipeIds.has(metadata.id)) throw new Error(`Duplicate recipe id: ${metadata.id}`);
  recipeIds.add(metadata.id);
  if (!recipeCollectionIds.has(metadata.collection)) {
    throw new Error(`Recipe ${metadata.id} references unknown collection ${metadata.collection}`);
  }

  for (const relationship of metadata.contributors ?? []) {
    if (!contributorIds.has(relationship.id)) {
      throw new Error(`Recipe ${metadata.id} references unknown contributor ${relationship.id}`);
    }
    if (!['author', 'contributed_by', 'memory_of'].includes(relationship.relationship)) {
      throw new Error(`Recipe ${metadata.id} has invalid contributor relationship: ${relationship.relationship}`);
    }
  }

  for (const locale of ['de', 'sk']) {
    const markdownFile = path.join(base, `${locale}.md`);
    if (!fs.existsSync(markdownFile)) {
      throw new Error(`Missing ${locale} content for recipe ${metadata.id}`);
    }
  }

  return {
    ...metadata,
    content: {
      de: fs.readFileSync(path.join(base, 'de.md'), 'utf8'),
      sk: fs.readFileSync(path.join(base, 'sk.md'), 'utf8'),
    },
  };
});

fs.mkdirSync(path.dirname(outputFile), {recursive: true});
fs.writeFileSync(outputFile, `${JSON.stringify({collections, contributors, recipes, gallery}, null, 2)}\n`);
console.log(`Generated content for ${recipes.length} demo/real recipe(s).`);
