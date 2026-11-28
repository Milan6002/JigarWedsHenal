ALTER TABLE public.wedding_content
ADD COLUMN IF NOT EXISTS couple_photo_1_url text DEFAULT '/images/palace/Romantic_Indian_Wedding_Couple.webp',
ADD COLUMN IF NOT EXISTS couple_photo_2_url text DEFAULT '/images/palace/Ornate-Pastel-Palace-Archway.webp';
