export interface GalleryImage {
  id: number
  slug: string
  url: string
  label: string
}

export const LEFT_IMAGES: GalleryImage[] = [
  {
    id: 1,
    slug: 'alpine-peaks',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=1600&fit=crop&q=90',
    label: 'Alpine Peaks',
  },
  {
    id: 2,
    slug: 'tropical-shore',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=1600&fit=crop&q=90',
    label: 'Tropical Shore',
  },
  {
    id: 3,
    slug: 'misty-forest',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&h=1600&fit=crop&q=90',
    label: 'Misty Forest',
  },
  {
    id: 4,
    slug: 'starry-summit',
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&h=1600&fit=crop&q=90',
    label: 'Starry Summit',
  },
  {
    id: 5,
    slug: 'golden-desert',
    url: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1200&h=1600&fit=crop&q=90',
    label: 'Golden Desert',
  },
]

export const RIGHT_IMAGES: GalleryImage[] = [
  {
    id: 6,
    slug: 'lake-reflection',
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&h=1600&fit=crop&q=90',
    label: 'Lake Reflection',
  },
  {
    id: 7,
    slug: 'aerial-coast',
    url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&h=1600&fit=crop&q=90',
    label: 'Aerial Coast',
  },
  {
    id: 8,
    slug: 'waterfall-canyon',
    url: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=1200&h=1600&fit=crop&q=90',
    label: 'Waterfall Canyon',
  },
  {
    id: 9,
    slug: 'bridge-and-falls',
    url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&h=1600&fit=crop&q=90',
    label: 'Bridge & Falls',
  },
  {
    id: 10,
    slug: 'aurora-night',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&h=1600&fit=crop&q=90',
    label: 'Aurora Night',
  },
]

export const ALL_IMAGES: GalleryImage[] = [...LEFT_IMAGES, ...RIGHT_IMAGES]

export const IMAGE_HEIGHT = 420
export const GAP = 20
export const ITEM_SIZE = IMAGE_HEIGHT + GAP

export function findImageBySlug(slug: string): GalleryImage | undefined {
  return ALL_IMAGES.find((img) => img.slug === slug)
}

export function getRelatedImages(slug: string, count = 4): GalleryImage[] {
  const current = findImageBySlug(slug)
  if (!current) return ALL_IMAGES.slice(0, count)
  const others = ALL_IMAGES.filter((img) => img.slug !== slug)
  const startIndex = (current.id - 1) % others.length
  const result: GalleryImage[] = []
  for (let i = 0; i < count; i++) {
    const img = others[(startIndex + i) % others.length]
    if (img) result.push(img)
  }
  return result
}
