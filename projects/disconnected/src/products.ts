export interface Product {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  artwork: string;
  artworkAlt?: string;
  artworkHeight: number;
  description: string;
  introduction: string;
  story: string[];
  concepts: string[];
}

// Only add products approved for public presentation. Each entry creates a route.
export const products: Product[] = [
  {
    slug: "shout",
    name: "SHOUT",
    tagline: "Let it all out.",
    status: "In development",
    artwork: "shout.svg",
    artworkHeight: 208,
    description:
      "SHOUT turns spoken or typed messages into large, full-screen text on your phone.",
    introduction: "Sometimes, words need to be seen.",
    story: [
      "You’re at a festival. Your friends are three rows away and the music is too loud for them to hear you. What if you could just hold up your phone?",
      "With SHOUT, you’ll be able to say or type a message and show it across the entire screen. A few words can travel across a crowd or make a quiet conversation easier.",
      "We’re developing SHOUT to work on the device, even when there’s no signal.",
    ],
    concepts: [
      "On-device speech recognition",
      "Large, full-screen messages",
      "Fast text input",
      "Visual communication cards",
      "Simple controls",
      "Local processing",
    ],
  },
  {
    slug: "keys",
    name: "KEYS",
    tagline: "Play with PIP.",
    status: "In development",
    artwork: "pip.png",
    artworkAlt: "PIP peeking over a piano keyboard",
    artworkHeight: 256,
    description: "Meet PIP, your piano companion in KEYS.",
    introduction: "Meet PIP.",
    story: [
      "A few piano keys and a curious little companion. That’s where KEYS begins.",
      "We’re exploring how to make those first moments at the piano feel like play.",
    ],
    concepts: [
      "Playing by ear",
      "Finding a rhythm",
      "Discovering the keyboard with PIP",
    ],
  },
];
