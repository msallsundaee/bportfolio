export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Tools"
  | "Design"
  | "Currently Learning";

export type Skill = {
  name: string;
  category: SkillCategory;
  note?: string;
};
