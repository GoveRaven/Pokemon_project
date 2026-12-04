import { typeRetrieve } from '@/src/generated';
import { TypeSummary } from '@/src/generated/pokéAPI.schemas';
import { TTypeRelations } from '@/types/pokemonTypes';

export async function typeRelations(typeName: string): Promise<TTypeRelations> {
  const typeData = (await typeRetrieve(typeName)).data.damage_relations;
  const relations = {
    doubleDamage: typeRelationsMapper(typeData.double_damage_from),
    halfDamage: typeRelationsMapper(typeData.half_damage_from),
    noDamage: typeRelationsMapper(typeData.no_damage_from),
  };
  return relations;
}

function typeRelationsMapper(types: TypeSummary[]): string[] {
  return types.map((type) => type.name);
}
