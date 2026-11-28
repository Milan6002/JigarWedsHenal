# Royal Palace — Gujarati Hindu Web Wedding Invitation
## Chi. Jigar (CA) & Chi. Henal (CA)
**Wedding Date:** Sunday, 13th December 2026 (વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪)  
**Location:** Ahmedabad, Gujarat  
**Theme:** Royal Palace (Rajasthani Jharokha & Lake Palace Sunset)

---

## 1. Quick Start

### Prerequisites
- Node.js 18+ or 20+
- npm

### Run Locally
```bash
# 1. Navigate to the project directory
cd "D:\Milan\00Personal\web wedding invitation\royal-palace-invitation"

# 2. Start Vite development server
npm run dev
```

Open [http://localhost:5174](http://localhost:5174) in your browser.

> **Local Demo Mode Active by Default:** All features (interactive call lockscreen, 3D cylindrical photo carousel, RSVP submissions with local persistence, and admin CSV export) work immediately out-of-the-box without requiring any database setup or API keys!

---

## 2. Interactive Features & Design Highlights

1. **Smartphone "Incoming Wedding Call" Lockscreen:**
   - Realistic mobile call UI with battery/signal status.
   - Caller identity: `Jigar ❤️ Henal` (Chi. Jigar CA & Chi. Henal CA).
   - "Remind Me" and "Message (WhatsApp)" quick action buttons.
   - Draggable & clickable **"Slide to Answer"** green phone button.
   - Sliding or tapping unlocks audio autoplay and triggers an auspicious rose petal & gold glitter shower!

2. **Grand Royal Palace Archway Hero:**
   - 3D Jharokha marble archway over Udaipur Lake Palace sunset.
   - Drifting floating sky lanterns (`lantern.webp`) and gently swaying hanging brass lamps (`lamp.webp`).
   - Calligraphy couple names with Gujarati invocations.
   - Floating **"✨ Tap to feel the magic"** button triggering instant 3D petal physics.

3. **Save-The-Date Wax-Sealed Envelope Reveal:**
   - Interactive 3D wax envelope flap unfolding.
   - December 2026 calendar sheet revealed from inside the envelope pocket.
   - Date **13** is highlighted with a pulsing golden heart.
   - Live 4-card countdown timer (Days, Hours, Minutes, Seconds).

4. **3D Cylindrical Photo Carousel ("Captured Moments"):**
   - True 3D perspective circular carousel that rotates on mouse/touch drag or navigation arrows.
   - High-resolution modal Lightbox on image click with keyboard escape support.

5. **Royal Jharokha Wedding Functions Slider:**
   - Palace gate showcasing all 5 ceremonies:
     1. **Mandap Muhurat** — 12-12-2026, Sat, 08:30 AM (Residence)
     2. **Raas - Garba** — 12-12-2026, Sat, 08:00 PM (Naroda Venue)
     3. **Jaan Prasthan** — 13-12-2026, Sun, 08:30 AM (Residence)
     4. **Hasta Melap** — 13-12-2026, Sun, 11:00 AM (Naroda Venue)
     5. **Bhojan Samarambh** — 13-12-2026, Sun, 12:00 PM (Naroda Venue)
   - One-click **Get Directions** (Google Maps).
   - One-click **Add to Calendar** (Google Calendar & `.ics` file download).

6. **Interactive RSVP & Dual-Venue Map:**
   - Ceremony multiselect checkboxes.
   - Guest headcount stepper counter (`-` / `+`).
   - Mobile number input and congratulations note.
   - Interactive OpenStreetMap/Leaflet dual-pin venue navigation for:
     - **Wedding Venue:** All Gujarat Resurgent Trust, Naroda, Ahmedabad.
     - **Residence:** E-1, Shikhar Apartment, Ghodasar, Ahmedabad.

7. **Sacred Family Heritage & Traditional Honors:**
   - Divine Invocations (Ganesh, Umiya Mataji, Bahuchar Mataji, Nathji Bawa).
   - Elders with Affection (સ્નેહાધીન).
   - Maternal Relatives (મોસાળ પક્ષ - કનેરીયા પરિવાર).
   - Well-Wishers (દર્શનાભિલાષી).
   - Family Businesses (મહાદેવ ટાયર રીટ્રેડર્સ, ન્યુ મહાદેવ ટાયર સોલ્સ, ક્રિએટીવ એલાઈનમેન્ટ, જય ઉમિયા પોલી પ્લાસ્ટ).
   - Kids' Tahuko rhyme by **Advit & Jensi** ("નાનકડા પગે ખુશીઓ લઈને આવ્યા છીએ...").
   - Host & Contact: Shri Pravinbhai Ambavibhai Makadia (Mo. 98247 13844).

8. **Bilingual Support (ગુજરાતી / English):**
   - Instant language toggle floating pill at top right.

9. **Music Player & Equalizer:**
   - Background Shehnai melody (`wedding-melody.mp3`).
   - Floating equalizer bars widget with play/pause/mute toggle.

10. **Protected Administration Portal (`/admin`):**
    - Real-time RSVP responses counter and attending headcount.
    - Search guest names and filter by ceremony.
    - **1-Click "Export CSV"** for guest coordination.

---

## 3. Production Deployment (Cloudflare Pages)

```bash
# Production Build
npm run build
```
- **Build output directory:** `dist`
- **Routing:** Supported with `public/_redirects` (`/*  /index.html  200`).
