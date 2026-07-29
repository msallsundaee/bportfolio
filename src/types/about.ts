export type JourneyEntry = {
  year: string;
  title: string;
  text: string;
};

export type AboutContent = {
  biography: string;
  /** Second paragraph, printed directly under the biography. */
  introduction: string;
  /** Sidebar paragraphs about the person rather than the work. */
  personal?: string[];
  /** Written in Bea's own voice, omitted until she supplies it. */
  philosophy?: string;
  /** Personal, not inferable from code, omitted until she supplies it. */
  interests?: string[];
  journey?: JourneyEntry[];
  photo?: string;
  photoCaption?: string;
};
