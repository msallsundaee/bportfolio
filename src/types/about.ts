export type JourneyEntry = {
  year: string;
  title: string;
  text: string;
};

export type AboutContent = {
  biography: string;
  journey: JourneyEntry[];
  philosophy: string;
  interests: string[];
  photo: string;
  photoCaption: string;
};
