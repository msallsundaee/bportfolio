import type { SkillCategory } from "@/types/skill";
import { skillCategories, skills } from "@/data/skills";

export function groupSkillsByCategory(): Record<SkillCategory, typeof skills> {
  const grouped = Object.fromEntries(
    skillCategories.map((category) => [category, [] as typeof skills]),
  ) as Record<SkillCategory, typeof skills>;

  for (const skill of skills) {
    grouped[skill.category].push(skill);
  }

  return grouped;
}
