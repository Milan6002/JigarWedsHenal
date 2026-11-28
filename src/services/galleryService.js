import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const STORAGE_KEY = 'rp_gallery'

export const defaultGallery = [
  {
    id: 'gal-1',
    url: '/images/palace/Romantic_Indian_Wedding_Couple.webp',
    public_url: '/images/palace/Romantic_Indian_Wedding_Couple.webp',
    title: 'The Royal Union',
    caption: 'Jigar & Henal — Two souls, one heart',
    alt_text: 'Jigar and Henal Royal Union',
    display_order: 1,
    is_visible: true
  },
  {
    id: 'gal-2',
    url: '/images/palace/Dreamy-Pink-Palace-Lake-Terrace.webp',
    public_url: '/images/palace/Dreamy-Pink-Palace-Lake-Terrace.webp',
    title: 'Lake Palace Sunset',
    caption: 'Moments of quiet joy amidst serene palace waters',
    alt_text: 'Dreamy Pink Palace Lake Terrace',
    display_order: 2,
    is_visible: true
  },
  {
    id: 'gal-3',
    url: '/images/palace/Ornate-Pastel-Palace-Archway.webp',
    public_url: '/images/palace/Ornate-Pastel-Palace-Archway.webp',
    title: 'Sacred Gateway',
    caption: 'Stepping into a lifetime of love and companionship',
    alt_text: 'Ornate Pastel Palace Archway',
    display_order: 3,
    is_visible: true
  },
  {
    id: 'gal-4',
    url: '/images/palace/Romantic-Palace-Terrace-by-the-Lake.webp',
    public_url: '/images/palace/Romantic-Palace-Terrace-by-the-Lake.webp',
    title: 'Evening Radiance',
    caption: 'Warm lights, rose blossoms and cherished smiles',
    alt_text: 'Romantic Palace Terrace by the Lake',
    display_order: 4,
    is_visible: true
  },
  {
    id: 'gal-5',
    url: '/images/palace/Wedding-Corridor.webp',
    public_url: '/images/palace/Wedding-Corridor.webp',
    title: 'Palace Corridor',
    caption: 'Walking together hand in hand through grand courtyards',
    alt_text: 'Wedding Palace Corridor',
    display_order: 5,
    is_visible: true
  },
  {
    id: 'gal-6',
    url: '/images/palace/Gold-Floral-Arch.webp',
    public_url: '/images/palace/Gold-Floral-Arch.webp',
    title: 'Auspicious Blessings',
    caption: 'Surrounded by prayer, family warmth and joy',
    alt_text: 'Gold Floral Arch',
    display_order: 6,
    is_visible: true
  }
]

function normalizePhoto(photo, idx = 0) {
  const resolvedUrl = photo.public_url || photo.url || '/images/palace/Romantic_Indian_Wedding_Couple.webp'
  return {
    ...photo,
    url: resolvedUrl,
    public_url: resolvedUrl,
    title: photo.title || photo.caption || 'Wedding Memory',
    caption: photo.caption || photo.title || '',
    alt_text: photo.alt_text || photo.title || 'Wedding photograph memory',
    display_order: photo.display_order ?? photo.sort_order ?? idx + 1,
    is_visible: photo.is_visible ?? true
  }
}

function getLocalDemoPhotos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((p, i) => normalizePhoto(p, i))
      }
    }
  } catch (err) {
    console.warn('Failed to read local gallery:', err)
  }
  return defaultGallery
}

function saveLocalDemoPhotos(photos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photos))
  } catch (err) {
    console.warn('Failed to save local gallery:', err)
  }
}

export async function getGalleryPhotos(visibleOnly = true) {
  if (!isSupabaseConfigured || !supabase) {
    const all = getLocalDemoPhotos()
    const filtered = visibleOnly ? all.filter((p) => p.is_visible !== false) : all
    return {
      data: filtered.sort((a, b) => (a.display_order || 0) - (b.display_order || 0)),
      isDemo: true,
      error: null
    }
  }

  try {
    let query = supabase.from('groom_gallery_photos').select('*').order('display_order', { ascending: true })
    if (visibleOnly) {
      query = query.eq('is_visible', true)
    }
    const { data, error } = await query
    if (error || !data || data.length === 0) {
      const all = getLocalDemoPhotos()
      const filtered = visibleOnly ? all.filter((p) => p.is_visible !== false) : all
      return { data: filtered, isDemo: Boolean(error), error: error?.message || null }
    }
    return { data: data.map((p, i) => normalizePhoto(p, i)), isDemo: false, error: null }
  } catch (err) {
    return { data: getLocalDemoPhotos(), isDemo: true, error: err.message }
  }
}

