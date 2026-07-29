import type { AboutContent } from "@/types/about";

/**
 * First person, plainly stated. No claim here that is not backed by the
 * repositories. `philosophy` and `interests` stay absent until Bea writes
 * them herself.
 */
export const aboutContent: AboutContent = {
  biography: `Every product has its own story, and I enjoy discovering the best way to tell it through the web. It begins as an idea, but turning that idea into something people can interact with takes curiosity, iteration, and a willingness to rethink decisions along the way. I enjoy that process just as much as the finished product.

  I don't see websites as collections of pages or components. I see them as experiences with their own goals, audience, and identity. That's why I enjoy working across both design and development, shaping interfaces that feel intuitive while building the systems that quietly support them behind the scenes. Every decision, whether visual or technical, contributes to how people experience a product.

  I'm especially interested in creating products that feel thoughtful rather than complicated. Clean interfaces, maintainable code, and small details that improve the overall experience are the things I find myself returning to. Technology changes quickly, but building with intention, curiosity, and empathy has become the part of the process I value most.`,

  introduction:
    "Whether I'm working independently or as part of a team, I enjoy understanding the whole picture before focusing on the details. I don't have a favourite part of the stack because I like seeing how each piece contributes to the final experience. Some days I'm thinking about APIs and databases, other days I'm refining layouts and interactions. What matters most to me is creating products that feel intuitive, reliable, and thoughtfully built from end to end.",

  /** The sidebar. Set narrow, boxed, and read as a break in the article. */
personal: [
  "A lot of my inspiration comes from the things I enjoy outside of development. I love reading and music is part of almost every day. I don't really stick to one genre—if a song resonates with me, I'll keep it on repeat. I also enjoy watching films and anime, especially for their storytelling and cinematography. They often give me new ideas about creativity, pacing, and design.",
  "When I'm away from my desk, I enjoy spending time with friends and family. Stepping away from work helps me recharge, see things from a different perspective, and come back with fresh ideas for whatever I'm building next.",
],

photo: "/images/portrait.jpg",
photoCaption: "Bea Clarise Bacaling",
};
