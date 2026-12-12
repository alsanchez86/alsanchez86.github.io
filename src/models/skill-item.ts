import type { SkillValue } from '@/constants/skill';
import type { TKey } from '@/types/i18n';

export interface SkillItem<Name = SkillValue> {
  name: Name;
  value?: number;
  icon?: string;
  isImportant?: boolean;
}

/**
 * Type-safe model representing a single skill item.
 * Automatically derives `description` as `${name}TKey`.
 */
export class SkillItemModel<Name = SkillValue> {
  public readonly name: Name;
  public readonly value?: number;
  public readonly icon?: string;
  public readonly isImportant?: boolean;

  /**
   * Creates an instance of SkillItemModel.
   *
   * @param {SkillItem<Name>} param0
   * @param {Name} param0.name
   * @param {number} param0.value
   * @param {string} param0.icon
   * @param {boolean} [param0.isImportant=false]
   */
  constructor({ name, value, icon, isImportant = false }: SkillItem<Name>) {
    this.name = name;
    this.value = value ?? 0;
    this.icon = icon ?? '';
    this.isImportant = isImportant ?? false;
  }

  /**
   * Get skill name from translations files.
   *
   * @type {TKey}
   */
  get nameTKey() {
    return this.name as TKey;
  }

  /**
   * Get skill description from translations files.
   *
   * @type {TKey}
   */
  get descriptionTKey() {
    return `${this.name}TKey` as TKey;
  }
}