export async function uploadGalleryPhoto(file, metadata = {}) {
  const MAX_FILE_SIZE = 5 * 1024 * 1024
  if (file && file.size > MAX_FILE_SIZE) {
    return { data: null, error: 'File size exceeds maximum allowed 5 MB.' }
  }

  if (!isSupabaseConfigured || !supabase) {
    let publicUrl = ''
    if (file instanceof File) {
      publicUrl = URL.createObjectURL(file)
    } else if (typeof metadata.public_url === 'string') {
      publicUrl = metadata.public_url
    }

    const current = getLocalDemoPhotos()
    const newPhoto = normalizePhoto({
      id: `gal-${Date.now()}`,
      storage_path: null,
      public_url: publicUrl,
      url: publicUrl,
      title: metadata.title || metadata.caption || 'Wedding Memory',
      caption: metadata.caption || '',
      alt_text: metadata.alt_text || 'Wedding photograph memory',
      display_order: (metadata.display_order ?? current.length) + 1,
      is_visible: metadata.is_visible ?? true,
      created_at: new Date().toISOString()
    })
    current.push(newPhoto)
    saveLocalDemoPhotos(current)
    return { data: newPhoto, isDemo: true, error: null }
  }

  try {
    let storagePath = null
    let publicUrl = metadata.public_url || ''

    if (file instanceof File) {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
      storagePath = `groom-photos/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('wedding-gallery')
        .upload(storagePath, file, { cacheControl: '3600', upsert: false })

      if (uploadError) {
        return { data: null, error: `Upload failed: ${uploadError.message}` }
      }

      const { data: publicUrlData } = supabase.storage
        .from('wedding-gallery')
        .getPublicUrl(storagePath)

      publicUrl = publicUrlData.publicUrl
    }

    const { data: record, error: dbError } = await supabase
      .from('groom_gallery_photos')
      .insert([{
        storage_path: storagePath,
        public_url: publicUrl,
        caption: metadata.caption || null,
        alt_text: metadata.alt_text || 'Wedding photograph memory',
        display_order: metadata.display_order || 0,
        is_visible: metadata.is_visible ?? true
      }])
      .select()
      .single()

    if (dbError) return { data: null, error: dbError.message }
    return { data: normalizePhoto(record), error: null }
  } catch (err) {
    return { data: null, error: err.message }
  }
}

export async function deleteGalleryPhoto(id, storagePath) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoPhotos()
    const filtered = current.filter((p) => p.id !== id)
    saveLocalDemoPhotos(filtered)
    return { success: true, isDemo: true, error: null }
  }

  try {
    if (storagePath) {
      await supabase.storage.from('wedding-gallery').remove([storagePath])
    }
    const { error } = await supabase.from('groom_gallery_photos').delete().match({ id })
    if (error) return { success: false, error: error.message }
    return { success: true, error: null }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export async function updateGalleryPhoto(id, fields) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoPhotos()
    const index = current.findIndex((p) => p.id === id)
    if (index !== -1) {
      current[index] = normalizePhoto({ ...current[index], ...fields }, index)
      saveLocalDemoPhotos(current)
      return { data: current[index], isDemo: true, error: null }
    }
    return { data: null, error: 'Photo not found in local storage' }
  }

  try {
    const { data, error } = await supabase
      .from('groom_gallery_photos')
      .update(fields)
      .match({ id })
      .select()
      .single()
    if (error) return { data: null, error: error.message }
    return { data: normalizePhoto(data), error: null }
  } catch (err) {
    return { data: null, error: err.message }
  }
}

export const galleryService = {
  async getPhotos() {
    const res = await getGalleryPhotos(true)
    return res.data
  },
  async savePhotos(photos) {
    saveLocalDemoPhotos(photos)
    return photos
  }
}
