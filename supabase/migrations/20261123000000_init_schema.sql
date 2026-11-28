-- ==============================================================================
-- Royal Palace Wedding Invitation - Initial Database Schema & RLS Policies
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.wedding_content (
    id UUID PRIMARY KEY DEFAULT '00000000-0000-0000-0000-000000000001'::uuid,
    couple_name_1 TEXT NOT NULL DEFAULT 'Jigar',
    couple_name_2 TEXT NOT NULL DEFAULT 'Henal',
    initials TEXT NOT NULL DEFAULT 'J & H',
    hero_title TEXT DEFAULT '॥ શ્રી ગણેશાય નમ: ॥  ॥ શ્રી ઉમિયા માતાય નમ: ॥  ॥ શ્રીનાથજી પ્રસન્નસ્તુ ॥',
    hero_subtitle TEXT DEFAULT 'આપશ્રીને અમારા શુભ વિવાહ પ્રસંગે હાર્દિક આમંત્રણ છે',
    invitation_text TEXT DEFAULT 'શુભ વિવાહ - એક પવિત્ર બંધન...',
    story_heading TEXT DEFAULT 'સ્નેહ, સંબંધ અને સાત્વિકતાનો ઐક્યોત્સવ',
    story_text TEXT DEFAULT 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ઉમિયા માતાજી તથા શ્રી નાથજી બાવાની અસીમ કૃપાથી...',
    family_line TEXT DEFAULT 'વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪ ને રવિવાર તા. ૧૩-૧૨-૨૦૨૬',
    wedding_at TIMESTAMPTZ NOT NULL DEFAULT '2026-12-13T11:00:00+05:30',
    timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
    venue_name TEXT NOT NULL DEFAULT 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (All Gujarat Resurgent Trust)',
    venue_address TEXT NOT NULL DEFAULT 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    directions_url TEXT DEFAULT 'https://maps.google.com/?q=23.0805,72.6582',
    contact_email TEXT DEFAULT 'makadiya@example.com',
    contact_phone TEXT DEFAULT '+91 98247 13844',
    footer_text TEXT DEFAULT 'શુભ વિવાહ · ૧૩ ડિસેમ્બર ૨૦૨૬ · જીગર અને હેનલ',
    music_url TEXT DEFAULT '/audio/wedding-melody.mp3',
    enable_music BOOLEAN NOT NULL DEFAULT true,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.wedding_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT,
    venue_name TEXT,
    venue_address TEXT,
    directions_url TEXT,
    icon_name TEXT DEFAULT 'Heart',
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.gallery_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storage_path TEXT,
    public_url TEXT NOT NULL,
    caption TEXT,
    alt_text TEXT DEFAULT 'Wedding photograph memory',
    display_order INTEGER NOT NULL DEFAULT 0,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    attendance TEXT NOT NULL CHECK (attendance IN ('joyfully-accept', 'regretfully-decline', 'accepted', 'declined')),
    guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count >= 0),
    message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT rsvp_has_contact CHECK (
        (email IS NOT NULL AND length(trim(email)) > 0) OR
        (phone IS NOT NULL AND length(trim(phone)) > 0)
    )
);

CREATE TABLE IF NOT EXISTS public.admin_profile (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_order_date ON public.wedding_events (event_date, display_order);
CREATE INDEX IF NOT EXISTS idx_gallery_order ON public.gallery_photos (display_order);
CREATE INDEX IF NOT EXISTS idx_rsvps_created_at ON public.rsvps (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rsvps_guest_name ON public.rsvps (guest_name);
CREATE INDEX IF NOT EXISTS idx_rsvps_attendance ON public.rsvps (attendance);

ALTER TABLE public.wedding_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read published wedding content"
    ON public.wedding_content FOR SELECT
    TO anon, authenticated
    USING (is_published = true);

CREATE POLICY "Admin full access wedding content"
    ON public.wedding_content FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Public read active wedding events"
    ON public.wedding_events FOR SELECT
    TO anon, authenticated
    USING (is_active = true);

CREATE POLICY "Admin full access wedding events"
    ON public.wedding_events FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Public read visible gallery photos"
    ON public.gallery_photos FOR SELECT
    TO anon, authenticated
    USING (is_visible = true);

CREATE POLICY "Admin full access gallery photos"
    ON public.gallery_photos FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Public anonymous insert rsvp"
    ON public.rsvps FOR INSERT
    TO anon, authenticated
    WITH CHECK (
        guest_name IS NOT NULL AND length(trim(guest_name)) > 0 AND
        ((email IS NOT NULL AND length(trim(email)) > 0) OR (phone IS NOT NULL AND length(trim(phone)) > 0))
    );

CREATE POLICY "Admin view and manage rsvps"
    ON public.rsvps FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Admin view own profile"
    ON public.admin_profile FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

INSERT INTO storage.buckets (id, name, public)
VALUES ('wedding-gallery', 'wedding-gallery', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read wedding gallery images"
    ON storage.objects FOR SELECT
    TO anon, authenticated
    USING (bucket_id = 'wedding-gallery');

CREATE POLICY "Admin upload wedding gallery"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'wedding-gallery');

CREATE POLICY "Admin update wedding gallery"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (bucket_id = 'wedding-gallery');

CREATE POLICY "Admin delete wedding gallery"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'wedding-gallery');
