# 📈 Progress Log

| Day | Topic | Status | Notes / weak spots to revisit |
|-----|-------|--------|-------------------------------|
| 1 | JavaScript, TypeScript & Setup | ✅ Done 2026-11-18 | All 8 steps + "Done when" checklist ✅ (dev, lint, format, typecheck, build, `.nvmrc`/`engines`). **Strong:** spread/immutability, `??` vs `||`, reading tsc errors, debugging the broken fetch (found all 5 bugs). **Revisit:** ① microtask (Promise/await) vs macrotask (setTimeout) names — on Day 4; JS *hands off* waiting work, `await` pauses only that function. ② Render cycle order: trigger → render (no DOM) → reconcile → commit (= DOM update). ③ StrictMode double-runs effects mount→cleanup→mount (Day 4). ④ Why index keys break on sort/filter (Day 3 search). ⑤ Truthy `if (x?.y)` ≠ `??` for `''`. ⑥ Save `setTimeout` IDs to clear them. Notes: `notes/day-01.md`. |
| 2 | Components, Props, Refs | ✅ Done 2026-11-19 | 4 blocks: props + children + keys, conditional UI + CSS Modules, ref + portal Dialog (Esc, focus return), SearchBar/DepartmentFilter/EmptyState with filtering in parent. **Strong:** parent owns data, derived data (no state for `visible`), portals. **Revisit:** ① `0` is falsy — `&&` returns left value and React renders numbers → use `> 0`. ② React 19 passes `ref` as a normal prop (`<TextInput ref={r} />`), no `forwardRef`. ③ `toLowerCase()` = case-insensitive; `trim()` → `""` matches everything. ④ Save files before review (Ctrl+S / Auto Save). Notes: `notes/day-02.md`. |
| 3 | State, Events, Forms | ✅ Done 2026-11-24 | Built a typed Customer Profile form with React Hook Form and Zod. Included profile/contact fields, dynamic addresses, Indian mobile/PIN rules, masked ID, accessible errors, review summary, submit locking, and mock server-field errors. Verified with TypeScript, ESLint, and production build. **Strong:** form/default values, `useFieldArray`, Zod-to-TypeScript types, `handleSubmit`, field-level accessibility, submit state. **Revisit:** ① server errors should come from real API responses (400/409/422) and use `setError`. ② `reset()` is for resetting form state after success. ③ `useWatch` should be used only for UI that needs live values. ④ Keep full ID numbers out of client state/logs. Notes: `notes/day-03.md`. |
| 4 | Hooks, Effects, Concurrency | ✅ Done 2026-11-27 | Built `useDebouncedValue` (search) and `useOnlineStatus` (`useSyncExternalStore`). **Pending:** cancellable search, 5,000-row filter with before/after profile, `useEffectEvent`/`useTransition`/Suspense practice. **Revisit:** ① hooks written as `.js` break `npm run typecheck` (TS7016) → use `.ts` with typed parameters. ② Remove unused imports. ③ Run typecheck, lint and format before committing. Notes: `notes/day-04.md`. |
| 5 | Routing & Navigation | ✅ Done (with carry-overs) 2026-12-07 | Built `react-router-masterclass` (JS, React Router 8.5.3): layouts + `Outlet`, `NavLink` + `end`, `:id` + `useParams` (bad ID handled), filter in URL (`useSearchParams`), `ProtectedRoute` + redirect-back after login, logout, 404. Fixed bug: `createContext` called inside `useAuth` → new empty context each call. **Carry-over:** ① lazy page + chunk-failure retry ② error / access-denied page ③ Edit page ④ apply routing to `employee-directory` (TS) ⑤ small fixes: unused `Link` import (lint fails), empty `useEffect` in UserDetails, email in localStorage (PII), empty `Profile.jsx`, filter `aria-pressed` + empty message. **Revisit:** create a context ONCE at module level. |
| 6 | API, Auth & Server State | ⏳ Started 2026-12-07 | Block 1 of 4: HTTP basics + central API client. |
| 7 | Shared State & Architecture | ⬜ | |
| 8 | React 19.x, Compiler, SSR | ⬜ | |
| 9 | Accessibility, Design System, i18n | ⬜ | |
| 10 | Testing & Quality Gates | ⬜ | |
| 11 | Performance, Security, Delivery | ⬜ | |
| 12 | Enterprise Architecture | ⬜ | |
| 13 | Capstone I | ⬜ | |
| 14 | Capstone II | ⬜ | |
| 15 | Capstone Verification & Demo | ⬜ | |

Legend: ⬜ not started · ⏳ in progress · ✅ done
