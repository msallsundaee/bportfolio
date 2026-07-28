import type { AboutContent } from "@/types/about";

/**
 * First person, plainly stated. No claim here that is not backed by the
 * repositories. `philosophy` and `interests` stay absent until Bea writes
 * them herself.
 */
export const aboutContent: AboutContent = {
  biography:
    "I like this work more than is probably reasonable. I am a full stack developer in the Philippines, finishing a computer science degree at the University of Science and Technology of Southern Philippines, and I still get a small kick out of watching something I built hold up under real use. At Veent Apps I shipped two live properties: jojopotato.ph, and parasat.tv, which takes applications, documents, and payments from actual subscribers. Knowing there are real people on the other end of that form is the part I like most.",

  /** The sidebar. Set narrow, boxed, and read as a break in the article. */
  personal: [
    "I read a lot, mostly fiction. Romance when I want something that moves quickly, manga when I want to see how a page is paced. Music runs almost constantly while I work, and I have never been loyal to a genre; if a song is good I will play it until I have worn it out, then go looking for the next one.",
    "Films and anime are the ones I sit with longest. I care less about what happens than about how a scene is put together: where the camera sits, how long a shot is held, what the story decides not to explain. That turns out to be useful. Most of what I understand about pacing, and about knowing when to leave something out, came from people working in a completely different medium.",
    "The rest of it goes to the people around me. Friends, family, long afternoons that leave no trace in a commit history. I need those. They are what keeps the work from becoming the only thing I have to talk about.",
  ],

  photo: "/images/portrait.jpg",
  photoCaption: "Bea Clarise Bacaling",
};
