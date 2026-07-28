export type ExperienceType =
  | "work"
  | "internship"
  | "education"
  | "project"
  | "milestone";

export type Experience = {
  id: string;
  type: ExperienceType;
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  details?: string[];
};
