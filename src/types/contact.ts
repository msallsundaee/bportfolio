export type ContactInfo = {
  email: string;
  github: string;
  linkedin?: string;
  resume?: string;
  availability: {
    status: "open" | "limited" | "closed";
    message: string;
  };
};
