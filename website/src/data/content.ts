import generated from './generated-content.json';

export type Locale = 'de' | 'sk';
export type Recipe = {
  id: string;
  collection: string;
  title: Record<Locale, string>;
  content: Record<Locale, string>;
  contributors?: {id: string; relationship: string}[];
};
export type Contributor = {
  id: string;
  displayName: string;
  type: string;
};

export const recipes: Recipe[] = generated.recipes;
export const contributors: Contributor[] = generated.contributors;

export function recipesForContributor(id: string): Recipe[] {
  return recipes.filter((recipe) => recipe.contributors?.some((contributor) => contributor.id === id));
}

export const relationshipLabels: Record<string, Record<Locale, string>> = {
  author: {de: 'Rezept von', sk: 'Autor receptu'},
  contributed_by: {de: 'Beigesteuert von', sk: 'Prispel/a'},
  memory_of: {de: 'In Erinnerung an', sk: 'Na pamiatku'},
};
