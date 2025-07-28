WonderWizAI — Masterplan

30-second Elevator Pitch

WonderWizAI is a magical web and tablet app that helps children ages 5–10 process emotions through screen-free, creative projects. Kids pick how they feel, then receive personalized prompts — like crafts, expressive builds, or energetic challenges — using household materials. Each activity supports emotional regulation and imaginative play, with caregiver support and insight tools built in.

Problem & Mission

Problem: Many young children struggle to express or regulate big feelings — and parents or educators often lack easy, developmentally-appropriate tools to help.

Mission: Equip kids with a playful, screen-free way to process emotions, and empower caregivers with insights into their emotional world.

Target Audience

Primary: Children ages 5–10

Secondary: Parents, caregivers, educators, therapists

Core Features

Mood Selector: Tap-based flow to choose moods and sub-moods with illustrated buttons

Prompt Generator: Personalized, screen-free activity cards with steps, goals, and cheerful animations

Prompt Journal: View mood history and saved prompts; caregiver tools for trends/export

Caregiver Dashboard: See patterns, notes, favorites, printable reports

AI Mood-Match Wizard (V1+): Suggests better-fit prompts using time, weather, and materials

High-Level Tech Stack

Frontend: React + Vite + TypeScript — fast, component-driven UI

UI Kit: shadcn/ui + Tailwind CSS — rapid styling and clean, playful design

Backend: Supabase — real-time data, auth, and storage

Auth: Supabase Auth — email/password for adults, child sub-accounts

Platform: Web-first; optimized for tablets used in homes, classrooms, therapy offices

Conceptual Data Model (ERD in words)

User (parent/educator): id, email, role, preferences

ChildProfile: id, name, age, linked to User

MoodLog: id, child_id, date, primary_mood, sub_moods[], prompt_id

Prompt: id, title, category, materials[], steps[], goal

Favorites: user_id, prompt_id

Notes: user_id, child_id, content, timestamp

UI Design Principles

Don’t make me think: Tap-only mood flow, no typing, clear call-to-actions

Design for scanning: Bold icons, short copy, big buttons

Self-explanatory UI: Each mood step and card is visual, guided, and delightful

Three-click rule: Feel → Choose → Prompt, all in under 30 seconds

Relentless trimming: Minimal words, joyful tone, white space breathing room

Security & Compliance Notes

No child PII stored without adult account

Supabase RLS (row-level security) ensures isolation of child data

GDPR- and COPPA-conscious: parent/guardian consent required

PDF exports avoid names unless explicitly added by adult

Phased Roadmap

MVP:

Mood selector

Prompt generator

Caregiver dashboard (basic filtering, summary, export)

V1:

Prompt journal & favorites

Print/save prompt cards

Notes for therapists/educators

V2:

AI-enhanced mood-matching wizard

Voice-based narration or mascot guidance

Group use mode for classrooms/therapy

Risks & Mitigations

Too complex for young kids: Keep flows <3 taps, no reading required

Caregiver overwhelm: Provide onboarding tips, default summaries

Material mismatch: Use common household items; allow material filtering in future

Data privacy: Use Supabase’s secure auth and anonymized child profiles

Future Expansion Ideas

Customizable WonderWiz mascot with voice or animations

Activity packs by theme (bedtime, school stress, etc.)

Community-uploaded prompt cards (moderated)

Mood-trend visualizations for therapists or IEPs

Integration with smart speakers (voice-led prompts)ma
