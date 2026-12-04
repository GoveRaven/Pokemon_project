import { TTypeRelations } from '@/types/pokemonTypes';

export function calculateTypeRelations(
  relations: TTypeRelations[],
): Record<string, number> {
  const calculations: Record<string, number> = {};
  const types = new Set(
    relations.flatMap((relation) => Object.values(relation).flat()),
  );

  for (const type of types) {
    const multiplier = multiplyRelations(relations, type);

    if (multiplier !== 1) {
      calculations[type] = multiplier;
    }
  }

  console.log(calculations);
  return calculations;
}

function multiplyRelations(relations: TTypeRelations[], type: string): number {
  return relations.reduce((result, relation) => {
    return result * getMultiplier(relation, type);
  }, 1);
}

function getMultiplier(relation: TTypeRelations, type: string): number {
  if (relation.noDamage.includes(type)) return 0;
  if (relation.doubleDamage.includes(type)) return 2;
  if (relation.halfDamage.includes(type)) return 0.5;

  return 1;
}
