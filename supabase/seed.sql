-- ==============================================================================
-- Royal Palace Wedding Invitation - Groom Side Seed Data (Jigar & Henal)
-- ==============================================================================

INSERT INTO public.wedding_content (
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

DELETE FROM public.wedding_events;

INSERT INTO public.wedding_events (title, description, event_date, start_time, end_time, venue_name, venue_address, directions_url, icon_name, display_order, is_active)
VALUES
    ('મંડપ મુહૂર્ત (Mandap Muhurat)', 'અમારા કુળદેવી શ્રી ઉમિયા માતાજી અને શ્રી નાથજી બાવાની અસીમ કૃપા સાથે મંડપ સ્થાપના.', '2026-12-12', '08:30 AM', '11:00 AM', 'અવસરનું આંગણું (Residence)', 'ઇ-૧, શિખર એપાર્ટમેન્ટ, જીવીબા સ્કુલ ની બાજુમાં, ઘોડાસર, અમદાવાદ-૩૮૦૦૫૦', 'https://maps.google.com/?q=22.9865,72.6074', 'Sparkles', 1, true),
    ('રાસ - ગરબા (Raas - Garba)', 'સ્નેહીજનો સંગાથે ઢોલના તાલે પારંપરિક દાંડિયા રાસ અને સંગીતની રમઝટ.', '2026-12-12', '08:00 PM', '11:59 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)', 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦', 'https://maps.google.com/?q=23.0805,72.6582', 'Music', 2, true),
    ('જાન પ્રસ્થાન (Jaan Prasthan)', 'વરરાજાની ભવ્ય જાનનું ઘોડાસર નિવાસસ્થાનેથી ઢોલ-નગારા અને પુષ્પવૃષ્ટિ સાથે પ્રસ્થાન.', '2026-12-13', '08:30 AM', '10:00 AM', 'અવસરનું આંગણું (Departure from Residence)', 'ઇ-૧, શિખર એપાર્ટમેન્ટ, જીવીબા સ્કુલ ની બાજુમાં, ઘોડાસર, અમદાવાદ-૩૮૦૦૫૦', 'https://maps.google.com/?q=22.9865,72.6074', 'Sun', 3, true),
    ('હસ્ત મેળાપ (Hasta Melap - Wedding Ceremony)', 'અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે વૈદિક મંત્રોચ્ચાર સાથે પવિત્ર લગ્ન સંસ્કાર.', '2026-12-13', '11:00 AM', '01:30 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)', 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦', 'https://maps.google.com/?q=23.0805,72.6582', 'Heart', 4, true),
    ('ભોજન સમારંભ (Bhojan Samarambh - Grand Feast)', 'નવદંપતિને આશીર્વાદ સહ પારંપરિક સ્વાદિષ્ટ ભોજન સમારંભ.', '2026-12-13', '12:00 PM', '04:00 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)', 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦', 'https://maps.google.com/?q=23.0805,72.6582', 'Utensils', 5, true);

DELETE FROM public.gallery_photos;

INSERT INTO public.gallery_photos (public_url, caption, alt_text, display_order, is_visible)
VALUES
    ('/images/palace/Romantic_Indian_Wedding_Couple.webp', 'The Royal Union — Chi. Jigar & Chi. Henal', 'Chi. Jigar and Chi. Henal Royal Union', 1, true),
    ('/images/palace/Dreamy-Pink-Palace-Lake-Terrace.webp', 'Lake Palace Sunset', 'Dreamy Pink Palace Lake Terrace', 2, true),
    ('/images/palace/Ornate-Pastel-Palace-Archway.webp', 'Sacred Gateway', 'Ornate Pastel Palace Archway', 3, true),
    ('/images/palace/Romantic-Palace-Terrace-by-the-Lake.webp', 'Evening Radiance', 'Romantic Palace Terrace by the Lake', 4, true),
    ('/images/palace/Wedding-Corridor.webp', 'Palace Corridor', 'Wedding Palace Corridor', 5, true),
    ('/images/palace/Gold-Floral-Arch.webp', 'Auspicious Blessings', 'Gold Floral Arch', 6, true);
