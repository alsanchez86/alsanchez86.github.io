import type { Skill, SkillKey } from '@/constants/skill';

/**
 * Extracts skill values for a specific category or all categories:
 * - SkillsOf<'testing'> -> 'qunit' | 'msw' | 'jest' | 'jasmine' | 'mocha'
 * - SkillsOf -> all skills
 */
export type SkillsOf<C extends SkillKey = SkillKey> = {
  [K in C]: ValuesFromConst<Skill[K]>;
}[C];
