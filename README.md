# AlabanzaFlow

A bilingual, responsive worship-planning demo for a Latino Pentecostal music team. Open `index.html` for the team portal home page or `portal.html` for the planner demo.

## What is included

- English / Español interface, service templates, setlist tutorial, service run sheets, and stage view.
- Role-aware demo profiles for a music director, worship leaders, and musicians. Use the profile menu to switch between them.
- Sample services, team roster, availability and blockout dates, rehearsal checklist, editable band cues, and a 20-song bilingual library.
- Setlist ordering, corito medley grouping, energy arc, key and tempo transition suggestions, chord transposition, and letter / solfege display.
- Phase 2 service planning: service theme, scripture reference, worship leader, editable service details, duplicate-a-service workflow, and per-song sections (Opening, Praise, Worship, Closing) shown in the run sheet.
- Browser print-to-PDF and a WhatsApp share sheet with the service summary.
- Music directors can add, edit, and delete custom songs in a permanent browser-based library with bilingual titles, original and preferred keys, BPM, meter, category, energy, and musician notes; songs can be added to services.
- The home page provides the sign-in/create-account UI, with role selection, terms consent, accessible validation, and a sheet-music approval notice. It is a static front-end prototype; account services are not connected. `login.html` redirects to the home page.

## Demo and data notes

This is a front-end prototype, not a production multi-user service. The profile selector simulates roles; it does not authenticate users or enforce server-side permissions. Demo edits (including service details, duplicated services, and song-section assignments) are saved in the current browser's `localStorage` and are not shared with other devices or accounts. Export/backup is recommended before clearing browser data. Production login, shared database/sync, permissions, and hosted share links require a backend.

Chord progressions are illustrative demo patterns, not authoritative arrangements. The library intentionally does not include copyrighted lyrics; teams can add lyrics and arrangement notes they are licensed to use.

## GitHub Pages

The static site is deployed from the `main` branch by `.github/workflows/pages.yml`. After the first successful deployment, it is available at <https://sinmat2347.github.io/my-web-app/>.
