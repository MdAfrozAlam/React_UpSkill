# Day 3 — State, Events & Forms

## State and events

- `useState` stores local component memory.
- An event updates state, which triggers React to render again.
- `useReducer` is useful when several actions change the same state.
- Lift shared state to the nearest common parent.

## React Hook Form

- `useForm()` manages form values and submission.
- `register()` connects an input to form state.
- `handleSubmit()` first validates, then runs the success handler.
- `formState.isSubmitting` disables repeated submissions while work is running.
- `useFieldArray()` manages dynamically added address rows.
- `reset()` restores default values after successful submission.
- `useWatch()` reads live form values for UI such as the review summary.

## Zod validation

- Zod describes validation rules.
- `z.infer<typeof schema>` creates the matching TypeScript type.
- `zodResolver()` connects Zod validation to React Hook Form.
- The same schema provides runtime validation and compile-time types.

## Indian profile formats

- Mobile: 10 digits, starting with 6, 7, 8, or 9.
- PIN code: exactly 6 digits.
- ID: only the last 4 digits should be stored or shown.

## Accessible errors

- Add `aria-invalid` to fields with errors.
- Point `aria-describedby` to the error or help text.
- Use `role="alert"` for immediate error announcements.
- Every input needs a visible label.

## Server errors

Use `setError(fieldName, { message })` for API errors mapped to a field.
Expected API statuses include 400 validation, 409 conflict, and 422 unprocessable data.
