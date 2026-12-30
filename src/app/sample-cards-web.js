// Hand-written sample cards for web and backend gaps. key: [[front, back]...]
export const WEB_CARDS = {
  react: [
    ['When does a React component re-render?', 'When its state changes, its parent re-renders, or a context it reads changes.'],
    ['What is the dependency array of `useEffect` for?', 'The effect runs again only when one of those values changes. `[]` means once after the first render.'],
    ['Why do list items need a `key`?', 'So React can match items between renders. Use a stable id, not the array index, when the list can reorder.'],
    ['`useMemo` or `useCallback`?', '`useMemo` caches a computed value; `useCallback` caches a function. Both only help when something compares by reference.'],
  ],
  typescript: [
    ['`interface` or `type`?', 'Both describe object shapes. Interfaces can be merged and extended; types can also name unions and tuples.'],
    ['What does `unknown` force you to do that `any` does not?', 'Narrow the value (with `typeof`, `in` or a guard) before you use it.'],
    ['What is a discriminated union?', 'A union whose members share a literal field, such as `kind`, so a `switch` on it narrows the type.'],
    ['What does `Partial<T>` do?', 'Makes every property of `T` optional. Handy for update payloads.'],
  ],
  rest: [
    ['Which HTTP methods are idempotent?', '`GET`, `PUT`, `DELETE`, `HEAD` and `OPTIONS`. `POST` is not, unless you add an idempotency key.'],
    ['`401` or `403`?', '`401`: we do not know who you are. `403`: we know, and you are not allowed.'],
    ['Cursor or offset pagination for a fast-changing feed?', 'Cursor. Offsets skip or repeat items when rows are added between pages.'],
    ['How do you version a public API?', 'Pick one way and keep it: a path prefix such as `/v2`, or a header. Never break a version people use.'],
  ],
  graphql: [
    ['What is the N+1 problem in GraphQL?', 'One query for a list, then one per item for a nested field. Batch them with a DataLoader.'],
    ['Query, mutation or subscription?', 'Query reads, mutation writes, subscription streams updates over a long-lived connection.'],
    ['Why can GraphQL errors arrive with HTTP 200?', 'Errors are returned in the `errors` array next to partial `data`, so check the body, not only the status.'],
    ['How do you stop a client asking for a huge nested query?', 'Limit query depth and cost, and use persisted queries for public clients.'],
  ],
  node: [
    ['What is the event loop?', 'One thread runs your JavaScript; I/O waits in the background and callbacks run when the call stack is empty.'],
    ['Why is a long `for` loop dangerous in a Node.js server?', 'It blocks the event loop, so every other request waits. Move heavy work to a worker thread.'],
    ['`process.nextTick` or `setImmediate`?', '`nextTick` runs before other queued I/O; `setImmediate` runs on the next loop turn, after I/O.'],
    ['How do you handle an error in an `async` route?', 'Wrap it in `try`/`catch` or pass it to the error middleware. An unhandled rejection can crash the process.'],
  ],
  a11y: [
    ['What is the first rule of ARIA?', 'Use a native HTML element with the meaning built in before adding ARIA roles.'],
    ['What contrast does WCAG AA ask for body text?', 'At least 4.5:1, and 3:1 for large text.'],
    ['How should a modal dialog handle focus?', 'Move focus into it, keep it there while open, and return it to the button that opened it.'],
    ['Why is a `div` with a click handler not a button?', 'It cannot be reached with Tab or pressed with Enter or Space, and screen readers do not announce it as a button.'],
  ],
  java: [
    ['What does `@Transactional` do in Spring?', 'Runs the method in a database transaction, committing at the end or rolling back on a runtime exception.'],
    ['Why prefer constructor injection?', 'Dependencies are explicit, fields can be final, and the class is easy to test without Spring.'],
    ['`HashMap` or `ConcurrentHashMap`?', '`ConcurrentHashMap` when several threads write. `HashMap` is not thread-safe.'],
    ['What is the difference between checked and unchecked exceptions?', 'Checked ones must be declared or caught; unchecked ones extend `RuntimeException` and need not be.'],
  ],
  go: [
    ['How does Go handle errors?', 'Functions return an `error` value as the last result, and the caller checks `if err != nil`.'],
    ['What is a goroutine?', 'A lightweight thread managed by the Go runtime, started with `go f()`.'],
    ['Buffered or unbuffered channel?', 'Unbuffered hands off directly and both sides wait. Buffered lets the sender run ahead up to its capacity.'],
    ['What is `context.Context` for?', 'Carrying deadlines, cancellation and request values across API calls and goroutines.'],
  ],
};
