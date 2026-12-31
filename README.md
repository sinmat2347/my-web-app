# AlabanzaFlow

A bilingual, responsive worship-planning demo for a church music team. Open `index.html` for the planner.

## Features
- English / Español interface, service templates, setlist tutorial, run sheets, and stage view.
- Role-aware demo profiles, sample services, team roster, availability, rehearsal checklist, editable band cues, and a bilingual song library.
- Setlist ordering, medley grouping, energy arc, key and tempo transition suggestions, chord transposition, and letter / solfege display.
- Phase 2 service planning: service theme, scripture reference, worship leader, editable service details, duplicate/delete workflows, and per-song sections.
- Phase 3 print-ready service handout with service details, timed run of show, song keys / BPM / meter, musician cues, and assigned team. Use the browser print dialog to save as PDF.
- Phase 4 data backup and restore: from the Services page, choose **Download backup** to save a JSON copy of your browser data, or **Restore from backup** to restore a supported backup file.
- Music directors can add, edit, and delete custom songs in a browser-based library. Songs can be added to services.
- WhatsApp share sheet and Supabase email/password authentication with director church-workspace creation.

## Backup and restore
Open **Services** and use **Download backup**. Store the downloaded `.json` file somewhere safe, such as a computer folder and a separate cloud or external-drive location. To restore, open **Services**, choose **Restore from backup**, select an AlabanzaFlow JSON backup, and confirm. Restore replaces the AlabanzaFlow data in the current browser, so create a fresh backup first if you want to preserve the current state. The backup includes the app's saved services, song library changes, team data, availability, and preferences.

## Data and security notes
Authentication uses Supabase Auth. The current planner content (services, songs, roster, availability, and edits) is still stored in browser `localStorage`, namespaced per signed-in user; it is not yet synchronized through Supabase or shared between team members. Server-side Row Level Security and database-backed planner tables are still required before treating this as a production multi-user service. A JSON backup is readable text and may contain church service details and team information, so store it privately. Never upload it to a public repository. Shared database/sync and server-side permissions for planner content still require additional backend work and verified Row Level Security policies.

Chord progressions are illustrative demo patterns, not authoritative arrangements. The library does not include copyrighted lyrics; teams can add lyrics and arrangement notes they are licensed to use.

## GitHub Pages
The static site is deployed from the `main` branch by `.github/workflows/pages.yml`.

## Supabase data integration status

The planner now resolves the signed-in user's `church_members` row and loads that church's `songs` records from Supabase. New songs, edits to church-owned songs, and deletions are written to the existing `public.songs` table and remain scoped by `church_id`. The existing built-in sample songs remain available as examples.

Services, service setlists, team assignments, availability, and Learn/tutorial content have not yet been migrated to Supabase; those remain in the existing browser-side data model. They should be integrated in separate tested stages. The browser must use only the Supabase publishable/anon key, never a service-role key.
