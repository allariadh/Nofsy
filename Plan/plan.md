# Nafsyapp (نفسي) — Build Plan

A full Arabic RTL mental health platform with landing, auth, dashboards, specialist listings, booking flow, and settings — using mock data (no backend).

## Design System

- Add Tajawal font via `<link>` in `__root.tsx`.
- Set `<html lang="ar" dir="rtl">` in the root shell.
- Update `src/styles.css` with brand tokens:
  - `--primary` sage `#7A9E7E`, `--secondary` purple `#9B8FC4`, `--accent` rose `#C97B84`
  - `--background` `#F0EEEA`, `--card` `#FFFFFF`, `--foreground` `#2C2C2A`, `--muted-foreground` `#6B6B68`
  - `--radius: 0.75rem` (12px cards, 8px buttons via existing radius-md)
  - `--font-sans: "Tajawal", sans-serif`
- Logo: text-based component "N🧠ofsy" rendered with the three brand colors + Lucide `Brain` icon.

## Routes (TanStack Start file-based)

```
src/routes/
  __root.tsx                  -> RTL shell + Tajawal + shared layout (Navbar + MobileNav + <Outlet/>)
  index.tsx                   -> Landing
  login.tsx                   -> User login
  register.tsx                -> User register
  specialist-login.tsx        -> Specialist login
  specialist-register.tsx     -> Specialist register
  dashboard.tsx               -> User dashboard (mood + services + appointments)
  specialists.$type.tsx       -> Listing (psychology|speech-therapy|development)
  book.$specialistId.tsx      -> 3-step booking + payment
  specialist.dashboard.tsx    -> Specialist dashboard
  settings.tsx                -> Adapts by role (from local state)
  about.tsx                   -> من نحن
  contact.tsx                 -> تواصل معنا
```

Auth/role state stored in `localStorage` + a small React context (mock — no real backend).

## Components

- `components/Logo.tsx` — text logo with brain icon
- `components/Navbar.tsx` — top nav (RTL, logo right)
- `components/MobileBottomNav.tsx` — 4-icon bottom nav (mobile only)
- `components/SpecialistCard.tsx`
- `components/CourseCard.tsx`
- `components/MoodCheck.tsx`
- `components/ServiceCard.tsx`
- `components/AppointmentList.tsx`
- `components/booking/{DateTimeStep,ConfirmStep,PaymentStep}.tsx`
- Reuse shadcn `button`, `card`, `input`, `label`, `select`, `badge`, `calendar`, `tabs`, `dropdown-menu`, `switch`.

## Mock Data

`src/data/mock.ts` exports:
- `psychologists` (6), `speechTherapists` (4), `devCoaches` (4) — each with id, name, photo (Unsplash/pravatar URL), specialty, bio, years, rating, reviews, price, availability slots
- `courses` (6)
- `appointments` (5) for demo user
- helper `getSpecialistsByType(type)` and `getSpecialistById(id)`

## Key Details

- All copy in Arabic; aria-labels in Arabic.
- RTL-safe spacing: use `ms-*`/`me-*` Tailwind logical utilities; `text-right` defaults via dir.
- Mobile-first; bottom nav hidden ≥ md.
- Mood click + booking submit show toast (`sonner`) and update local state.
- Payment is mock — validation only, then success screen.
- Calendar: shadcn `calendar` with Arabic locale (`date-fns/locale/ar-SA`).
- No backend, no Lovable Cloud — pure frontend with mock data per spec.

## Out of Scope

- Real auth, payments, persistence beyond localStorage.
- French/English translations (selector renders but Arabic only is implemented).

After approval I'll create all routes, components, mock data, and styling in one pass.