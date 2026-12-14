import type { SkillCategoryValue } from '@/constants/skill';
import { SkillItemModel, type SkillItem } from '@/models/skill-item';
import type { SkillsOf } from '@/types/skill';

/**
 * Discriminated union of all valid SkillCategoryModel instances.
 */
export type AnySkillCategory = {
  [K in SkillCategoryValue]: SkillCategoryModel<K>;
}[SkillCategoryValue];

export class SkillCategoryModel<K extends SkillCategoryValue> {
  public readonly type: K;
  public readonly skillItems: Array<SkillItemModel<SkillsOf<K>>>;

  /**
   * Creates an instance of SkillCategoryModel and maps raw skill items into model instances.
   *
   * @param type - The skill category key.
   * @param skillItems - Raw skill items belonging to the category.
   */
  constructor(type: K, skillItems: Array<SkillItem<SkillsOf<K>>>) {
    this.type = type;
    this.skillItems = skillItems.map((item) => new SkillItemModel(item));
  }

  /**
   * Returns only skill item models marked as important.
   *
   * @returns A filtered array of important SkillItemModel instances.
   */
  getImportant(): Array<SkillItemModel<SkillsOf<K>>> {
    return this.skillItems.filter((item) => item.isImportant);
  }
}
