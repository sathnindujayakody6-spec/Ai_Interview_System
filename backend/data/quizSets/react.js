module.exports = [
  // Set 3 (21-30)
  {
    topic: 'React',
    question: 'What is the Virtual DOM reconciliation "diffing" assumption React uses to update the UI in O(n) time?',
    options: [
      'Different element types produce different trees, and developer-supplied key props identify stable elements across renders',
      'React compares every CSS pixel of the real DOM before every render',
      'React always destroys and recreates the entire document body on state changes',
      'React requires every component to be a pure class component'
    ],
    correctAnswer: 'Different element types produce different trees, and developer-supplied key props identify stable elements across renders',
    explanation: 'Heuristic diffing by element type and sibling keys keeps Virtual DOM reconciliation linear.'
  },
  {
    topic: 'React',
    question: 'What happens if you mutate a state array directly via `items.push(newItem); setItems(items);` in React?',
    options: [
      'React skips re-rendering because Object.is(prev, next) sees the exact same array reference',
      'React throws a FatalMutateError automatically',
      'React creates a deep clone before comparing references',
      'The browser refreshes the page automatically'
    ],
    correctAnswer: 'React skips re-rendering because Object.is(prev, next) sees the exact same array reference',
    explanation: 'Always pass a new array/object reference (e.g. [...items, newItem]) so React detects state updates.'
  },
  {
    topic: 'React',
    question: 'What is a "Custom Hook" in React, and what naming rule must it follow?',
    options: [
      'A reusable JavaScript function starting with `use` that can call other React hooks',
      'Any class extending React.Hook',
      'A function wrapped in React.memo() starting with `with`',
      'A global Redux reducer file'
    ],
    correctAnswer: 'A reusable JavaScript function starting with `use` that can call other React hooks',
    explanation: 'The `use` prefix lets React linter and runtime enforce the Rules of Hooks.'
  },
  {
    topic: 'React',
    question: 'Why must React hooks never be called conditionally inside an `if` statement or loop?',
    options: [
      'React tracks hook state by call order on each render, so changing call order corrupts state association',
      'JavaScript syntax forbids calling functions inside conditionals',
      'Hooks execute before JSX compiles in Babel',
      'Conditional hooks cause infinite network fetches'
    ],
    correctAnswer: 'React tracks hook state by call order on each render, so changing call order corrupts state association',
    explanation: 'Consistent top-level hook order ensures React matches each hook slot correctly across renders.'
  },
  {
    topic: 'React',
    question: 'How does passing an initializer function `useState(() => expensiveParse())` help performance?',
    options: [
      'React invokes the initializer function only once on initial mount instead of on every re-render',
      'It runs the computation on a background Web Worker',
      'It caches the state automatically in sessionStorage',
      'It prevents the component from ever re-rendering'
    ],
    correctAnswer: 'React invokes the initializer function only once on initial mount instead of on every re-render',
    explanation: 'Lazy state initialization avoids re-running expensive startup logic on subsequent renders.'
  },
  {
    topic: 'React',
    question: 'What is the purpose of `<React.Fragment>` (or `<>...</>`) in JSX?',
    options: [
      'Groups multiple sibling JSX elements without adding an extra wrapper DOM node',
      'Isolates CSS styles like Shadow DOM',
      'Memoizes child components automatically',
      'Catches runtime rendering exceptions'
    ],
    correctAnswer: 'Groups multiple sibling JSX elements without adding an extra wrapper DOM node',
    explanation: 'Fragments satisfy single-root JSX syntax without cluttering HTML structure (e.g. inside <table> rows).'
  },
  {
    topic: 'React',
    question: 'What does `React.StrictMode` intentionally do in development mode to help catch impure components and missing cleanups?',
    options: [
      'Double-invokes component renders, state initializers, and useEffect setup/cleanup cycles in development',
      'Disables all console.log statements in production',
      'Forces TypeScript type checking in the browser',
      'Blocks all HTTP requests to localhost'
    ],
    correctAnswer: 'Double-invokes component renders, state initializers, and useEffect setup/cleanup cycles in development',
    explanation: 'StrictMode double-invocation exposes side-effect leaks and impure rendering early in development only.'
  },
  {
    topic: 'React',
    question: 'When using `useContext(ThemeContext)`, what happens to every component consuming that context when its Provider value changes?',
    options: [
      'Every consumer component re-renders even if an ancestor is wrapped in React.memo()',
      'Only the top-most consumer re-renders',
      'No component re-renders unless forceUpdate() is called',
      'Context updates are batched until page reload'
    ],
    correctAnswer: 'Every consumer component re-renders even if an ancestor is wrapped in React.memo()',
    explanation: 'Context updates bypass intermediate React.memo checks for components subscribing via useContext.'
  },
  {
    topic: 'React',
    question: 'How does an Uncontrolled Component in React read form input values on submit?',
    options: [
      'Directly from the DOM node via a ref (`inputRef.current.value`) or `FormData` instead of React state on every keystroke',
      'By storing every character inside Redux',
      'By disabling the HTML <form> element',
      'By calling useEffect on every keypress'
    ],
    correctAnswer: 'Directly from the DOM node via a ref (`inputRef.current.value`) or `FormData` instead of React state on every keystroke',
    explanation: 'Uncontrolled inputs let the DOM hold the value and read it via refs or FormData on submission.'
  },
  {
    topic: 'React',
    question: 'What is the difference between `useRef` and a plain `let` variable declared inside a functional component?',
    options: [
      'useRef persists the same mutable `.current` object across all re-renders, whereas a local `let` variable resets on every render',
      'Changing useRef.current triggers an immediate re-render',
      'A local let variable persists across renders automatically',
      'useRef can only store DOM element references, never numbers or timers'
    ],
    correctAnswer: 'useRef persists the same mutable `.current` object across all re-renders, whereas a local `let` variable resets on every render',
    explanation: 'useRef acts as an instance box preserved across component renders without triggering re-renders.'
  },

  // Set 4 (31-40)
  {
    topic: 'React',
    question: 'What is "prop drilling" in React applications?',
    options: [
      'Passing props manually through multiple intermediate components that do not need them just to reach a deeply nested child',
      'Validating prop types at runtime with TypeScript',
      'Mutating incoming props inside a child component',
      'Spreading {...props} onto native HTML buttons'
    ],
    correctAnswer: 'Passing props manually through multiple intermediate components that do not need them just to reach a deeply nested child',
    explanation: 'Prop drilling can be reduced using component composition (children) or React Context.'
  },
  {
    topic: 'React',
    question: 'Why does changing the `key` prop on a React component instance (e.g. `<Profile key={userId} />`) reset its internal state?',
    options: [
      'React treats a different key as a completely new component instance, unmounting the old one and mounting a fresh one',
      'Changing key mutates localStorage directly',
      'React clears all Context providers above that component',
      'key props are passed directly to document.cookie'
    ],
    correctAnswer: 'React treats a different key as a completely new component instance, unmounting the old one and mounting a fresh one',
    explanation: 'Using key={id} is an idiomatic React pattern to cleanly reset child state when switching entities.'
  },
  {
    topic: 'React',
    question: 'Which React 18 hook generates unique, deterministic IDs safe across both server-side rendering (SSR) and client hydration?',
    options: ['useId()', 'useUuid()', 'useKey()', 'useRefId()'],
    correctAnswer: 'useId()',
    explanation: 'useId() produces matching accessibility IDs (like htmlFor/aria-describedby) without SSR hydration mismatches.'
  },
  {
    topic: 'React',
    question: 'What problem does `useTransition` solve in React 18 concurrent rendering?',
    options: [
      'Marks non-urgent state updates (like filtering a huge list) as interruptible transitions so urgent typing input stays snappy',
      'Automatically runs CSS page fade animations between routes',
      'Replaces React Router entirely',
      'Converts synchronous fetch calls into WebSockets'
    ],
    correctAnswer: 'Marks non-urgent state updates (like filtering a huge list) as interruptible transitions so urgent typing input stays snappy',
    explanation: 'startTransition keeps high-priority UI interactions responsive while expensive renders happen in the background.'
  },
  {
    topic: 'React',
    question: 'What does `useDeferredValue(query)` do in React 18?',
    options: [
      'Defers updating a derived UI value until urgent input updates finish, preventing lag during fast typing',
      'Delays mounting a component until after 5 seconds',
      'Suspends the entire app until all images load',
      'Persists form state across page refreshes'
    ],
    correctAnswer: 'Defers updating a derived UI value until urgent input updates finish, preventing lag during fast typing',
    explanation: 'useDeferredValue lets expensive filtered views lag slightly behind the input value without blocking keystrokes.'
  },
  {
    topic: 'React',
    question: 'In React, why should you avoid defining nested child component functions (`const Child = () => ...`) INSIDE a parent component body?',
    options: [
      'Each parent render creates a brand-new Child function reference, causing React to unmount and remount Child (losing state and focus) on every render',
      'JSX forbids rendering functions defined inside other functions',
      'Nested components cannot receive props',
      'It disables React DevTools completely'
    ],
    correctAnswer: 'Each parent render creates a brand-new Child function reference, causing React to unmount and remount Child (losing state and focus) on every render',
    explanation: 'Always define components at module top level so their component type reference stays stable.'
  },
  {
    topic: 'React',
    question: 'Which hook lets a child component customize the ref value exposed to a parent component via `forwardRef`?',
    options: ['useImperativeHandle', 'useExposeRef', 'useParentRef', 'useRefBridge'],
    correctAnswer: 'useImperativeHandle',
    explanation: 'useImperativeHandle exposes a controlled imperative API (like focus() or reset()) instead of the raw DOM node.'
  },
  {
    topic: 'React',
    question: 'What happens when a component throws an error inside an `onClick` event handler — does a React Error Boundary catch it?',
    options: [
      'No; Error Boundaries catch errors during rendering, lifecycle methods, and constructors, not inside async callbacks or event handlers',
      'Yes; Error Boundaries catch every error in event handlers and setTimeout automatically',
      'React converts event handler errors into JSX fallback nodes automatically',
      'Only if the component uses Redux'
    ],
    correctAnswer: 'No; Error Boundaries catch errors during rendering, lifecycle methods, and constructors, not inside async callbacks or event handlers',
    explanation: 'Handle event handler and async errors using standard try/catch blocks and local error state.'
  },
  {
    topic: 'React',
    question: 'What is "hydration" in Server-Side Rendered (SSR) React applications?',
    options: [
      'React attaches event listeners and internal fiber state onto server-rendered HTML markup in the browser',
      'Compressing images into base64 strings on the server',
      'Caching API JSON responses inside IndexedDB',
      'Converting JSX files into CSS stylesheets'
    ],
    correctAnswer: 'React attaches event listeners and internal fiber state onto server-rendered HTML markup in the browser',
    explanation: 'Hydration turns static SSR HTML into a fully interactive client-side React application.'
  },
  {
    topic: 'React',
    question: 'What causes a React "hydration mismatch" warning in SSR apps?',
    options: [
      'Rendering different initial output on the server vs the first client render (such as Date.now() or window checks during render)',
      'Using Tailwind CSS classes inside JSX',
      'Having more than 10 useState hooks in a page',
      'Passing boolean props to native HTML elements'
    ],
    correctAnswer: 'Rendering different initial output on the server vs the first client render (such as Date.now() or window checks during render)',
    explanation: 'Initial client render output must match the server-generated HTML; browser-only values belong in useEffect.'
  },

  // Set 5 (41-50)
  {
    topic: 'React',
    question: 'How does `useEffect` cleanup (`return () => clearInterval(id)`) execute?',
    options: [
      'Runs before the effect re-runs with updated dependencies and once more when the component unmounts',
      'Runs only when the user refreshes the browser tab',
      'Runs before the initial render happens',
      'Runs only if an error occurs inside the effect'
    ],
    correctAnswer: 'Runs before the effect re-runs with updated dependencies and once more when the component unmounts',
    explanation: 'Cleanup functions prevent leaked timers, WebSocket listeners, and stale subscriptions.'
  },
  {
    topic: 'React',
    question: 'In React Router, what is the difference between `<Link to="/quiz">` and `<a href="/quiz">`?',
    options: [
      '<Link> performs client-side navigation via History API without a full browser page reload, preserving SPA state',
      '<a href> is faster because it skips JavaScript execution',
      '<Link> always opens routes in a new browser tab',
      'There is no difference in SPA behavior'
    ],
    correctAnswer: '<Link> performs client-side navigation via History API without a full browser page reload, preserving SPA state',
    explanation: '<Link> updates the URL and rendered route view seamlessly inside the single-page application.'
  },
  {
    topic: 'React',
    question: 'What does `children` represent as a prop in React component composition?',
    options: [
      'Whatever JSX elements or content are nested between the component opening and closing tags',
      'An array of all DOM child nodes in document.body',
      'Only string text passed via a title attribute',
      'Private state variables inside the component'
    ],
    correctAnswer: 'Whatever JSX elements or content are nested between the component opening and closing tags',
    explanation: 'The children prop enables flexible wrapper, layout, and modal composition without prop drilling.'
  },
  {
    topic: 'React',
    question: 'Why does React require JSX expressions inside a component return statement to share a single parent element (or Fragment)?',
    options: [
      'JSX compiles into JavaScript function calls (`jsx(type, props)`), and a function can only return a single root value',
      'HTML5 forbids sibling elements inside <div>',
      'React cannot render more than one element per page',
      'CSS Flexbox requires every component to have one root div'
    ],
    correctAnswer: 'JSX compiles into JavaScript function calls (`jsx(type, props)`), and a function can only return a single root value',
    explanation: 'Since JSX transpiles to React element objects, returning multiple siblings requires a parent wrapper or <>...</>.'
  },
  {
    topic: 'React',
    question: 'Which pattern prevents a parent Context Provider from causing unnecessary re-renders when passing an object value `value={{ user, login }}`?',
    options: [
      'Memoize the context value with useMemo(() => ({ user, login }), [user, login]) and stabilize callbacks with useCallback',
      'Remove the Provider and store values in window globals',
      'Pass a new inline array instead of an object',
      'Wrap the Provider inside setTimeout'
    ],
    correctAnswer: 'Memoize the context value with useMemo(() => ({ user, login }), [user, login]) and stabilize callbacks with useCallback',
    explanation: 'An un-memoized inline object creates a new reference on every Provider render, forcing all consumers to re-render.'
  },
  {
    topic: 'React',
    question: 'What does `React.memo(MyComponent, areEqual)` allow via its optional second argument?',
    options: [
      'A custom comparison function returning true to skip re-rendering when props are functionally equivalent',
      'A fallback loading spinner while MyComponent mounts',
      'Automatic deep cloning of incoming state',
      'Asynchronous error handling during render'
    ],
    correctAnswer: 'A custom comparison function returning true to skip re-rendering when props are functionally equivalent',
    explanation: 'By default React.memo performs shallow prop comparison, which can be customized via areEqual(prevProps, nextProps).'
  },
  {
    topic: 'React',
    question: 'In JSX, why do we write `className` and `htmlFor` instead of `class` and `for`?',
    options: [
      'JSX maps directly to JavaScript DOM properties where `class` and `for` are reserved JS keywords',
      'Browsers reject HTML tags containing class attributes',
      'Tailwind CSS only works with className',
      'class and for are deprecated in HTML5'
    ],
    correctAnswer: 'JSX maps directly to JavaScript DOM properties where `class` and `for` are reserved JS keywords',
    explanation: 'JSX mirrors DOM object property naming (element.className, label.htmlFor) and avoids JS reserved words.'
  },
  {
    topic: 'React',
    question: 'What happens if you pass a boolean `false`, `null`, or `undefined` inside JSX `{isOpen && <Modal />}`?',
    options: [
      'React renders nothing for false, null, or undefined (whereas numeric `0` renders literally as "0")',
      'React renders the literal text "false" or "null" on screen',
      'React throws a JSX syntax error',
      'React converts undefined into an empty <span>'
    ],
    correctAnswer: 'React renders nothing for false, null, or undefined (whereas numeric `0` renders literally as "0")',
    explanation: 'Beware of `{items.length && <List />}` when items.length is 0 — React renders "0" unless coerced to boolean.'
  },
  {
    topic: 'React',
    question: 'What is "derived state", and why is computing it directly during render usually better than syncing it in `useEffect`?',
    options: [
      'Values calculable from existing props/state (like fullName or filteredItems) avoid extra re-renders and stale-sync bugs when computed during render',
      'Derived state must always be stored in a separate useState hook',
      'Computing values during render throws an infinite loop error',
      'useEffect runs synchronously before the DOM renders'
    ],
    correctAnswer: 'Values calculable from existing props/state (like fullName or filteredItems) avoid extra re-renders and stale-sync bugs when computed during render',
    explanation: 'Deriving values inline (or via useMemo if expensive) keeps a single source of truth.'
  },
  {
    topic: 'React',
    question: 'Which hook is specifically built for external non-React stores (like browser online status or external state libs) to avoid tearing in concurrent mode?',
    options: ['useSyncExternalStore', 'useExternalState', 'useStoreBridge', 'useReducer'],
    correctAnswer: 'useSyncExternalStore',
    explanation: 'useSyncExternalStore safely subscribes React components to external mutable stores.'
  },

  // Set 6 (51-60)
  {
    topic: 'React',
    question: 'When handling a React `onSubmit` event on a `<form>`, why do we call `e.preventDefault()`?',
    options: [
      'To stop the browser from performing a full-page HTTP form reload so React can submit data via fetch/axios',
      'To clear all input fields immediately',
      'To disable HTML5 required validation',
      'To prevent React from updating state'
    ],
    correctAnswer: 'To stop the browser from performing a full-page HTTP form reload so React can submit data via fetch/axios',
    explanation: 'Default HTML form submission reloads the page; preventDefault() keeps handling inside the SPA.'
  },
  {
    topic: 'React',
    question: 'What is the purpose of `<Suspense fallback={<Spinner />}>` when paired with lazy-loaded components or async data?',
    options: [
      'Displays the fallback UI declaratively while a child component code chunk or suspended resource is still loading',
      'Retries failed API requests automatically 3 times',
      'Catches synchronous JavaScript TypeErrors',
      'Caches component HTML inside localStorage'
    ],
    correctAnswer: 'Displays the fallback UI declaratively while a child component code chunk or suspended resource is still loading',
    explanation: 'Suspense coordinates declarative loading fallbacks for lazy chunks and async boundaries.'
  },
  {
    topic: 'React',
    question: 'What is a "stale closure" bug in React hooks?',
    options: [
      'An effect or timer callback capturing an outdated state/prop value because it omitted dependencies from its dependency array',
      'A CSS animation failing to restart',
      'A component importing an old npm package version',
      'Forgetting to export a component as default'
    ],
    correctAnswer: 'An effect or timer callback capturing an outdated state/prop value because it omitted dependencies from its dependency array',
    explanation: 'Including dependencies accurately (or using functional state updates / refs) prevents stale closure captures.'
  },
  {
    topic: 'React',
    question: 'How does `useReducer` help compared to multiple separate `useState` hooks?',
    options: [
      'Centralizes related state fields and complex transition logic into a predictable pure reducer function',
      'Eliminates the need for props across the whole application',
      'Automatically persists state into MongoDB',
      'Makes components skip Virtual DOM diffing'
    ],
    correctAnswer: 'Centralizes related state fields and complex transition logic into a predictable pure reducer function',
    explanation: 'useReducer keeps multi-field state transitions cohesive and easy to unit test.'
  },
  {
    topic: 'React',
    question: 'Why does React advise passing `dispatch` from `useReducer` instead of inline callbacks down deep component trees?',
    options: [
      'React guarantees the `dispatch` function identity is stable across renders and never changes',
      'dispatch skips React reconciliation completely',
      'Inline callbacks are forbidden in TypeScript',
      'dispatch automatically serializes actions to JSON'
    ],
    correctAnswer: 'React guarantees the `dispatch` function identity is stable across renders and never changes',
    explanation: 'Because dispatch identity is guaranteed stable, child components memoized with React.memo do not re-render unnecessarily.'
  },
  {
    topic: 'React',
    question: 'What does `e.target` vs `e.currentTarget` refer to inside a React SyntheticEvent handler?',
    options: [
      'e.target is the deepest element that triggered the event, while e.currentTarget is the element to which the handler is attached',
      'e.currentTarget is always window',
      'e.target is always the <form> element',
      'Both always reference the exact same DOM node'
    ],
    correctAnswer: 'e.target is the deepest element that triggered the event, while e.currentTarget is the element to which the handler is attached',
    explanation: 'Distinguishing target vs currentTarget is crucial when clicking icons inside a <button>.'
  },
  {
    topic: 'React',
    question: 'What does `React.cloneElement(element, extraProps)` allow component library authors to do?',
    options: [
      'Clone an existing React element and inject additional props or refs onto it',
      'Deeply duplicate an entire browser DOM tree inside document.body',
      'Convert a React element into an HTML string',
      'Serialize component state to localStorage'
    ],
    correctAnswer: 'Clone an existing React element and inject additional props or refs onto it',
    explanation: 'cloneElement produces a new React element merging extra props with the original element.'
  },
  {
    topic: 'React',
    question: 'In React 19, what does passing `ref` directly as a prop to a functional component avoid?',
    options: [
      'Wrapping the functional component in `React.forwardRef()` boilerplate',
      'Using useState inside forms',
      'Using key props in lists',
      'Using JSX fragments'
    ],
    correctAnswer: 'Wrapping the functional component in `React.forwardRef()` boilerplate',
    explanation: 'React 19 supports ref as a standard prop on function components without needing forwardRef.'
  },
  {
    topic: 'React',
    question: 'What is the purpose of `flushSync` from `react-dom`?',
    options: [
      'Forces React to flush any pending state updates and commit DOM changes synchronously right away (use sparingly)',
      'Clears all browser caches on logout',
      'Synchronizes Redux state with WebSockets',
      'Cancels all pending useEffect cleanups'
    ],
    correctAnswer: 'Forces React to flush any pending state updates and commit DOM changes synchronously right away (use sparingly)',
    explanation: 'flushSync opts out of batching when immediate DOM measurement (like scrolling to a newly added node) is required.'
  },
  {
    topic: 'React',
    question: 'Why are React Server Components (RSC) unable to use `useState` or `useEffect` directly?',
    options: [
      'Server Components execute solely on the server without client-side state lifecycle or browser DOM',
      'Server Components only render XML instead of HTML',
      'useState is deprecated in modern React',
      'Server Components cannot import JavaScript modules'
    ],
    correctAnswer: 'Server Components execute solely on the server without client-side state lifecycle or browser DOM',
    explanation: 'Interactive hooks belong in Client Components ("use client"), while Server Components handle data fetching and static/server rendering.'
  },

  // Set 7 (61-70)
  {
    topic: 'React',
    question: 'What is the main benefit of keeping component state as close as possible to where it is used (state colocation)?',
    options: [
      'Minimizes unnecessary re-renders in unrelated sibling/parent trees and keeps components decoupled',
      'Forces the entire application to reload on every state change',
      'Automatically converts local state into global Redux stores',
      'Eliminates the need for keys in lists'
    ],
    correctAnswer: 'Minimizes unnecessary re-renders in unrelated sibling/parent trees and keeps components decoupled',
    explanation: 'Colocating state prevents high-level parent re-renders from cascading across the whole app.'
  },
  {
    topic: 'React',
    question: 'How does passing JSX via a component prop (like `<Layout sidebar={<Sidebar />} />`) prevent unnecessary re-renders when Layout state changes?',
    options: [
      'The `<Sidebar />` element was created by Layout parent, so Layout state updates do not re-execute Sidebar unless the parent re-renders',
      'JSX props disable React state inside Layout',
      'React converts named JSX props into Web Workers',
      'Layout automatically wraps all props in useCallback'
    ],
    correctAnswer: 'The `<Sidebar />` element was created by Layout parent, so Layout state updates do not re-execute Sidebar unless the parent re-renders',
    explanation: 'Slot/children composition preserves the exact React element reference across Layout internal state updates.'
  },
  {
    topic: 'React',
    question: 'In React, what is a "Pure Component" (or pure functional render)?',
    options: [
      'A component that given the same props and state always returns the same JSX without mutating external variables during render',
      'A component that has zero CSS styles',
      'A component with no child elements',
      'A component that makes fetch() calls directly inside its return statement'
    ],
    correctAnswer: 'A component that given the same props and state always returns the same JSX without mutating external variables during render',
    explanation: 'Pure rendering lets React safely skip, pause, or replay renders in concurrent features.'
  },
  {
    topic: 'React',
    question: 'What happens when a parent component passes `style={{ color: "red" }}` inline in JSX on every render?',
    options: [
      'A new object reference is created every render, which can break shallow React.memo equality on child components receiving it',
      'React throws a syntax error for double curly braces',
      'Inline styles cannot change dynamically in React',
      'The browser blocks CSS styles from applying'
    ],
    correctAnswer: 'A new object reference is created every render, which can break shallow React.memo equality on child components receiving it',
    explanation: 'Move static style objects outside the component or memoize dynamic ones if passing to memoized children.'
  },
  {
    topic: 'React',
    question: 'Which React Router hook returns a function to navigate programmatically (e.g. redirecting after login)?',
    options: ['useNavigate()', 'useRedirect()', 'useLocation()', 'useParams()'],
    correctAnswer: 'useNavigate()',
    explanation: 'const navigate = useNavigate(); navigate("/dashboard") performs programmatic client-side routing.'
  },
  {
    topic: 'React',
    question: 'Which React Router hook reads dynamic URL segments such as `/users/:userId`?',
    options: ['useParams()', 'useSearch()', 'useRoutePath()', 'useHistory()'],
    correctAnswer: 'useParams()',
    explanation: 'useParams() returns an object of key/value route parameters matched by the current route.'
  },
  {
    topic: 'React',
    question: 'What does `useSearchParams()` in React Router manage?',
    options: [
      'Reads and updates URL query string parameters (e.g. `?page=2&sort=asc`) in the browser URL',
      'Searches all React components in memory',
      'Queries backend SQL databases directly',
      'Reads HTML <meta> tags from document.head'
    ],
    correctAnswer: 'Reads and updates URL query string parameters (e.g. `?page=2&sort=asc`) in the browser URL',
    explanation: 'useSearchParams keeps filter/pagination state shareable via the URL query string.'
  },
  {
    topic: 'React',
    question: 'Why should you avoid calling `setState` unconditionally inside the main body of a functional component during render?',
    options: [
      'It triggers another render immediately on every pass, causing an infinite re-render loop ("Too many re-renders")',
      'React ignores setState calls outside useEffect completely',
      'It clears localStorage on every render',
      'It compiles into an asynchronous Promise'
    ],
    correctAnswer: 'It triggers another render immediately on every pass, causing an infinite re-render loop ("Too many re-renders")',
    explanation: 'State setters belong in event handlers, effects, or strictly guarded conditions (rarely needed).'
  },
  {
    topic: 'React',
    question: 'What is the difference between `useEffect` and event handlers when triggering side effects like submitting a form?',
    options: [
      'Side effects caused by a specific user action belong in event handlers, while useEffect is for synchronizing with external systems after render',
      'All API calls in React must live inside useEffect, never in onClick/onSubmit',
      'Event handlers cannot call async functions in React',
      'useEffect runs before the user clicks the button'
    ],
    correctAnswer: 'Side effects caused by a specific user action belong in event handlers, while useEffect is for synchronizing with external systems after render',
    explanation: 'Triggering actions directly in event handlers avoids unnecessary effect indirection and race conditions.'
  },
  {
    topic: 'React',
    question: 'What does `useDebugValue(label)` do inside a custom React hook?',
    options: [
      'Displays a custom formatted label for that hook inside React DevTools',
      'Logs every render to production analytics servers',
      'Pauses JavaScript execution like a debugger breakpoint',
      'Validates prop types at runtime'
    ],
    correctAnswer: 'Displays a custom formatted label for that hook inside React DevTools',
    explanation: 'useDebugValue improves inspectability of shared custom hooks in React Developer Tools.'
  },

  // Set 8 (71-80)
  {
    topic: 'React',
    question: 'How does "optimistic UI" updating work in React forms or likes/comments?',
    options: [
      'Updates the UI immediately assuming server success, and rolls back cleanly if the API request fails',
      'Waits 5 seconds before sending the API request',
      'Stores all server mutations permanently in cookies without calling an API',
      'Skips error handling on failed HTTP calls'
    ],
    correctAnswer: 'Updates the UI immediately assuming server success, and rolls back cleanly if the API request fails',
    explanation: 'Optimistic updates (and React 19 useOptimistic) make interactions feel instantaneous while preserving consistency.'
  },
  {
    topic: 'React',
    question: 'What happens if you render an array of elements in React without providing a `key` prop?',
    options: [
      'React logs a console warning and falls back to array index matching, which can cause state bugs on insertions or reorders',
      'React throws a fatal compile-time error and refuses to bundle',
      'Only the first item in the array renders',
      'React automatically generates random UUIDs on every render'
    ],
    correctAnswer: 'React logs a console warning and falls back to array index matching, which can cause state bugs on insertions or reorders',
    explanation: 'Explicit stable keys let React track identity accurately across list mutations.'
  },
  {
    topic: 'React',
    question: 'What is a "Higher-Order Component" (HOC) in React?',
    options: [
      'A function that takes a component as an argument and returns an enhanced new component',
      'Any component positioned at the top of the HTML viewport',
      'A component rendered inside ReactDOM.createPortal',
      'A component with more than 3 nested hooks'
    ],
    correctAnswer: 'A function that takes a component as an argument and returns an enhanced new component',
    explanation: 'HOCs (like withAuth(Dashboard)) wrap components to inject shared behavior, though hooks often replace them.'
  },
  {
    topic: 'React',
    question: 'Why does React wrap native browser events in `SyntheticEvent`?',
    options: [
      'Provides consistent cross-browser event properties and integrates with React event delegation on the root container',
      'Prevents browser clicks from triggering CSS :hover',
      'Converts all click events into keyboard events',
      'Serializes DOM events into JSON over WebSockets'
    ],
    correctAnswer: 'Provides consistent cross-browser event properties and integrates with React event delegation on the root container',
    explanation: 'React attaches delegated listeners at the root and normalizes event behavior across browsers.'
  },
  {
    topic: 'React',
    question: 'When rendering a controlled `<input type="checkbox">`, which prop binds the boolean state instead of `value`?',
    options: ['checked', 'selected', 'active', 'defaultValue'],
    correctAnswer: 'checked',
    explanation: 'Checkboxes and radio inputs use checked={isChecked} and read e.target.checked in onChange.'
  },
  {
    topic: 'React',
    question: 'What warning occurs in React if you switch an `<input>` from `value={undefined}` to `value="abc"` mid-lifecycle?',
    options: [
      'Changing an uncontrolled input to be controlled (always initialize controlled state to "" instead of undefined)',
      'Maximum update depth exceeded',
      'Cannot update a component while rendering another component',
      'Invalid DOM property value'
    ],
    correctAnswer: 'Changing an uncontrolled input to be controlled (always initialize controlled state to "" instead of undefined)',
    explanation: 'Passing value={val || ""} ensures the input remains controlled from its very first render.'
  },
  {
    topic: 'React',
    question: 'Which React lifecycle concept does `return () => { ... }` inside `useEffect(..., [])` correspond to?',
    options: [
      'Component unmount cleanup (similar to componentWillUnmount in class components)',
      'Before initial render (constructor)',
      'Error catching (componentDidCatch)',
      'Static prop validation'
    ],
    correctAnswer: 'Component unmount cleanup (similar to componentWillUnmount in class components)',
    explanation: 'An empty-dependency useEffect cleanup executes when the component unmounts.'
  },
  {
    topic: 'React',
    question: 'How does "list virtualization" (windowing, e.g. react-window) keep a 50,000-row table fast in React?',
    options: [
      'Only mounts and renders the small subset of rows currently visible inside the scroll viewport',
      'Converts all 50,000 rows into a single PNG image',
      'Disables React state across the entire page',
      'Moves DOM rendering into localStorage'
    ],
    correctAnswer: 'Only mounts and renders the small subset of rows currently visible inside the scroll viewport',
    explanation: 'Virtualization bounds DOM node count and reconciliation work regardless of total dataset size.'
  },
  {
    topic: 'React',
    question: 'What does `ReactDOM.createRoot(container).render(<App />)` enable that legacy `ReactDOM.render()` did not?',
    options: [
      'Concurrent React 18+ features including automatic batching across promises/timeouts, transitions, and streaming Suspense',
      'Using JSX without Babel or Vite',
      'Direct SQLite database queries from JSX',
      'Disabling CSS cascade rules'
    ],
    correctAnswer: 'Concurrent React 18+ features including automatic batching across promises/timeouts, transitions, and streaming Suspense',
    explanation: 'createRoot opts the application into the React 18+ concurrent rendering engine.'
  },
  {
    topic: 'React',
    question: 'What is the "compound component" pattern in React UI libraries (e.g. `<Tabs><Tabs.List /><Tabs.Panel /></Tabs>`)?',
    options: [
      'Related subcomponents share implicit state via Context so callers compose flexible layouts without massive config props',
      'Packing CSS, HTML, and SQL into one file',
      'Rendering multiple React roots inside one DOM element',
      'Generating components dynamically with eval()'
    ],
    correctAnswer: 'Related subcomponents share implicit state via Context so callers compose flexible layouts without massive config props',
    explanation: 'Compound components keep APIs expressive and declarative while coordinating internal state seamlessly.'
  },

  // Set 9 (81-90)
  {
    topic: 'React',
    question: 'Why does React advise against spreading arbitrary props `<div {...props} />` blindly onto native DOM elements?',
    options: [
      'Custom non-HTML props leak onto the DOM node, triggering React invalid DOM attribute warnings and cluttering markup',
      'Spread syntax throws a Babel compile error on JSX tags',
      'It removes all className styles automatically',
      'It disables event bubbling on child elements'
    ],
    correctAnswer: 'Custom non-HTML props leak onto the DOM node, triggering React invalid DOM attribute warnings and cluttering markup',
    explanation: 'Destructure component-specific props first, then spread only valid remaining HTML attributes (`...rest`).'
  },
  {
    topic: 'React',
    question: 'What does `useActionState` (introduced in React 19) streamline?',
    options: [
      'Managing pending status, returned state, and form action submission errors cleanly around form actions',
      'Running Redux middleware inside Web Workers',
      'Animating SVG path transitions',
      'Reading localStorage keys synchronously'
    ],
    correctAnswer: 'Managing pending status, returned state, and form action submission errors cleanly around form actions',
    explanation: 'useActionState returns [state, formAction, isPending] to simplify async form workflows.'
  },
  {
    topic: 'React',
    question: 'In React testing (e.g., React Testing Library), why is querying by accessible role (`getByRole("button", { name: /submit/i })`) preferred over CSS class selectors?',
    options: [
      'Tests verify both user-facing behavior and accessibility semantics rather than brittle implementation details',
      'CSS classes do not work in Jest/Vitest',
      'getByRole automatically submits forms',
      'Querying by class name skips React state updates'
    ],
    correctAnswer: 'Tests verify both user-facing behavior and accessibility semantics rather than brittle implementation details',
    explanation: 'Role queries ensure components remain accessible and decouple tests from CSS refactors.'
  },
  {
    topic: 'React',
    question: 'What happens if you pass a callback function to a DOM element `ref` prop (`<div ref={(node) => { ... }} />`)?',
    options: [
      'React invokes the ref callback with the DOM element on mount and with `null` (or runs its returned cleanup in React 19) on unmount',
      'React treats callback refs as onClick handlers',
      'Callback refs only run when state updates fail',
      'React throws a TypeError because ref must always be created with useRef'
    ],
    correctAnswer: 'React invokes the ref callback with the DOM element on mount and with `null` (or runs its returned cleanup in React 19) on unmount',
    explanation: 'Callback refs provide full lifecycle control when measuring nodes or attaching observers dynamically.'
  },
  {
    topic: 'React',
    question: 'When should you prefer `useMemo` instead of simply calling a helper function during render?',
    options: [
      'Only when the calculation is measurably expensive or when referential equality of the returned object/array is needed for memoized children or effect dependencies',
      'For every single string concatenation or arithmetic addition',
      'Whenever you need to run a fetch() side effect',
      'To replace useState for storing user input'
    ],
    correctAnswer: 'Only when the calculation is measurably expensive or when referential equality of the returned object/array is needed for memoized children or effect dependencies',
    explanation: 'Overusing useMemo on trivial work adds memory and comparison overhead without benefit.'
  },
  {
    topic: 'React',
    question: 'What is the purpose of `<Outlet />` in React Router nested routes?',
    options: [
      'Renders the matched child route component inside a shared parent layout route',
      'Redirects unauthenticated users to /login automatically',
      'Exports route definitions to JSON',
      'Clears browser history on logout'
    ],
    correctAnswer: 'Renders the matched child route component inside a shared parent layout route',
    explanation: '<Outlet /> acts as the placeholder where nested route elements mount inside parent shells.'
  },
  {
    topic: 'React',
    question: 'How does "code splitting" with `React.lazy(() => import("./AdminPanel"))` help initial load time for regular student users?',
    options: [
      'AdminPanel JavaScript bundle is downloaded only when an admin actually visits that route, keeping the initial bundle smaller',
      'It converts AdminPanel into static HTML comments',
      'It deletes AdminPanel from the production build',
      'It runs AdminPanel inside the backend Express server'
    ],
    correctAnswer: 'AdminPanel JavaScript bundle is downloaded only when an admin actually visits that route, keeping the initial bundle smaller',
    explanation: 'Route-level lazy splitting avoids shipping heavy unused code to users who never visit those routes.'
  },
  {
    topic: 'React',
    question: 'What does `dangerouslySetInnerHTML={{ __html: htmlString }}` signal in React?',
    options: [
      'Injects raw HTML directly into the DOM bypassing React XSS escaping, so unsanitized user input risks XSS attacks',
      'Automatically sanitizes untrusted scripts using DOMPurify',
      'Renders Markdown natively without plugins',
      'Encrypts the HTML string before inserting it'
    ],
    correctAnswer: 'Injects raw HTML directly into the DOM bypassing React XSS escaping, so unsanitized user input risks XSS attacks',
    explanation: 'Only pass trusted or properly sanitized HTML (e.g. via DOMPurify) to dangerouslySetInnerHTML.'
  },
  {
    topic: 'React',
    question: 'Why does React JSX automatically escape plain string interpolations like `<p>{userInput}</p>`?',
    options: [
      'To prevent Cross-Site Scripting (XSS) by rendering strings as text nodes rather than executable HTML tags',
      'To trim leading and trailing whitespace',
      'To translate text into the browser language',
      'To compress strings in memory'
    ],
    correctAnswer: 'To prevent Cross-Site Scripting (XSS) by rendering strings as text nodes rather than executable HTML tags',
    explanation: 'Default JSX text escaping protects against accidental HTML/script injection.'
  },
  {
    topic: 'React',
    question: 'What is the React "render props" pattern?',
    options: [
      'Passing a function prop (such as `renderItem={(item) => ...}`) that returns JSX so callers control how data is rendered',
      'Writing inline CSS properties inside props',
      'Passing an HTML template string to innerHTML',
      'Returning an array of numbers from useState'
    ],
    correctAnswer: 'Passing a function prop (such as `renderItem={(item) => ...}`) that returns JSX so callers control how data is rendered',
    explanation: 'Render props invert rendering control cleanly, especially for customizable lists, tables, and tooltips.'
  },

  // Set 10 (91-100)
  {
    topic: 'React',
    question: 'What happens if two sibling state updates happen inside an asynchronous `setTimeout` in React 18?',
    options: [
      'Automatic batching groups both updates into a single re-render',
      'React triggers two separate full re-renders just like React 17',
      'The second update is discarded completely',
      'React throws a batching error unless wrapped in flushSync'
    ],
    correctAnswer: 'Automatic batching groups both updates into a single re-render',
    explanation: 'React 18 batches state updates across events, timeouts, promises, and native listeners automatically.'
  },
  {
    topic: 'React',
    question: 'How does `useEffectEvent` (or stable ref pattern) help when an effect needs the latest callback or prop without re-running the effect?',
    options: [
      'Reads the latest props/state inside an event-like function without adding it as a reactive dependency that restarts the subscription',
      'Replaces all onClick handlers in JSX',
      'Executes effects inside Web Workers',
      'Forces useEffect to run on every keystroke'
    ],
    correctAnswer: 'Reads the latest props/state inside an event-like function without adding it as a reactive dependency that restarts the subscription',
    explanation: 'Separating non-reactive event logic from reactive effect setup avoids tearing down and reconnecting subscriptions needlessly.'
  },
  {
    topic: 'React',
    question: 'What happens when a parent component renders `<Child />` where `Child` returns `null`?',
    options: [
      'Child mounts and runs its hooks normally, while outputting no visible DOM nodes',
      'React throws an error because components cannot return null',
      'React unmounts the parent component',
      'React renders the word "null" inside a <span>'
    ],
    correctAnswer: 'Child mounts and runs its hooks normally, while outputting no visible DOM nodes',
    explanation: 'Returning null is valid in React to render nothing visually while keeping the component mounted.'
  },
  {
    topic: 'React',
    question: 'What is "React Fiber"?',
    options: [
      'React internal reconciliation architecture representing work units as incremental, interruptible fibers',
      'A high-speed WebSocket server library',
      'A CSS-in-JS compiler plugin',
      'A database ORM built by Meta'
    ],
    correctAnswer: 'React internal reconciliation architecture representing work units as incremental, interruptible fibers',
    explanation: 'Fiber enables React to pause, prioritize, and resume rendering work without blocking the main thread.'
  },
  {
    topic: 'React',
    question: 'In React forms, what is the difference between `defaultValue` and `value` on an `<input>`?',
    options: [
      'defaultValue sets the initial value for an uncontrolled input, while value binds a controlled input to React state',
      'defaultValue updates React state automatically on typing',
      'value can only be set once on initial mount',
      'Both props throw an error if used with type="text"'
    ],
    correctAnswer: 'defaultValue sets the initial value for an uncontrolled input, while value binds a controlled input to React state',
    explanation: 'Use defaultValue for uncontrolled inputs and value + onChange for controlled inputs.'
  },
  {
    topic: 'React',
    question: 'When building an accessible modal dialog in React, why is focus management (moving focus into the modal and restoring it on close) important?',
    options: [
      'Keyboard and screen-reader users need focus moved into the active modal and returned to the trigger button afterward',
      'Browsers refuse to render fixed-position divs without focus()',
      'Focus management reduces bundle size in Vite',
      'CSS z-index only applies to focused elements'
    ],
    correctAnswer: 'Keyboard and screen-reader users need focus moved into the active modal and returned to the trigger button afterward',
    explanation: 'Proper focus trapping/restoration (or native <dialog>.showModal()) keeps modal workflows accessible.'
  },
  {
    topic: 'React',
    question: 'What is the risk of storing sensitive JWT access tokens directly inside plain React `useState` vs `localStorage` vs `HttpOnly` cookies?',
    options: [
      'localStorage is accessible to any XSS script on the page, whereas HttpOnly cookies cannot be read by client JavaScript',
      'HttpOnly cookies are readable by document.cookie in React',
      'useState persists tokens automatically across browser restarts',
      'localStorage encrypts tokens with AES automatically'
    ],
    correctAnswer: 'localStorage is accessible to any XSS script on the page, whereas HttpOnly cookies cannot be read by client JavaScript',
    explanation: 'HttpOnly cookies protect session tokens from XSS JavaScript theft (paired with CSRF protections).'
  },
  {
    topic: 'React',
    question: 'Why does calling `fetch()` inside `useEffect` in React 18 StrictMode fire twice during local development?',
    options: [
      'StrictMode intentionally mounts, cleans up, and remounts components in dev to expose missing AbortController cleanups',
      'React 18 sends duplicate requests in production builds too',
      'Axios intercepts and retries every GET request twice',
      'Vite proxies every request twice by default'
    ],
    correctAnswer: 'StrictMode intentionally mounts, cleans up, and remounts components in dev to expose missing AbortController cleanups',
    explanation: 'Properly aborting/ignoring in-flight fetches in useEffect cleanup makes components resilient to remounts.'
  },
  {
    topic: 'React',
    question: 'What does `React.Children.toArray(children)` provide over accessing `children` directly?',
    options: [
      'Normalizes single, null, nested, or fragment children into a flat array with stable React keys',
      'Converts all child components into plain JSON objects',
      'Executes all child useEffect hooks synchronously',
      'Sorts children alphabetically by tag name'
    ],
    correctAnswer: 'Normalizes single, null, nested, or fragment children into a flat array with stable React keys',
    explanation: 'children may be undefined, a single element, or an array; Children.toArray normalizes it safely.'
  },
  {
    topic: 'React',
    question: 'How does React decide whether an `<input>` inside a conditional render keeps its typed text when switching tabs?',
    options: [
      'If the same component type stays at the same position in the tree without changing its `key`, React preserves its state; changing `key` or unmounting resets it',
      'React always clears all <input> values on every parent re-render',
      'React saves every input value in sessionStorage automatically',
      'Inputs keep state only if wrapped in React.memo()'
    ],
    correctAnswer: 'If the same component type stays at the same position in the tree without changing its `key`, React preserves its state; changing `key` or unmounting resets it',
    explanation: 'React preserves state by tree position and key; pass a distinct key when switching between distinct entities.'
  }
];
