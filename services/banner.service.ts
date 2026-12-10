import { Banner, BannerSchema } from '@/schemas/banner'
import { fetchApiOrRedirect } from '@/lib/api-errors'

export async function getBanners(): Promise<Banner[]> {
  const res = await fetchApiOrRedirect('/v1/banners', { tags: ['banners'], revalidate: 60 })
  if (!res) return []

  const data: unknown = await res.json()
  if (!Array.isArray(data)) {
    console.error('Invalid banners payload: expected an array')
    return []
  }

  // Banners are not essential: skip invalid ones instead of breaking the whole menu.
  const banners: Banner[] = []
  for (const item of data) {
    const parsed = BannerSchema.safeParse(item)
    if (parsed.success) banners.push(parsed.data)
    else console.error('Skipping invalid banner:', parsed.error.issues)
  }
  return banners
}
