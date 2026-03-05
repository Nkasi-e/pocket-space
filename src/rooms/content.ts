import type { RoomId } from './config'

export type RoomContent = {
  title: string
  tag: string
  headline: string
  summary: string
  learn: string
  funFact: string
  prompt: string
  accent: string
}

export const ROOM_CONTENT: Record<RoomId, RoomContent> = {
  launch: {
    title: 'Launch',
    tag: 'Your Space Journey Begins',
    headline: 'Welcome aboard, explorer.',
    summary:
      'Space is huge, quiet, and beautiful. This journey helps you understand it in simple, visual steps.',
    learn:
      'You are on Earth, moving around the Sun at about 107,000 km/h without feeling it.',
    funFact:
      'If you could drive a car to the Moon at highway speed, the trip would take around 6 months.',
    prompt: 'Spin the scene and pick your first destination.',
    accent: '#8b5cf6',
  },
  planets: {
    title: 'Planets',
    tag: 'Our Cosmic Neighborhood',
    headline: 'Eight planets, each with a different personality.',
    summary:
      'From rocky worlds to giant gas planets, every world formed from the same early solar system cloud.',
    learn:
      'Jupiter is so massive that more than 1,300 Earths could fit inside it.',
    funFact:
      'Venus spins backwards, so on Venus the Sun rises in the west and sets in the east.',
    prompt: 'Drag the cubes in this room to play with orbital motion.',
    accent: '#22d3ee',
  },
  stars: {
    title: 'Stars',
    tag: 'The Engines of the Universe',
    headline: 'Stars are giant glowing factories.',
    summary:
      'Inside stars, atoms fuse and release energy. That energy is the light and heat we receive.',
    learn:
      'Our Sun is a medium-size star, but some stars are hundreds of times larger.',
    funFact:
      'When you look at stars, you are looking back in time because their light takes years to reach us.',
    prompt: 'Watch the glowing field and imagine each light as a sun.',
    accent: '#f472b6',
  },
  beyond: {
    title: 'Beyond',
    tag: 'Galaxies and Deep Space',
    headline: 'Now we leave our solar system.',
    summary:
      'Our Milky Way is just one galaxy among billions, each filled with stars, planets, and mysteries.',
    learn:
      'The nearest major galaxy, Andromeda, is about 2.5 million light-years away.',
    funFact:
      'The black hole at the center of our galaxy has a mass about 4 million times our Sun.',
    prompt: 'Take one last orbit and enjoy the scale of the cosmos.',
    accent: '#f59e0b',
  },
}
