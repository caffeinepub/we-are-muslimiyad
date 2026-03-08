# We Are Muslimiyad

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full Islamic companion web app named "We Are Muslimiyad"
- Splash/onboarding screen with Madhab selection (Hanafi, Shafi'i, Sunni/Maliki, Hanbali) stored in local state
- Prayer times feature: auto-detect user location (browser geolocation), fetch accurate prayer times for ALL countries based on selected Madhab using Aladhan API via HTTP outcalls or frontend API call
- Prayer times display for 5 daily prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) with today's date
- Quran section: all 114 Surahs listed with Arabic name, transliteration, English name, verse count; tap to read full surah text in Arabic with transliteration
- Islamic Quiz section: multiple choice questions with 4 options, score tracking, result at end, ability to retry
- Tasbih (Dhikr) counter section: counters for Alhamdulillah, SubhanAllah, Allahu Akbar, Allahu Akbar Al-Kabir, Durood Sharif (each with +1 button, count display, reset button), target 33/100
- Duas (Supplications) section with all important daily duas:
  - Dua before sleeping (Sone ki dua)
  - Dua before eating (Khane ki dua)
  - Dua after eating
  - Dua before entering bathroom (Washroom jane ki dua)
  - Dua after leaving bathroom
  - Dua when looking in mirror (Aaine mein dekhne ki dua)
  - Dua for drinking water (Pani pine ka tarika)
  - Dua when waking up
  - Dua for travelling
  - Dua for entering home
  - Dua for leaving home
  - Dua for rain
  - Dua for parents
  - Many more common daily duas
  - Each dua shown in Arabic, transliteration, and Hindi/Urdu translation
- App logo displayed on splash and header

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Backend: store quiz questions and scores using Motoko (quiz questions array, user score tracking)
2. Frontend onboarding: Madhab selection screen shown on first open, saved to localStorage
3. Frontend navigation: bottom tab bar with sections: Home, Prayer Times, Quran, Quiz, Tasbih, Duas
4. Home screen: greeting, today's prayer times summary, quick access cards
5. Prayer Times page: geolocation + display 5 prayer times using Aladhan public API (frontend fetch)
6. Quran page: list all 114 surahs, tap to read (data embedded in frontend)
7. Quiz page: questions with 4 options, score counter, next/finish flow
8. Tasbih page: 6 dhikr counters with tap-to-increment and reset
9. Duas page: categorized list of all daily duas with Arabic + transliteration + translation
10. Logo shown in header and splash screen
