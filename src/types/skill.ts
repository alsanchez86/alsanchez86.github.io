import type { SkillCategoryValue, SkillsByCategory } from '@/constants/skill';

/**
 * Extracts the union of valid skill values belonging to a specific skill category.
 *
 * @template C - The skill category value to resolve skills for.
 */
export type SkillsOf<C extends SkillCategoryValue> = ValuesFromConst<
  SkillsByCategory[C]
>;
