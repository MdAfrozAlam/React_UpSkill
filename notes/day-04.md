# Day 4 — Hooks, Effects, Concurrency & Suspense

## Rules of Hooks

- Call hooks only at the top level, never inside `if`, loops or nested functions.
- Call hooks only from components or other hooks.
- React identifies hooks by call order, so the order must stay the same on every render.

## `useEffect`

- An effect runs after render to sync with an outside system (timer, event listener, request).
- Return a cleanup function. It runs before the next effect and on unmount.
- Dependencies: no array = every render, `[]` = after mount, `[a]` = when `a` changes.
- List every value the effect reads. Follow the `exhaustive-deps` lint rule.
- StrictMode runs mount → cleanup → mount in development to expose missing cleanup.
- You do not need an effect to calculate a value (filter during render) or to handle a click.

## Other hooks

| Hook | Use it for |
|------|------------|
| `useRef` | Keep a value or DOM element without re-rendering |
| `useContext` | Read shared values without passing props down |
| `useLayoutEffect` | Measure the DOM before the browser paints |
| `useId` | Stable ids for labels and ARIA (not for list keys) |
| `useSyncExternalStore` | Subscribe to data that lives outside React |
| `useEffectEvent` | Read the latest value in an effect without making it a dependency |

## Custom hooks (built today)

A custom hook is a function starting with `use` that packages hook logic. Each caller gets its own state.

**`useDebouncedValue(value, delay)`** returns the value after it stops changing for `delay` ms.

- A timer in `useEffect` sets the value; cleanup calls `clearTimeout`.
- The input uses `query` (updates instantly). Filtering uses `debouncedQuery` (waits 300 ms).

**`useOnlineStatus()`** returns `true` or `false`.

- `subscribe` adds the `online` and `offline` listeners and returns a function that removes them.
- `getSnapshot` reads `navigator.onLine`. `getServerSnapshot` is the value used on the server.
- `true` only means a network connection exists, not that the API is reachable.

## Async safety

- Cancel old requests in cleanup with `AbortController`, so a slow old reply cannot overwrite a new one.
- Ignore the `AbortError`; show only real errors.
- Order of execution: current code → microtasks (Promise, `await`) → macrotasks (`setTimeout`).

## Concurrent rendering

| Tool | Use it when |
|------|-------------|
| Debounce | You want to wait before doing work, such as calling an API |
| `useTransition` | You own the state update and can mark it as non-urgent |
| `useDeferredValue` | You receive a value and let the slow part of the UI lag behind |

None of these make slow code faster. They keep typing responsive.

## Suspense

- `<Suspense fallback={…}>` shows the fallback while a child is loading.
- It works with `lazy()` components and `use()` data, not with fetches inside `useEffect`.
- Errors need an Error Boundary; Suspense only handles waiting.

## Effect bug checklist

- [ ] Is an effect really needed?
- [ ] Is every dependency listed?
- [ ] Does cleanup undo the timer, listener or request?
- [ ] Does it still work when run twice (StrictMode)?
- [ ] Can an old async result overwrite a newer one?

## Still to practise

- Cancellable search with `AbortController`.
- 5,000-row filter with `useDeferredValue` and a before/after Profiler comparison.
- `useEffectEvent`, `useTransition` and Suspense in the app.
