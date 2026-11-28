-- ==============================================================================
-- Royal Palace Wedding Invitation (Groom Side - Jigar & Henal)
-- Safe Single-Script Setup for Shared Supabase Project
-- Uses separate groom_* tables so Bride's (HenalWedsJigar) tables are untouched.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. GROOM WEDDING CONTENT
CREATE TABLE IF NOT EXISTS public.groom_wedding_content (
    id UUID PRIMARY KEY DEFAULT '00000000-0000-0000-0000-000000000001'::uuid,
    couple_name_1 TEXT NOT NULL DEFAULT 'Jigar',
    couple_name_2 TEXT NOT NULL DEFAULT 'Henal',
    initials TEXT NOT NULL DEFAULT 'J & H',
    hero_title TEXT DEFAULT '॥ શ્રી ગણેશાય નમ: ॥  ॥ શ્રી ઉમિયા માતાય નમ: ॥  ॥ શ્રીનાથજી પ્રસન્નસ્તુ ॥',
    hero_subtitle TEXT DEFAULT 'આપશ્રીને અમારા શુભ વિવાહ પ્રસંગે હાર્દિક આમંત્રણ છે',
    invitation_text TEXT DEFAULT 'શુભ વિવાહ - એક પવિત્ર બંધન...',
    story_heading TEXT DEFAULT 'સ્નેહ, સંબંધ અને સાત્વિકતાનો ઐક્યોત્સવ',
    story_text TEXT DEFAULT 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ઉમિયા માતાજી તથા શ્રી નાથજી બાવાની અસીમ કૃપાથી મહેકતા માંડવે, મહેકતા ચંદરવે, અમ આંગણે આવ્યો છે અવસર... માકડિયા પરિવાર તથા ભાલોડીયા પરિવાર વચ્ચે રચાયેલ સ્નેહ, સંબંધ, અખંડ અતુટ અને સાત્વિક બનાવતા આ અમૂલ્ય ઐક્યોત્સવ... અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે લગ્નગ્રંથીથી જોડાશે તો આ શુભ અવસરે નવદંપતિને અંતરના આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
    family_line TEXT DEFAULT 'વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪ ને રવિવાર તા. ૧૩-૧૨-૨૦૨૬',
    wedding_at TIMESTAMPTZ NOT NULL DEFAULT '2026-12-13T11:00:00+05:30',
    timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
    venue_name TEXT NOT NULL DEFAULT 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (All Gujarat Resurgent Trust)',
    venue_address TEXT NOT NULL DEFAULT 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    directions_url TEXT DEFAULT 'https://maps.google.com/?q=23.0805,72.6582',
    contact_email TEXT DEFAULT 'makadiya@example.com',
    contact_phone TEXT DEFAULT '+91 98247 13844',
    footer_text TEXT DEFAULT 'શુભ વિવાહ · ૧૩ ડિસેમ્બર ૨૦૨૬ · જીગર અને હેનલ',
    couple_photo_1_url TEXT DEFAULT '/images/palace/Romantic_Indian_Wedding_Couple.webp',
    couple_photo_2_url TEXT DEFAULT '/images/palace/Ornate-Pastel-Palace-Archway.webp',
    music_url TEXT DEFAULT '/audio/wedding-melody.mp3',
    enable_music BOOLEAN NOT NULL DEFAULT true,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. GROOM CEREMONY EVENTS
CREATE TABLE IF NOT EXISTS public.groom_wedding_events (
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

-- 3. GROOM GALLERY PHOTOS
CREATE TABLE IF NOT EXISTS public.groom_gallery_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storage_path TEXT,
    public_url TEXT NOT NULL,
    caption TEXT,
    alt_text TEXT DEFAULT 'Wedding photograph memory',
    display_order INTEGER NOT NULL DEFAULT 0,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. GROOM RSVPS (Optional / Admin isolation)
CREATE TABLE IF NOT EXISTS public.groom_rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    attendance TEXT NOT NULL CHECK (attendance IN ('joyfully-accept', 'regretfully-decline', 'accepted', 'declined')),
    guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count >= 0),
    message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. INDEXES
CREATE INDEX IF NOT EXISTS idx_groom_events_order_date ON public.groom_wedding_events (event_date, display_order);
CREATE INDEX IF NOT EXISTS idx_groom_gallery_order ON public.groom_gallery_photos (display_order);
CREATE INDEX IF NOT EXISTS idx_groom_rsvps_created_at ON public.groom_rsvps (created_at DESC);

-- 6. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.groom_wedding_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groom_wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groom_gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groom_rsvps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Groom public read published wedding content" ON public.groom_wedding_content;
CREATE POLICY "Groom public read published wedding content"
    ON public.groom_wedding_content FOR SELECT
    TO anon, authenticated
    USING (is_published = true);

DROP POLICY IF EXISTS "Groom admin full access wedding content" ON public.groom_wedding_content;
CREATE POLICY "Groom admin full access wedding content"
    ON public.groom_wedding_content FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

DROP POLICY IF EXISTS "Groom public read active wedding events" ON public.groom_wedding_events;
CREATE POLICY "Groom public read active wedding events"
    ON public.groom_wedding_events FOR SELECT
    TO anon, authenticated
    USING (is_active = true);

DROP POLICY IF EXISTS "Groom admin full access wedding events" ON public.groom_wedding_events;
CREATE POLICY "Groom admin full access wedding events"
    ON public.groom_wedding_events FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

DROP POLICY IF EXISTS "Groom public read visible gallery photos" ON public.groom_gallery_photos;
CREATE POLICY "Groom public read visible gallery photos"
    ON public.groom_gallery_photos FOR SELECT
    TO anon, authenticated
    USING (is_visible = true);

DROP POLICY IF EXISTS "Groom admin full access gallery photos" ON public.groom_gallery_photos;
CREATE POLICY "Groom admin full access gallery photos"
    ON public.groom_gallery_photos FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

DROP POLICY IF EXISTS "Groom admin view and manage rsvps" ON public.groom_rsvps;
CREATE POLICY "Groom admin view and manage rsvps"
    ON public.groom_rsvps FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 7. STORAGE BUCKET (safe if already created by Bride's project)
INSERT INTO storage.buckets (id, name, public)
VALUES ('wedding-gallery', 'wedding-gallery', true)
ON CONFLICT (id) DO NOTHING;

-- 8. SEED GROOM DATA
INSERT INTO public.groom_wedding_content (
    id,
    couple_name_1,
    couple_name_2,
    initials,
    hero_title,
    hero_subtitle,
    invitation_text,
    story_heading,
    story_text,
    family_line,
    wedding_at,
    timezone,
    venue_name,
    venue_address,
    directions_url,
    contact_email,
    contact_phone,
    footer_text,
    couple_photo_1_url,
    couple_photo_2_url,
    music_url,
    enable_music,
    is_published
) VALUES (
    '00000000-0000-0000-0000-000000000001'::uuid,
    'Jigar',
    'Henal',
    'J & H',
    '॥ શ્રી ગણેશાય નમ: ॥  ॥ શ્રી ઉમિયા માતાય નમ: ॥  ॥ શ્રીનાથજી પ્રસન્નસ્તુ ॥',
    'આપશ્રીને અમારા શુભ વિવાહ પ્રસંગે હાર્દિક આમંત્રણ છે',
    'શુભ વિવાહ - એક પવિત્ર બંધન...',
    'સ્નેહ, સંબંધ અને સાત્વિકતાનો ઐક્યોત્સવ',
    'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ઉમિયા માતાજી તથા શ્રી નાથજી બાવાની અસીમ કૃપાથી મહેકતા માંડવે, મહેકતા ચંદરવે, અમ આંગણે આવ્યો છે અવસર... માકડિયા પરિવાર તથા ભાલોડીયા પરિવાર વચ્ચે રચાયેલ સ્નેહ, સંબંધ, અખંડ અતુટ અને સાત્વિક બનાવતા આ અમૂલ્ય ઐક્યોત્સવ... અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે લગ્નગ્રંથીથી જોડાશે તો આ શુભ અવસરે નવદંપતિને અંતરના આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
    'વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪ ને રવિવાર તા. ૧૩-૧૨-૨૦૨૬',
    '2026-12-13T11:00:00+05:30',
    'Asia/Kolkata',
    'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (All Gujarat Resurgent Trust)',
    'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    'https://maps.google.com/?q=23.0805,72.6582',
    'makadiya@example.com',
    '+91 98247 13844',
    'શુભ વિવાહ · ૧૩ ડિસેમ્બર ૨૦૨૬ · જીગર અને હેનલ',
    '/images/palace/Romantic_Indian_Wedding_Couple.webp',
    '/images/palace/Ornate-Pastel-Palace-Archway.webp',
    '/audio/wedding-melody.mp3',
    true,
    true
)
ON CONFLICT (id) DO UPDATE SET
    couple_name_1 = EXCLUDED.couple_name_1,
    couple_name_2 = EXCLUDED.couple_name_2,
    initials = EXCLUDED.initials,
    wedding_at = EXCLUDED.wedding_at,
    venue_name = EXCLUDED.venue_name,
    venue_address = EXCLUDED.venue_address,
    contact_phone = EXCLUDED.contact_phone,
    updated_at = NOW();

DELETE FROM public.groom_wedding_events;

INSERT INTO public.groom_wedding_events (title, description, event_date, start_time, end_time, venue_name, venue_address, directions_url, icon_name, display_order, is_active)
VALUES
    ('મંડપ મુહૂર્ત (Mandap Muhurat)', 'અમારા કુળદેવી શ્રી ઉમિયા માતાજી અને શ્રી નાથજી બાવાની અસીમ કૃપા સાથે મંડપ સ્થાપના.', '2026-12-12', '08:30 AM', '11:00 AM', 'અવસરનું આંગણું (Residence)', 'ઇ-૧, શિખર એપાર્ટમેન્ટ, જીવીબા સ્કુલ ની બાજુમાં, ઘોડાસર, અમદાવાદ-૩૮૦૦૫૦', 'https://maps.google.com/?q=22.9865,72.6074', 'Sparkles', 1, true),
    ('રાસ - ગરબા (Raas - Garba)', 'સ્નેહીજનો સંગાથે ઢોલના તાલે પારંપરિક દાંડિયા રાસ અને સંગીતની રમઝટ.', '2026-12-12', '08:00 PM', '11:59 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)', 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦', 'https://maps.google.com/?q=23.0805,72.6582', 'Music', 2, true),
    ('જાન પ્રસ્થાન (Jaan Prasthan)', 'વરરાજાની ભવ્ય જાનનું ઘોડાસર નિવાસસ્થાનેથી ઢોલ-નગારા અને પુષ્પવૃષ્ટિ સાથે પ્રસ્થાન.', '2026-12-13', '08:30 AM', '10:00 AM', 'અવસરનું આંગણું (Departure from Residence)', 'ઇ-૧, શિખર એપાર્ટમેન્ટ, જીવીબા સ્કુલ ની બાજુમાં, ઘોડાસર, અમદાવાદ-૩૮૦૦૫૦', 'https://maps.google.com/?q=22.9865,72.6074', 'Sun', 3, true),
    ('હસ્ત મેળાપ (Hasta Melap - Wedding Ceremony)', 'અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે વૈદિક મંત્રોચ્ચાર સાથે પવિત્ર લગ્ન સંસ્કાર.', '2026-12-13', '11:00 AM', '01:30 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)', 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦', 'https://maps.google.com/?q=23.0805,72.6582', 'Heart', 4, true),
    ('ભોજન સમારંભ (Bhojan Samarambh - Grand Feast)', 'નવદંપતિને આશીર્વાદ સહ પારંપરિક સ્વાદિષ્ટ ભોજન સમારંભ.', '2026-12-13', '12:00 PM', '04:00 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)', 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦', 'https://maps.google.com/?q=23.0805,72.6582', 'Utensils', 5, true);

DELETE FROM public.groom_gallery_photos;

INSERT INTO public.groom_gallery_photos (public_url, caption, alt_text, display_order, is_visible)
VALUES
    ('/images/palace/Romantic_Indian_Wedding_Couple.webp', 'The Royal Union — Jigar & Henal', 'Jigar and Henal Royal Union', 1, true),
    ('/images/palace/Dreamy-Pink-Palace-Lake-Terrace.webp', 'Lake Palace Sunset', 'Dreamy Pink Palace Lake Terrace', 2, true),
    ('/images/palace/Ornate-Pastel-Palace-Archway.webp', 'Sacred Gateway', 'Ornate Pastel Palace Archway', 3, true),
    ('/images/palace/Romantic-Palace-Terrace-by-the-Lake.webp', 'Evening Radiance', 'Romantic Palace Terrace by the Lake', 4, true),
    ('/images/palace/Wedding-Corridor.webp', 'Palace Corridor', 'Wedding Palace Corridor', 5, true),
    ('/images/palace/Gold-Floral-Arch.webp', 'Auspicious Blessings', 'Gold Floral Arch', 6, true);
