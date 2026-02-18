import { findImageBySlug, type GalleryImage } from './gallery-images'

export interface Story {
  id: number
  slug: string
  title: string
  excerpt: string
  date: string
  imageSlug: string
}

export const STORIES: Story[] = [
  {
    id: 1,
    slug: 'above-the-clouds',
    title: 'Above the Clouds',
    excerpt:
      'At 3,200 meters, the world below disappears. What remains is raw silence, thin air, and a light that only exists where the sky begins. This ascent was a reminder that the most striking views demand the hardest climbs.',
    date: '2025-09-14',
    imageSlug: 'alpine-peaks',
  },
  {
    id: 2,
    slug: 'where-the-forest-breathes',
    title: 'Where the Forest Breathes',
    excerpt:
      'Deep within the old-growth canopy, mist clings to every surface like a second skin. Each step reveals a new layer of green, a new whisper of movement. Here, time slows down and the forest sets the pace.',
    date: '2025-07-22',
    imageSlug: 'misty-forest',
  },
  {
    id: 3,
    slug: 'night-under-the-aurora',
    title: 'Night Under the Aurora',
    excerpt:
      'No photograph fully captures what the eyes see when the northern lights ignite. Ribbons of emerald and violet fold across the sky in absolute silence. Standing beneath them, you feel both infinitely small and entirely present.',
    date: '2025-11-03',
    imageSlug: 'aurora-night',
  },
  {
    id: 4,
    slug: 'crossing-the-golden-dunes',
    title: 'Crossing the Golden Dunes',
    excerpt:
      'The desert teaches patience. With every ridge crested, another appears, shaped differently by the wind. By late afternoon, the sand glows amber and the horizon bends under the heat. A landscape that is never the same twice.',
    date: '2025-12-08',
    imageSlug: 'golden-desert',
  },
]

export function getStoryImage(story: Story): GalleryImage | undefined {
  return findImageBySlug(story.imageSlug)
}

export function formatStoryDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
