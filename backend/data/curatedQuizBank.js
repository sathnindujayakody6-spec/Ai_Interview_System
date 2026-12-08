const BASE_CURATED_QUIZ_BANK = [
  // ==================== HTML (20 distinct questions) ====================
  {
    topic: 'HTML',
    question: 'Which HTML5 element is used to define semantic navigation links?',
    options: ['<nav>', '<navigation>', '<links>', '<menu>'],
    correctAnswer: '<nav>',
    explanation: '<nav> is the standard HTML5 element designed to contain blocks of navigation links.'
  },
  {
    topic: 'HTML',
    question: 'What does HTML stand for?',
    options: ['Hyper Text Markup Language', 'High Text Markup Language', 'Hyper Tabular Markup Language', 'Hypertech Markup Language'],
    correctAnswer: 'Hyper Text Markup Language',
    explanation: 'HTML stands for Hyper Text Markup Language, the standard coding language for web documents.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element is specifically designed to group related controls and labels within a form?',
    options: ['<section>', '<fieldset>', '<group>', '<div>'],
    correctAnswer: '<fieldset>',
    explanation: '<fieldset> groups related controls within a web form, typically paired with a <legend>.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute provides alternative text for an image when it fails to load or is read by screen readers?',
    options: ['title', 'alt', 'src', 'aria-describedby'],
    correctAnswer: 'alt',
    explanation: 'The alt attribute supplies accessible text alternatives for assistive technologies and broken image fallbacks.'
  },
  {
    topic: 'HTML',
    question: 'Which script loading attribute downloads an external script in parallel and executes it in document order after HTML parsing completes?',
    options: ['async', 'defer', 'module-sync', 'lazy'],
    correctAnswer: 'defer',
    explanation: 'defer downloads scripts asynchronously during parsing and executes them in order right before DOMContentLoaded.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute makes an HTML form input mandatory before the browser allows form submission?',
    options: ['validate', 'required', 'mandatory', 'pattern'],
    correctAnswer: 'required',
    explanation: 'The boolean required attribute enforces client-side constraint validation that the field is non-empty.'
  },
  {
    topic: 'HTML',
    question: 'When preloading a font file with <link rel="preload" as="font">, which additional attribute is required to avoid duplicate fetches or CORS errors?',
    options: ['integrity', 'crossorigin', 'prefetch', 'media'],
    correctAnswer: 'crossorigin',
    explanation: 'Fonts are always fetched in anonymous CORS mode, so crossorigin is required even for same-origin font preloads.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element represents self-contained content such as a blog post or news story that could be syndicated independently?',
    options: ['<article>', '<aside>', '<figure>', '<summary>'],
    correctAnswer: '<article>',
    explanation: '<article> represents an independent, self-contained composition suitable for standalone distribution.'
  },
  {
    topic: 'HTML',
    question: 'In an accessible HTML data table, which attribute on a <th> element clarifies whether the header applies to a row or a column?',
    options: ['headers', 'scope', 'axis', 'role'],
    correctAnswer: 'scope',
    explanation: 'The scope attribute (such as scope="col" or scope="row") explicitly associates header cells with their data cells.'
  },
  {
    topic: 'HTML',
    question: 'Which meta tag configuration ensures a responsive layout scales properly to a mobile device viewport width?',
    options: [
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      '<meta name="responsive" content="true">',
      '<meta name="screen" content="mobile-first">',
      '<meta http-equiv="viewport" content="scale=1">'
    ],
    correctAnswer: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    explanation: 'Setting width=device-width and initial-scale=1.0 aligns CSS pixels with the device viewport width.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element embeds native audio playback controls in a web document?',
    options: ['<sound>', '<audio>', '<media>', '<track>'],
    correctAnswer: '<audio>',
    explanation: '<audio> is the standard HTML5 multimedia element for embedding audio streams.'
  },
  {
    topic: 'HTML',
    question: 'What does the <!DOCTYPE html> declaration at the top of an HTML5 document instruct the browser to do?',
    options: [
      'Import default CSS reset rules',
      'Render the document in standards mode rather than quirks mode',
      'Set the server HTTP Content-Type header',
      'Enable JavaScript strict mode globally'
    ],
    correctAnswer: 'Render the document in standards mode rather than quirks mode',
    explanation: '<!DOCTYPE html> tells browsers to follow modern HTML and CSS standards instead of legacy quirks mode.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on a <button> inside a <form> prevents clicking the button from submitting the form?',
    options: ['type="button"', 'type="reset"', 'formnovalidate', 'role="link"'],
    correctAnswer: 'type="button"',
    explanation: 'Buttons inside forms default to type="submit"; setting type="button" makes them purely interactive.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element provides a visible caption or title specifically for a <figure> element?',
    options: ['<figcaption>', '<legend>', '<caption>', '<summary>'],
    correctAnswer: '<figcaption>',
    explanation: '<figcaption> semantically describes or captions the media or diagram inside a <figure>.'
  },
  {
    topic: 'HTML',
    question: 'When using target="_blank" on an external <a> hyperlink, why is rel="noopener noreferrer" recommended?',
    options: [
      'To improve CSS hover transition speed',
      'To prevent the opened tab from accessing window.opener and leaking referrer details',
      'To force the link to open in the current tab',
      'To enable automatic HTTPS certificate pinning'
    ],
    correctAnswer: 'To prevent the opened tab from accessing window.opener and leaking referrer details',
    explanation: 'noopener blocks reverse tabnabbing via window.opener and noreferrer omits the Referer header.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute links a <label> element explicitly to a specific form <input> by matching its id?',
    options: ['for', 'name', 'aria-labelledby', 'target'],
    correctAnswer: 'for',
    explanation: 'Setting for="<input-id>" improves both accessibility and click-to-focus usability.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 input type provides built-in browser format validation for email addresses and optimized mobile keyboards?',
    options: ['type="email"', 'type="text"', 'type="mailto"', 'type="address"'],
    correctAnswer: 'type="email"',
    explanation: 'type="email" validates email syntax natively and prompts mobile browsers to show the @ keyboard.'
  },
  {
    topic: 'HTML',
    question: 'What is the purpose of the <template> element in HTML5?',
    options: [
      'To hold client-side HTML fragments that are parsed but not rendered until cloned via JavaScript',
      'To define server-side Handlebars variables',
      'To preload external CSS stylesheets',
      'To create an isolated cross-origin iframe'
    ],
    correctAnswer: 'To hold client-side HTML fragments that are parsed but not rendered until cloned via JavaScript',
    explanation: 'Content inside <template> remains inert until activated and appended to the DOM with JavaScript.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute enables responsive image resolution switching based on viewport width or pixel density inside <img>?',
    options: ['srcset', 'data-src', 'media-src', 'altset'],
    correctAnswer: 'srcset',
    explanation: 'srcset (often paired with sizes) lets browsers choose the optimal image file for the device screen.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 interactive element creates a native disclosure widget that users can expand or collapse without JavaScript?',
    options: ['<details>', '<dialog>', '<aside>', '<section>'],
    correctAnswer: '<details>',
    explanation: '<details> combined with <summary> creates an accessible native accordion/disclosure widget.'
  },

  // ==================== CSS (20 distinct questions) ====================
  {
    topic: 'CSS',
    question: 'Which CSS property controls the layout alignment along the cross axis in a flex container?',
    options: ['align-items', 'justify-content', 'align-content', 'flex-direction'],
    correctAnswer: 'align-items',
    explanation: 'align-items aligns items along the cross axis in flexbox (vertical if direction is row). justify-content aligns along the main axis.'
  },
  {
    topic: 'CSS',
    question: 'What does CSS stand for?',
    options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
    correctAnswer: 'Cascading Style Sheets',
    explanation: 'CSS stands for Cascading Style Sheets, used to specify the layout, styles, and presentation of HTML pages.'
  },
  {
    topic: 'CSS',
    question: 'What does setting box-sizing: border-box do to an element?',
    options: [
      'Includes padding and border inside the declared width and height',
      'Excludes margin, padding, and border from width calculations',
      'Forces the element to display as a block container',
      'Adds a default 1px solid border around the box'
    ],
    correctAnswer: 'Includes padding and border inside the declared width and height',
    explanation: 'With border-box, declared width and height encompass content, padding, and border.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS Grid declaration creates responsive columns that automatically fit as many 280px+ tracks as available?',
    options: [
      'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))',
      'grid-template-columns: repeat(4, 280px)',
      'grid-auto-flow: dense 280px',
      'grid-template-rows: minmax(280px, auto)'
    ],
    correctAnswer: 'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))',
    explanation: 'repeat(auto-fit, minmax(280px, 1fr)) adapts column counts dynamically without manual media queries.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property is best suited for smooth 60fps slide animations without triggering layout reflows?',
    options: ['transform: translateX()', 'margin-left', 'left', 'width'],
    correctAnswer: 'transform: translateX()',
    explanation: 'transform and opacity are handled by the compositor layer and avoid costly layout and paint recalculations.'
  },
  {
    topic: 'CSS',
    question: 'Which selector among the following has the highest CSS specificity?',
    options: ['#header .nav-link', 'div#header a.nav-link', '.header .nav-list li a:hover', 'header > nav > ul > li > a'],
    correctAnswer: 'div#header a.nav-link',
    explanation: 'div#header a.nav-link has specificity (1, 1, 2), beating #header .nav-link (1, 1, 0) and class/element selectors.'
  },
  {
    topic: 'CSS',
    question: 'When an element has position: absolute, what is its position calculated relative to?',
    options: [
      'Its nearest ancestor with a position other than static',
      'Its own original position in normal document flow',
      'Always the immediate parent element regardless of positioning',
      'The root <html> element only'
    ],
    correctAnswer: 'Its nearest ancestor with a position other than static',
    explanation: 'Absolutely positioned elements anchor to the nearest positioned ancestor (relative, absolute, fixed, or sticky), or the initial containing block.'
  },
  {
    topic: 'CSS',
    question: 'If a child element inside a flex container has flex-shrink: 0 and the container is narrower than the items combined width, what happens?',
    options: [
      'That item keeps its base size while other flexible items shrink or overflow occurs',
      'That item shrinks faster than its siblings',
      'The browser automatically sets display: none on the item',
      'The container height collapses to zero'
    ],
    correctAnswer: 'That item keeps its base size while other flexible items shrink or overflow occurs',
    explanation: 'flex-shrink: 0 prevents the item from shrinking below its flex basis.'
  },
  {
    topic: 'CSS',
    question: 'Why might z-index: 999 have no visual effect on an element?',
    options: [
      'The element has position: static (the default) and is not a flex/grid item',
      'z-index only accepts values between 1 and 100',
      'z-index only works on inline-block elements',
      'The element lacks an explicit width'
    ],
    correctAnswer: 'The element has position: static (the default) and is not a flex/grid item',
    explanation: 'z-index does not apply to statically positioned elements outside flex or grid contexts.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS unit scales relative to the root <html> element font size rather than the immediate parent?',
    options: ['rem', 'em', 'ch', 'vh'],
    correctAnswer: 'rem',
    explanation: 'rem stands for root em and always references the font size of the root <html> element.'
  },
  {
    topic: 'CSS',
    question: 'When applying margin-top: 10% to a block child element, what is the percentage calculated against?',
    options: [
      'The width of the containing block',
      'The height of the containing block',
      'The height of the child element',
      'The root font size'
    ],
    correctAnswer: 'The width of the containing block',
    explanation: 'Per CSS box model rules, percentage margins and paddings on all four sides resolve against the containing block width.'
  },
  {
    topic: 'CSS',
    question: 'What does overflow: hidden establish in addition to clipping overflowing content?',
    options: [
      'A new Block Formatting Context (BFC)',
      'A fixed viewport coordinate system',
      'Hardware GPU rasterization on every child',
      'Automatic CSS grid subgrids'
    ],
    correctAnswer: 'A new Block Formatting Context (BFC)',
    explanation: 'Non-visible overflow values create a new Block Formatting Context, containing floats and preventing margin collapse.'
  },
  {
    topic: 'CSS',
    question: 'How do you define and reference a CSS Custom Property (CSS Variable) with a fallback color?',
    options: [
      'color: var(--brand-color, #6366f1);',
      'color: $brand-color || #6366f1;',
      'color: env(--brand-color, #6366f1);',
      'color: @brand-color(#6366f1);'
    ],
    correctAnswer: 'color: var(--brand-color, #6366f1);',
    explanation: 'CSS variables start with -- and are read via var(--name, fallback).'
  },
  {
    topic: 'CSS',
    question: 'Which pseudo-class matches an element only when a user navigates to it via keyboard focus (and not typical mouse clicks)?',
    options: [':focus-visible', ':focus-within', ':hover', ':active'],
    correctAnswer: ':focus-visible',
    explanation: ':focus-visible shows focus indicators primarily for keyboard accessibility without cluttering mouse interactions.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property ensures a responsive <img> fills its container without distorting its aspect ratio?',
    options: ['object-fit: cover;', 'background-size: contain;', 'aspect-ratio: stretch;', 'image-rendering: smooth;'],
    correctAnswer: 'object-fit: cover;',
    explanation: 'object-fit: cover scales replaced elements like <img> to fill the box while preserving aspect ratio.'
  },
  {
    topic: 'CSS',
    question: 'How does position: sticky behave inside a scrollable container?',
    options: [
      'It acts as position: relative until its scroll offset threshold is reached, then sticks like fixed inside its parent',
      'It stays permanently pinned to the browser viewport ignoring parent bounds',
      'It removes the element from normal flow immediately on page load',
      'It disables scrolling on all sibling elements'
    ],
    correctAnswer: 'It acts as position: relative until its scroll offset threshold is reached, then sticks like fixed inside its parent',
    explanation: 'Sticky positioning toggles between relative and fixed behavior bounded by its nearest scrolling ancestor/parent.'
  },
  {
    topic: 'CSS',
    question: 'Which @media feature detects whether a user prefers reduced motion in their OS accessibility settings?',
    options: [
      '@media (prefers-reduced-motion: reduce)',
      '@media (motion-mode: off)',
      '@media (accessibility-animation: none)',
      '@media (reduced-animations: true)'
    ],
    correctAnswer: '@media (prefers-reduced-motion: reduce)',
    explanation: 'prefers-reduced-motion lets developers disable or tone down animations for motion-sensitive users.'
  },
  {
    topic: 'CSS',
    question: 'Which pseudo-element creates decorative content before an element content without adding extra HTML nodes?',
    options: ['::before', ':first-child', ':nth-of-type(1)', '::marker'],
    correctAnswer: '::before',
    explanation: '::before inserts a generated child box as the first child of the selected element when paired with content.'
  },
  {
    topic: 'CSS',
    question: 'In CSS Flexbox, what does flex-wrap: wrap enable?',
    options: [
      'Flex items wrap onto multiple lines when they exceed the container main-axis size',
      'Text inside buttons breaks mid-word automatically',
      'Flex items reverse their visual order on mobile screens',
      'All child margins collapse into a single gap'
    ],
    correctAnswer: 'Flex items wrap onto multiple lines when they exceed the container main-axis size',
    explanation: 'By default flex containers use nowrap; flex-wrap: wrap allows multi-line flex layouts.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS function clamps a fluid typography size between a minimum, preferred viewport value, and maximum?',
    options: ['clamp(1rem, 2.5vw, 2rem)', 'minmax(1rem, 2rem)', 'calc(1rem + 2.5vw)', 'range(1rem, 2rem)'],
    correctAnswer: 'clamp(1rem, 2.5vw, 2rem)',
    explanation: 'clamp(min, preferred, max) bounds fluid responsive values cleanly without breakpoints.'
  },

  // ==================== JavaScript (20 distinct questions) ====================
  {
    topic: 'JavaScript',
    question: 'What is the output of typeof null in JavaScript?',
    options: ['object', 'null', 'undefined', 'string'],
    correctAnswer: 'object',
    explanation: 'In JavaScript, typeof null evaluates to "object". This is a long-standing legacy bug in JavaScript.'
  },
  {
    topic: 'JavaScript',
    question: 'Which keyword is used to declare block-scoped variables in modern JavaScript?',
    options: ['let', 'var', 'const', 'Both let and const'],
    correctAnswer: 'Both let and const',
    explanation: 'Both let and const declare variables with block scope (confined to the enclosing curly braces {}). var is function scoped.'
  },
  {
    topic: 'JavaScript',
    question: 'Which native JavaScript API creates a deep clone of nested objects including Dates, Maps, and Sets?',
    options: ['structuredClone()', 'Object.assign()', 'JSON.parse(JSON.stringify())', 'Array.from()'],
    correctAnswer: 'structuredClone()',
    explanation: 'structuredClone() performs a true deep copy using the structured clone algorithm and preserves built-in types like Date, Map, and Set.'
  },
  {
    topic: 'JavaScript',
    question: 'Which JavaScript data structure holds object keys without preventing garbage collection when no other references exist?',
    options: ['WeakMap', 'Map', 'Set', 'Object'],
    correctAnswer: 'WeakMap',
    explanation: 'WeakMap stores weak references to object keys, allowing the garbage collector to reclaim memory once external references are gone.'
  },
  {
    topic: 'JavaScript',
    question: 'Which queue is processed immediately after the current synchronous call stack finishes and before the next macrotask?',
    options: ['Microtask Queue (e.g., Promise.then)', 'Macrotask Queue (e.g., setTimeout)', 'Render Callback Queue', 'Worker Message Queue'],
    correctAnswer: 'Microtask Queue (e.g., Promise.then)',
    explanation: 'The Event Loop drains the entire Microtask Queue (such as Promise callbacks and queueMicrotask) before running the next macrotask.'
  },
  {
    topic: 'JavaScript',
    question: 'What does Object.freeze(obj) prevent in JavaScript?',
    options: [
      'Adding, deleting, or reassigning top-level properties of obj',
      'Mutating properties inside deeply nested child objects',
      'Reading properties via destructuring',
      'Passing obj as a function argument'
    ],
    correctAnswer: 'Adding, deleting, or reassigning top-level properties of obj',
    explanation: 'Object.freeze() applies a shallow freeze, preventing direct property additions, removals, or modifications at the top level.'
  },
  {
    topic: 'JavaScript',
    question: 'What does Array.prototype.map() return when called on an array of N elements?',
    options: [
      'A new array of length N containing the transformed values',
      'The original array mutated in place',
      'A single accumulated scalar value',
      'Only the elements that satisfy a boolean condition'
    ],
    correctAnswer: 'A new array of length N containing the transformed values',
    explanation: 'map() creates a brand-new array of the same length by applying the callback to each element without mutating the source array.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the result of typeof NaN in JavaScript?',
    options: ['number', 'NaN', 'undefined', 'object'],
    correctAnswer: 'number',
    explanation: 'Under IEEE 754 floating-point semantics, NaN belongs to the numeric type, so typeof NaN evaluates to "number".'
  },
  {
    topic: 'JavaScript',
    question: 'Which statement accurately describes a JavaScript closure?',
    options: [
      'A function bundled together with references to its surrounding lexical environment',
      'A syntax block that automatically closes open network sockets',
      'A special class constructor that cannot be subclassed',
      'A synchronous replacement for Promises'
    ],
    correctAnswer: 'A function bundled together with references to its surrounding lexical environment',
    explanation: 'Closures allow inner functions to retain access to variables from an outer scope even after the outer function has returned.'
  },
  {
    topic: 'JavaScript',
    question: 'Which operator returns its right-hand operand only when the left-hand operand is null or undefined (ignoring 0 or empty strings)?',
    options: ['Nullish coalescing (??)', 'Logical OR (||)', 'Logical AND (&&)', 'Optional chaining (?.)'],
    correctAnswer: 'Nullish coalescing (??)',
    explanation: '?? falls back only on null or undefined, whereas || falls back on any falsy value such as 0, false, or "".'
  },
  {
    topic: 'JavaScript',
    question: 'What is the key difference between == and === in JavaScript?',
    options: [
      '=== checks both value and type without coercion, while == performs type coercion before comparing',
      '== is strictly for numbers and === is only for strings',
      '=== mutates operands to match types automatically',
      'There is no behavioral difference in ES6+'
    ],
    correctAnswer: '=== checks both value and type without coercion, while == performs type coercion before comparing',
    explanation: 'Strict equality (===) avoids unexpected implicit coercion bugs like "0" == 0.'
  },
  {
    topic: 'JavaScript',
    question: 'What does Promise.allSettled() resolve with?',
    options: [
      'An array of outcome objects describing whether each promise fulfilled or rejected',
      'Only the value of the first promise that fulfills',
      'An immediate rejection when any single promise rejects',
      'Only rejected reasons, discarding fulfilled results'
    ],
    correctAnswer: 'An array of outcome objects describing whether each promise fulfilled or rejected',
    explanation: 'Promise.allSettled() waits for all input promises to complete regardless of success or failure.'
  },
  {
    topic: 'JavaScript',
    question: 'Why does accessing a let or const variable before its declaration line in a block throw a ReferenceError?',
    options: [
      'Because the variable is in the Temporal Dead Zone (TDZ) until its declaration is evaluated',
      'Because let and const are never hoisted at all',
      'Because JavaScript deletes block variables during compilation',
      'Because strict mode forbids block variables'
    ],
    correctAnswer: 'Because the variable is in the Temporal Dead Zone (TDZ) until its declaration is evaluated',
    explanation: 'let and const bindings are hoisted to the top of the block but remain uninitialized in the TDZ until execution reaches their declaration.'
  },
  {
    topic: 'JavaScript',
    question: 'How does event delegation improve performance when handling clicks on 1,000 dynamically rendered list items?',
    options: [
      'A single listener on a parent container handles events bubbling up from child targets',
      'It disables DOM event bubbling across the document',
      'It spawns a separate Web Worker per list item',
      'It converts click events into synchronous CSS animations'
    ],
    correctAnswer: 'A single listener on a parent container handles events bubbling up from child targets',
    explanation: 'Event delegation leverages bubbling so one parent handler inspects event.target instead of attaching 1,000 listeners.'
  },
  {
    topic: 'JavaScript',
    question: 'What does the optional chaining operator (?.) return if an intermediate property in a chain is null or undefined?',
    options: ['undefined without throwing a TypeError', 'null explicitly converted to string', 'false', 'Throws a ReferenceError'],
    correctAnswer: 'undefined without throwing a TypeError',
    explanation: '?. short-circuits and evaluates to undefined when the left-hand target is nullish.'
  },
  {
    topic: 'JavaScript',
    question: 'How do debouncing and throttling differ when handling rapid scroll or search input events?',
    options: [
      'Debouncing waits until activity pauses for a delay; throttling executes at most once per fixed interval',
      'Throttling cancels all events permanently after one call',
      'Debouncing runs on every animation frame regardless of input',
      'They are identical aliases for setTimeout'
    ],
    correctAnswer: 'Debouncing waits until activity pauses for a delay; throttling executes at most once per fixed interval',
    explanation: 'Debouncing suits search-as-you-type; throttling suits periodic scroll or resize updates.'
  },
  {
    topic: 'JavaScript',
    question: 'When an arrow function is defined inside a class method, how is its `this` value determined?',
    options: [
      'It lexically inherits `this` from the enclosing scope where it was created',
      'It dynamically binds `this` to the global window or caller object',
      'It always sets `this` to undefined',
      'It requires calling .bind() manually on every invocation'
    ],
    correctAnswer: 'It lexically inherits `this` from the enclosing scope where it was created',
    explanation: 'Arrow functions have no own `this` binding and capture `this` lexically.'
  },
  {
    topic: 'JavaScript',
    question: 'Which Array method tests whether at least one element passes a predicate and short-circuits immediately on true?',
    options: ['Array.prototype.some()', 'Array.prototype.every()', 'Array.prototype.filter()', 'Array.prototype.reduce()'],
    correctAnswer: 'Array.prototype.some()',
    explanation: 'some() returns true as soon as the callback returns truthy for any element.'
  },
  {
    topic: 'JavaScript',
    question: 'What does AbortController allow you to do with native fetch() requests?',
    options: [
      'Cancel an in-flight HTTP request cleanly using an AbortSignal',
      'Automatically retry failed 500 responses indefinitely',
      'Bypass browser CORS restrictions',
      'Compress JSON payloads with Gzip on the client'
    ],
    correctAnswer: 'Cancel an in-flight HTTP request cleanly using an AbortSignal',
    explanation: 'Passing controller.signal to fetch() lets controller.abort() cancel stale requests.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of [1, 2, 3].reduce((acc, val) => acc + val, 10)?',
    options: ['16', '6', '10', '13'],
    correctAnswer: '16',
    explanation: 'Starting from initialValue 10, reduce adds 1 + 2 + 3 = 16.'
  },

  // ==================== React (20 distinct questions) ====================
  {
    topic: 'React',
    question: 'Which React hook is used to perform side effects in functional components?',
    options: ['useEffect', 'useState', 'useContext', 'useReducer'],
    correctAnswer: 'useEffect',
    explanation: 'useEffect handles side-effects like fetching data, modifying the DOM, or setting up subscriptions in functional components.'
  },
  {
    topic: 'React',
    question: 'In React, what are props?',
    options: ['Arguments passed into React components', 'Internal state variables', 'Properties of the browser window', 'Reserved system keywords'],
    correctAnswer: 'Arguments passed into React components',
    explanation: 'Props are custom inputs passed down from parent components to child components. They are read-only and immutable.'
  },
  {
    topic: 'React',
    question: 'Why should each item in a rendered React list have a stable, unique key prop?',
    options: [
      'It helps React reconcile which items were added, moved, or removed efficiently',
      'It automatically applies unique CSS styles to each item',
      'It encrypts list data before rendering to the DOM',
      'It prevents component state from initializing'
    ],
    correctAnswer: 'It helps React reconcile which items were added, moved, or removed efficiently',
    explanation: 'Stable keys let React match Virtual DOM elements across renders and preserve component state accurately.'
  },
  {
    topic: 'React',
    question: 'How does React 18 handle multiple synchronous setState calls inside an event handler, timeout, or promise?',
    options: [
      'It batches them into a single re-render via Automatic Batching',
      'It triggers one full re-render per setState call',
      'It throws a Too Many Re-renders error',
      'It ignores all updates except the first one'
    ],
    correctAnswer: 'It batches them into a single re-render via Automatic Batching',
    explanation: 'React 18 extends automatic state batching beyond React event handlers to promises, timeouts, and native events.'
  },
  {
    topic: 'React',
    question: 'What happens if a parent component passes a newly created inline arrow function to a child wrapped in React.memo()?',
    options: [
      'The child still re-renders because the function reference changes on every parent render',
      'React.memo() skips the render by comparing function source code strings',
      'React throws a runtime syntax error',
      'The child unmounts and remounts from scratch'
    ],
    correctAnswer: 'The child still re-renders because the function reference changes on every parent render',
    explanation: 'React.memo performs shallow reference equality (Object.is), so a new function reference invalidates memoization unless wrapped in useCallback.'
  },
  {
    topic: 'React',
    question: 'Which hook stores a mutable value or DOM element reference across renders without causing a re-render when updated?',
    options: ['useRef', 'useState', 'useMemo', 'useId'],
    correctAnswer: 'useRef',
    explanation: 'Updating ref.current persists across renders without scheduling a component re-render.'
  },
  {
    topic: 'React',
    question: 'What is the primary timing difference between useLayoutEffect and useEffect?',
    options: [
      'useLayoutEffect runs synchronously after DOM mutations but before browser paint; useEffect runs after paint',
      'useLayoutEffect runs before React builds the Virtual DOM',
      'useEffect blocks painting while useLayoutEffect runs in a Web Worker',
      'useLayoutEffect only runs on initial mount'
    ],
    correctAnswer: 'useLayoutEffect runs synchronously after DOM mutations but before browser paint; useEffect runs after paint',
    explanation: 'useLayoutEffect is ideal for measuring layout and making synchronous visual adjustments before the user sees a flicker.'
  },
  {
    topic: 'React',
    question: 'How can you prevent stale async fetch responses from overwriting newer state when dependencies change rapidly?',
    options: [
      'Cancel or ignore stale requests using AbortController or a cleanup flag',
      'Replace fetch with synchronous XMLHttpRequest',
      'Remove the dependency array entirely',
      'Store all responses in window.localStorage'
    ],
    correctAnswer: 'Cancel or ignore stale requests using AbortController or a cleanup flag',
    explanation: 'Aborting or ignoring superseded async calls in the cleanup function prevents out-of-order race conditions.'
  },
  {
    topic: 'React',
    question: 'Which hook caches the result of an expensive calculation between renders until its dependencies change?',
    options: ['useMemo', 'useCallback', 'useTransition', 'useContext'],
    correctAnswer: 'useMemo',
    explanation: 'useMemo memoizes a computed value and only recomputes it when one of its dependencies changes.'
  },
  {
    topic: 'React',
    question: 'What is a Controlled Component in React form handling?',
    options: [
      'A form element whose value is driven by React state via value and onChange',
      'A form element that reads its value exclusively from the DOM using a ref on submit',
      'A component wrapped inside ErrorBoundary',
      'A component rendered solely on the server'
    ],
    correctAnswer: 'A form element whose value is driven by React state via value and onChange',
    explanation: 'In controlled components, React state is the single source of truth for the input value.'
  },
  {
    topic: 'React',
    question: 'Which hook memoizes a callback function reference across renders until one of its dependencies changes?',
    options: ['useCallback', 'useMemo', 'useRef', 'useId'],
    correctAnswer: 'useCallback',
    explanation: 'useCallback preserves function identity so memoized children or effect dependencies do not re-trigger unnecessarily.'
  },
  {
    topic: 'React',
    question: 'When updating state that depends on the previous state value (e.g. an interval counter), why should you use setCount(prev => prev + 1)?',
    options: [
      'Functional updates read the latest queued state and avoid stale closures',
      'Direct setCount(count + 1) bypasses the Virtual DOM',
      'Functional updates skip re-rendering the component',
      'React forbids passing numbers directly to setState'
    ],
    correctAnswer: 'Functional updates read the latest queued state and avoid stale closures',
    explanation: 'Passing an updater function ensures React computes the next state from the most recent queued state.'
  },
  {
    topic: 'React',
    question: 'What problem does React Context solve in deep component trees?',
    options: [
      'Passing shared data across distant descendants without manual prop drilling through intermediate components',
      'Replacing all browser HTTP fetch calls',
      'Compiling JSX directly into WebAssembly',
      'Preventing CSS cascade conflicts'
    ],
    correctAnswer: 'Passing shared data across distant descendants without manual prop drilling through intermediate components',
    explanation: 'Context lets any descendant read a Provider value directly without threading props through every layer.'
  },
  {
    topic: 'React',
    question: 'What is the purpose of an Error Boundary component in React?',
    options: [
      'Catching JavaScript errors in its child component tree during rendering and displaying a fallback UI',
      'Validating REST API JSON schemas on the backend',
      'Catching asynchronous network timeouts inside event handlers',
      'Preventing memory leaks in CSS stylesheets'
    ],
    correctAnswer: 'Catching JavaScript errors in its child component tree during rendering and displaying a fallback UI',
    explanation: 'Error Boundaries prevent an uncaught render error in one subtree from crashing the entire application.'
  },
  {
    topic: 'React',
    question: 'How does React.lazy() paired with <Suspense> optimize large React applications?',
    options: [
      'It code-splits components into separate bundles loaded on demand while showing a fallback UI',
      'It preloads every route synchronously on initial startup',
      'It disables state batching for faster hydration',
      'It converts class components into hooks automatically'
    ],
    correctAnswer: 'It code-splits components into separate bundles loaded on demand while showing a fallback UI',
    explanation: 'Dynamic imports via React.lazy reduce initial JavaScript bundle size and improve startup load time.'
  },
  {
    topic: 'React',
    question: 'Which hook manages complex state transitions using a pure (state, action) => newState reducer function?',
    options: ['useReducer', 'useContext', 'useTransition', 'useImperativeHandle'],
    correctAnswer: 'useReducer',
    explanation: 'useReducer centralizes multi-field state transitions cleanly.'
  },
  {
    topic: 'React',
    question: 'Why should array indexes generally be avoided as `key` props when list items can be inserted, deleted, or reordered?',
    options: [
      'Reordering shifts indexes and causes React to mix up component state and DOM nodes across items',
      'React throws a SyntaxError if a key is a number',
      'Array indexes prevent CSS hover states from working',
      'Indexes double the memory size of Virtual DOM trees'
    ],
    correctAnswer: 'Reordering shifts indexes and causes React to mix up component state and DOM nodes across items',
    explanation: 'When list order changes, index keys bind old component state to the wrong data item.'
  },
  {
    topic: 'React',
    question: 'What does passing an empty dependency array [] to useEffect signify?',
    options: [
      'The effect runs once after initial mount and its cleanup runs on unmount',
      'The effect runs after every single re-render',
      'The effect never executes',
      'The effect runs synchronously before HTML parsing'
    ],
    correctAnswer: 'The effect runs once after initial mount and its cleanup runs on unmount',
    explanation: 'With [], the effect has no reactive dependencies and runs only on mount (and cleanup on unmount).'
  },
  {
    topic: 'React',
    question: 'What is "lifting state up" in React architecture?',
    options: [
      'Moving shared state to the closest common ancestor so sibling components stay synchronized',
      'Storing component state in browser cookies',
      'Moving all JSX markup into index.html',
      'Converting functional components into higher-order components'
    ],
    correctAnswer: 'Moving shared state to the closest common ancestor so sibling components stay synchronized',
    explanation: 'Sharing state in a common ancestor makes that ancestor the single source of truth for sibling components.'
  },
  {
    topic: 'React',
    question: 'What does React.createPortal() enable?',
    options: [
      'Rendering children into a DOM node outside the parent component DOM hierarchy (such as modals or tooltips)',
      'Sharing state across separate browser tabs',
      'Bypassing React reconciliation completely',
      'Creating server-side database connections from JSX'
    ],
    correctAnswer: 'Rendering children into a DOM node outside the parent component DOM hierarchy (such as modals or tooltips)',
    explanation: 'Portals keep React event bubbling and context intact while mounting DOM output elsewhere (e.g. document.body).'
  },

  // ==================== Java (20 distinct questions) ====================
  {
    topic: 'Java',
    question: 'Which keyword is used to prevent method overriding in Java?',
    options: ['final', 'static', 'private', 'abstract'],
    correctAnswer: 'final',
    explanation: 'Declaring a method with the final keyword prevents it from being overridden by subclasses.'
  },
  {
    topic: 'Java',
    question: 'Which memory area in Java is used for object allocation?',
    options: ['Heap', 'Stack', 'Method Area', 'Registers'],
    correctAnswer: 'Heap',
    explanation: 'Java runtime objects are stored in the Heap memory, while primitive values and method frames live on the Stack.'
  },
  {
    topic: 'Java',
    question: 'What is a key difference between an interface and an abstract class in Java?',
    options: [
      'A class can implement multiple interfaces but can extend only one abstract class',
      'An abstract class cannot contain concrete methods',
      'An interface can define instance constructors',
      'Abstract classes cannot hold instance fields'
    ],
    correctAnswer: 'A class can implement multiple interfaces but can extend only one abstract class',
    explanation: 'Java restricts classes to single inheritance while supporting multiple interface implementation.'
  },
  {
    topic: 'Java',
    question: 'Given String a = "hello"; and String b = new String("hello");, what does (a == b) evaluate to?',
    options: [
      'false, because b allocates a distinct object on the heap outside the String Pool literal reference',
      'true, because both strings contain the same characters',
      'true, because == compares string contents in Java',
      'A compile-time type mismatch error'
    ],
    correctAnswer: 'false, because b allocates a distinct object on the heap outside the String Pool literal reference',
    explanation: '== compares object references; new String() creates a separate heap object whereas .equals() compares characters.'
  },
  {
    topic: 'Java',
    question: 'Which Java class provides lock-free, thread-safe integer increments using hardware Compare-And-Swap (CAS)?',
    options: ['AtomicInteger', 'volatile int', 'ThreadLocal<Integer>', 'Integer'],
    correctAnswer: 'AtomicInteger',
    explanation: 'AtomicInteger performs atomic CAS operations, offering high throughput without coarse synchronized locks.'
  },
  {
    topic: 'Java',
    question: 'Why should ConcurrentHashMap be preferred over a plain HashMap when multiple threads read and write concurrently?',
    options: [
      'Plain HashMap is not thread-safe and concurrent writes can corrupt its internal structure or cause infinite loops',
      'HashMap does not allow String keys in multi-threaded apps',
      'ConcurrentHashMap stores data directly on disk',
      'HashMap throws CompileError when threads exist'
    ],
    correctAnswer: 'Plain HashMap is not thread-safe and concurrent writes can corrupt its internal structure or cause infinite loops',
    explanation: 'ConcurrentHashMap uses fine-grained synchronization and CAS operations to remain safe under concurrent updates.'
  },
  {
    topic: 'Java',
    question: 'In Java Streams, how do intermediate operations like filter() and map() behave before a terminal operation is called?',
    options: [
      'They are lazy and do not execute until a terminal operation like collect() or forEach() runs',
      'They immediately process and mutate the backing List',
      'They spawn a new thread per element automatically',
      'They return a boolean status code'
    ],
    correctAnswer: 'They are lazy and do not execute until a terminal operation like collect() or forEach() runs',
    explanation: 'Stream pipelines defer computation until a terminal operation consumes the stream.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of the transient keyword on a field in a Serializable Java class?',
    options: [
      'It excludes the field from default object serialization',
      'It guarantees atomic writes across CPU cores',
      'It prevents the field from being garbage collected',
      'It forces the field to remain constant after compilation'
    ],
    correctAnswer: 'It excludes the field from default object serialization',
    explanation: 'Fields marked transient are skipped when writing an object to an ObjectOutputStream.'
  },
  {
    topic: 'Java',
    question: 'Which exception category in Java is NOT required by the compiler to be caught or declared in a throws clause?',
    options: ['Unchecked exceptions (subclasses of RuntimeException)', 'Checked exceptions (like IOException)', 'SQLException', 'ClassNotFoundException'],
    correctAnswer: 'Unchecked exceptions (subclasses of RuntimeException)',
    explanation: 'RuntimeException and its subclasses (such as NullPointerException) are unchecked and do not require explicit throws declarations.'
  },
  {
    topic: 'Java',
    question: 'What is the main advantage of the try-with-resources statement introduced in Java 7?',
    options: [
      'It automatically closes resources implementing AutoCloseable when the block exits',
      'It catches and suppresses all RuntimeExceptions silently',
      'It converts checked exceptions into unchecked ones',
      'It compiles code directly to native assembly'
    ],
    correctAnswer: 'It automatically closes resources implementing AutoCloseable when the block exits',
    explanation: 'try-with-resources ensures streams, sockets, and database connections are closed deterministically even if exceptions occur.'
  },
  {
    topic: 'Java',
    question: 'What does the static keyword signify when applied to a method in Java?',
    options: [
      'The method belongs to the class itself and can be invoked without creating an instance',
      'The method executes only inside a constructor',
      'The method is automatically synchronized across all threads',
      'The method cannot accept parameters'
    ],
    correctAnswer: 'The method belongs to the class itself and can be invoked without creating an instance',
    explanation: 'Static methods are bound to the class rather than an object instance.'
  },
  {
    topic: 'Java',
    question: 'What commonly triggers java.lang.OutOfMemoryError: Java heap space in long-running applications?',
    options: [
      'Unbounded retention of object references (such as growing static collections) preventing GC reclamation',
      'Declaring local primitive int variables inside a short loop',
      'Using try-with-resources blocks',
      'Marking method parameters as final'
    ],
    correctAnswer: 'Unbounded retention of object references (such as growing static collections) preventing GC reclamation',
    explanation: 'Retained live references fill Old Generation heap space until the JVM throws OutOfMemoryError.'
  },
  {
    topic: 'Java',
    question: 'What does the volatile keyword guarantee for a shared variable in multi-threaded Java code?',
    options: [
      'Visibility of reads and writes directly across main memory, preventing stale CPU thread caches',
      'Atomicity of compound operations like count++',
      'Mutual exclusion equivalent to synchronized blocks',
      'Automatic serialization to JSON'
    ],
    correctAnswer: 'Visibility of reads and writes directly across main memory, preventing stale CPU thread caches',
    explanation: 'volatile establishes happens-before visibility, though compound updates still require synchronization or atomics.'
  },
  {
    topic: 'Java',
    question: 'If a Java class overrides equals(), why must it also override hashCode()?',
    options: [
      'Equal objects must return the same hash code so hash-based collections like HashMap and HashSet behave correctly',
      'The Java compiler refuses to compile any class without hashCode()',
      'hashCode() is required for garbage collection',
      'equals() calls hashCode() automatically before every comparison'
    ],
    correctAnswer: 'Equal objects must return the same hash code so hash-based collections like HashMap and HashSet behave correctly',
    explanation: 'Violating the equals/hashCode contract breaks lookups and uniqueness in HashMap and HashSet.'
  },
  {
    topic: 'Java',
    question: 'How does ArrayList differ from LinkedList in typical Java performance characteristics?',
    options: [
      'ArrayList offers O(1) random index access via a backing array, while LinkedList uses doubly-linked nodes with O(n) index lookup',
      'LinkedList uses contiguous CPU-cache-friendly arrays',
      'ArrayList cannot grow dynamically once initialized',
      'LinkedList has O(1) random access by index'
    ],
    correctAnswer: 'ArrayList offers O(1) random index access via a backing array, while LinkedList uses doubly-linked nodes with O(n) index lookup',
    explanation: 'ArrayList is faster for random access and iteration due to contiguous memory.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of Java Generics (e.g., List<String>)?',
    options: [
      'Providing compile-time type safety and eliminating explicit runtime casts',
      'Storing primitive ints directly without boxing',
      'Enabling multiple class inheritance',
      'Compiling Java directly to JavaScript'
    ],
    correctAnswer: 'Providing compile-time type safety and eliminating explicit runtime casts',
    explanation: 'Generics catch type mismatches at compile time instead of failing with ClassCastException at runtime.'
  },
  {
    topic: 'Java',
    question: 'What does Java Optional<T> primarily help developers avoid?',
    options: [
      'NullPointerException bugs by explicitly modeling the possible absence of a return value',
      'Memory leaks caused by static arrays',
      'Thread deadlocks in synchronized methods',
      'StackOverflowError in recursive functions'
    ],
    correctAnswer: 'NullPointerException bugs by explicitly modeling the possible absence of a return value',
    explanation: 'Optional encourages callers to handle empty results explicitly via orElse, map, or isPresent.'
  },
  {
    topic: 'Java',
    question: 'Why is StringBuilder preferred over concatenating Strings with + inside a large loop?',
    options: [
      'String is immutable so + allocates a new String copy each iteration, whereas StringBuilder mutates an internal buffer',
      'StringBuilder is thread-safe with synchronized locks on every append',
      'String + concatenation throws an exception after 100 iterations',
      'StringBuilder skips UTF-16 encoding'
    ],
    correctAnswer: 'String is immutable so + allocates a new String copy each iteration, whereas StringBuilder mutates an internal buffer',
    explanation: 'Using StringBuilder reduces O(n^2) temporary allocations in loops to O(n).'
  },
  {
    topic: 'Java',
    question: 'What is polymorphism in Java Object-Oriented Programming?',
    options: [
      'Treating subclass instances through a common superclass or interface reference while invoking overridden behavior at runtime',
      'Declaring all class fields as public static',
      'Copying bytecode files across different OS architectures',
      'Preventing classes from having more than one constructor'
    ],
    correctAnswer: 'Treating subclass instances through a common superclass or interface reference while invoking overridden behavior at runtime',
    explanation: 'Dynamic method dispatch resolves overridden methods based on the runtime object type.'
  },
  {
    topic: 'Java',
    question: 'What happens during the "garbage collection" phase in the JVM?',
    options: [
      'Unreachable objects on the heap are identified and their memory is reclaimed automatically',
      'Local primitive variables are deleted before method return',
      'Compiled .class files are removed from disk',
      'Static final constants are reset to zero'
    ],
    correctAnswer: 'Unreachable objects on the heap are identified and their memory is reclaimed automatically',
    explanation: 'The JVM GC reclaims heap space occupied by objects no longer reachable from GC roots.'
  },

  // ==================== Database (20 distinct questions) ====================
  {
    topic: 'Database',
    question: 'Which SQL join returns all records when there is a match in either left or right table?',
    options: ['FULL JOIN', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN'],
    correctAnswer: 'FULL JOIN',
    explanation: 'FULL JOIN returns all records when there is a match in either the left or right table records.'
  },
  {
    topic: 'Database',
    question: 'What is a primary key in database design?',
    options: ['A unique identifier for each record in a table', 'The first column in a table', 'An encrypted key for database access', 'A secondary index'],
    correctAnswer: 'A unique identifier for each record in a table',
    explanation: 'A primary key uniquely identifies each row in a database table. It cannot contain null values.'
  },
  {
    topic: 'Database',
    question: 'What does ACID stand for in relational database transactions?',
    options: [
      'Atomicity, Consistency, Isolation, Durability',
      'Availability, Concurrency, Indexing, Distribution',
      'Asynchronous, Consistent, Indexed, Durable',
      'Atomicity, Caching, Integrity, Dependency'
    ],
    correctAnswer: 'Atomicity, Consistency, Isolation, Durability',
    explanation: 'ACID defines the four core guarantees for reliable transaction processing.'
  },
  {
    topic: 'Database',
    question: 'For a query filtering WHERE category_id = ? ORDER BY price ASC, which index design optimizes both filtering and sorting?',
    options: [
      'A composite B-Tree index on (category_id, price)',
      'A hash index on price alone',
      'An unindexed full table scan',
      'A text index on product description'
    ],
    correctAnswer: 'A composite B-Tree index on (category_id, price)',
    explanation: 'A composite B-Tree index on (category_id, price) narrows to the category and reads rows already ordered by price.'
  },
  {
    topic: 'Database',
    question: 'Why does WHERE YEAR(created_at) = 2025 typically prevent a database from using a B-Tree index on created_at?',
    options: [
      'Applying a function to the indexed column makes the predicate non-SARGable',
      'B-Tree indexes cannot index date or timestamp columns',
      'YEAR() requires a GROUP BY clause to use indexes',
      'SQL engines disable indexes whenever integers appear in WHERE'
    ],
    correctAnswer: 'Applying a function to the indexed column makes the predicate non-SARGable',
    explanation: 'Rewriting it as a range predicate (created_at >= "2025-01-01" AND created_at < "2026-01-01") lets the optimizer use the B-Tree index.'
  },
  {
    topic: 'Database',
    question: 'What is a "Dirty Read" in database transaction isolation?',
    options: [
      'Reading uncommitted data written by another concurrent transaction that may later roll back',
      'Reading rows from a table that lacks a foreign key',
      'Executing a query without an ORDER BY clause',
      'Reading stale cached HTML from a CDN'
    ],
    correctAnswer: 'Reading uncommitted data written by another concurrent transaction that may later roll back',
    explanation: 'Dirty reads occur at READ UNCOMMITTED isolation when one transaction observes another transaction’s uncommitted writes.'
  },
  {
    topic: 'Database',
    question: 'Which SQL clause filters grouped aggregate results after a GROUP BY operation?',
    options: ['HAVING', 'WHERE', 'DISTINCT', 'ORDER BY'],
    correctAnswer: 'HAVING',
    explanation: 'WHERE filters individual rows before grouping, whereas HAVING filters groups created by GROUP BY.'
  },
  {
    topic: 'Database',
    question: 'Which SQL keyword removes duplicate rows from a SELECT query result set?',
    options: ['DISTINCT', 'UNIQUE', 'SINGLE', 'GROUP'],
    correctAnswer: 'DISTINCT',
    explanation: 'SELECT DISTINCT deduplicates identical rows in the query output.'
  },
  {
    topic: 'Database',
    question: 'What is database normalization primarily designed to minimize?',
    options: [
      'Data redundancy and update, insert, or delete anomalies',
      'CPU clock cycles during JSON parsing',
      'Network TLS handshake latency',
      'The number of primary keys in a schema'
    ],
    correctAnswer: 'Data redundancy and update, insert, or delete anomalies',
    explanation: 'Normalization organizes tables and dependencies so facts are stored once without inconsistent duplicates.'
  },
  {
    topic: 'Database',
    question: 'What is the core structural difference between relational (SQL) and document NoSQL databases?',
    options: [
      'SQL stores structured rows in fixed schemas with joins; document NoSQL stores flexible schema JSON/BSON documents',
      'SQL cannot enforce uniqueness constraints while NoSQL requires foreign keys',
      'NoSQL supports only integer columns',
      'SQL databases never support ACID transactions'
    ],
    correctAnswer: 'SQL stores structured rows in fixed schemas with joins; document NoSQL stores flexible schema JSON/BSON documents',
    explanation: 'Relational databases model normalized tables with strict schemas, whereas document stores optimize for flexible nested documents.'
  },
  {
    topic: 'Database',
    question: 'When retrieving ALL customers including those with zero orders, which join should you use from Customers to Orders?',
    options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'NATURAL INNER JOIN'],
    correctAnswer: 'LEFT JOIN',
    explanation: 'LEFT JOIN retains every row from Customers and fills NULL for Orders columns when no match exists.'
  },
  {
    topic: 'Database',
    question: 'What role does a Foreign Key constraint enforce between two relational tables?',
    options: [
      'Referential integrity ensuring a child column value references an existing parent row',
      'Automatic encryption of every row in both tables',
      'Full-text search indexing on text columns',
      'Horizontal sharding across cloud regions'
    ],
    correctAnswer: 'Referential integrity ensuring a child column value references an existing parent row',
    explanation: 'Foreign keys prevent orphan references between related tables.'
  },
  {
    topic: 'Database',
    question: 'What is the trade-off of adding too many secondary indexes on a write-heavy table?',
    options: [
      'Every INSERT, UPDATE, and DELETE becomes slower because each index must also be updated',
      'SELECT queries stop returning matching rows',
      'Primary keys automatically become nullable',
      'Transactions lose Atomicity guarantees'
    ],
    correctAnswer: 'Every INSERT, UPDATE, and DELETE becomes slower because each index must also be updated',
    explanation: 'Indexes speed up reads at the expense of extra disk space and write amplification.'
  },
  {
    topic: 'Database',
    question: 'What is the difference between TRUNCATE TABLE and DELETE FROM table_name?',
    options: [
      'TRUNCATE rapidly deallocates all table data without row-by-row logging, while DELETE removes specific rows matching WHERE',
      'DELETE removes the table schema permanently while TRUNCATE keeps rows',
      'TRUNCATE supports a WHERE clause to filter rows',
      'DELETE cannot be rolled back inside a transaction'
    ],
    correctAnswer: 'TRUNCATE rapidly deallocates all table data without row-by-row logging, while DELETE removes specific rows matching WHERE',
    explanation: 'DELETE is DML supporting WHERE filtering; TRUNCATE clears the whole table quickly.'
  },
  {
    topic: 'Database',
    question: 'How do you prevent SQL Injection vulnerabilities when executing user-supplied search terms?',
    options: [
      'Use parameterized queries (prepared statements) separating SQL structure from input values',
      'Concatenate strings after removing spaces only',
      'Switch from INNER JOIN to LEFT JOIN',
      'Store SQL queries inside localStorage'
    ],
    correctAnswer: 'Use parameterized queries (prepared statements) separating SQL structure from input values',
    explanation: 'Prepared statements bind inputs strictly as data parameters rather than executable SQL syntax.'
  },
  {
    topic: 'Database',
    question: 'What does the N+1 query problem refer to in ORM-backed applications?',
    options: [
      'Executing 1 query to fetch N parent records followed by N separate queries to fetch each child relation',
      'Running a SQL query that returns one extra column',
      'Adding one redundant primary key per table',
      'Using LIMIT 10 instead of LIMIT 9'
    ],
    correctAnswer: 'Executing 1 query to fetch N parent records followed by N separate queries to fetch each child relation',
    explanation: 'N+1 queries hurt latency and can be fixed with eager loading (JOIN or IN batching).'
  },
  {
    topic: 'Database',
    question: 'Which SQL command inspects the query execution plan (such as index usage vs sequential scan)?',
    options: ['EXPLAIN', 'DESCRIBE', 'ANALYZE VIEW', 'SHOW TABLES'],
    correctAnswer: 'EXPLAIN',
    explanation: 'EXPLAIN (or EXPLAIN ANALYZE) shows how the query planner executes scans, joins, and sorts.'
  },
  {
    topic: 'Database',
    question: 'In distributed databases, what does database sharding mean?',
    options: [
      'Horizontally partitioning rows across multiple independent database nodes by a shard key',
      'Backing up a single database once a day to cold storage',
      'Converting relational tables into CSV files',
      'Compressing column names to shorter strings'
    ],
    correctAnswer: 'Horizontally partitioning rows across multiple independent database nodes by a shard key',
    explanation: 'Sharding distributes data and write load horizontally across servers.'
  },
  {
    topic: 'Database',
    question: 'What does "Durability" in ACID guarantee once a transaction commits?',
    options: [
      'Committed changes persist in non-volatile storage even if a power loss or crash occurs immediately afterward',
      'Other transactions see uncommitted intermediate rows',
      'Tables never exceed 100 MB in size',
      'Queries automatically use covering indexes'
    ],
    correctAnswer: 'Committed changes persist in non-volatile storage even if a power loss or crash occurs immediately afterward',
    explanation: 'Write-ahead logs (WAL) ensure committed transactions survive crashes.'
  },
  {
    topic: 'Database',
    question: 'What is a database View?',
    options: [
      'A virtual table defined by a saved SELECT query without necessarily duplicating underlying row storage',
      'A physical backup file stored outside the DBMS',
      'A hardware RAID controller configuration',
      'A network socket connecting client apps'
    ],
    correctAnswer: 'A virtual table defined by a saved SELECT query without necessarily duplicating underlying row storage',
    explanation: 'Views simplify complex queries and can expose restricted columns cleanly.'
  },

  // ==================== Networking (20 distinct questions) ====================
  {
    topic: 'Networking',
    question: 'Which layer of the OSI model does the IP protocol operate on?',
    options: ['Network Layer', 'Transport Layer', 'Data Link Layer', 'Physical Layer'],
    correctAnswer: 'Network Layer',
    explanation: 'The IP protocol operates at Layer 3 (Network Layer) of the OSI model, handling packet routing.'
  },
  {
    topic: 'Networking',
    question: 'What port does standard HTTPS traffic use?',
    options: ['443', '80', '8080', '22'],
    correctAnswer: '443',
    explanation: 'Port 443 is the default port for secure HTTP traffic (HTTPS), while port 80 is used for unsecure HTTP.'
  },
  {
    topic: 'Networking',
    question: 'What is the primary purpose of the Domain Name System (DNS)?',
    options: [
      'Resolving human-readable domain names into IP addresses',
      'Encrypting HTTP payloads between browser and server',
      'Assigning MAC addresses to network interface cards',
      'Balancing CPU load across database replicas'
    ],
    correctAnswer: 'Resolving human-readable domain names into IP addresses',
    explanation: 'DNS translates domain names (such as example.com) into IP addresses needed for routing.'
  },
  {
    topic: 'Networking',
    question: 'Which transport protocol provides reliable, ordered, congestion-controlled byte-stream delivery?',
    options: ['TCP', 'UDP', 'ICMP', 'ARP'],
    correctAnswer: 'TCP',
    explanation: 'TCP uses sequence numbers, acknowledgments, and retransmissions to guarantee reliable ordered delivery.'
  },
  {
    topic: 'Networking',
    question: 'How does HTTP Keep-Alive reduce latency for consecutive requests between a client and server?',
    options: [
      'It reuses an already established TCP connection instead of repeating handshakes for every request',
      'It switches HTTP traffic from TCP to ICMP',
      'It disables TLS certificate verification',
      'It caches DNS records inside browser cookies'
    ],
    correctAnswer: 'It reuses an already established TCP connection instead of repeating handshakes for every request',
    explanation: 'Persistent connections avoid repeated TCP 3-way handshakes and slow-start overhead.'
  },
  {
    topic: 'Networking',
    question: 'Which cookie flags prevent client-side JavaScript from reading a session cookie and restrict it to HTTPS?',
    options: ['HttpOnly and Secure', 'Domain and Path', 'Max-Age and Expires', 'Cache-Control and ETag'],
    correctAnswer: 'HttpOnly and Secure',
    explanation: 'HttpOnly blocks document.cookie access (mitigating XSS cookie theft) and Secure restricts transmission to encrypted HTTPS.'
  },
  {
    topic: 'Networking',
    question: 'What is the purpose of the Time to Live (TTL) field in an IPv4 packet header?',
    options: [
      'To limit router hops so packets do not loop infinitely in routing cycles',
      'To encrypt the packet header with RSA',
      'To reserve bandwidth on fiber switches',
      'To guarantee zero packet loss over Wi-Fi'
    ],
    correctAnswer: 'To limit router hops so packets do not loop infinitely in routing cycles',
    explanation: 'Each router decrements TTL by 1 and drops the packet when TTL reaches 0.'
  },
  {
    topic: 'Networking',
    question: 'In HTTPS/TLS, how are asymmetric and symmetric encryption typically combined?',
    options: [
      'Asymmetric cryptography authenticates and exchanges keys, while symmetric encryption handles fast bulk data transfer',
      'Symmetric cryptography signs X.509 certificates while asymmetric encrypts every HTTP body',
      'Only asymmetric encryption is used for all bytes after the handshake',
      'TLS uses Base64 encoding instead of cryptography'
    ],
    correctAnswer: 'Asymmetric cryptography authenticates and exchanges keys, while symmetric encryption handles fast bulk data transfer',
    explanation: 'TLS uses asymmetric keys during the handshake to establish shared symmetric session keys for efficient bulk encryption.'
  },
  {
    topic: 'Networking',
    question: 'What distinguishes a Layer 3 Router from a Layer 2 Switch?',
    options: [
      'A router forwards packets between different IP networks, while a switch forwards frames within a LAN using MAC addresses',
      'A switch operates only over wireless links while routers only use Ethernet',
      'A router has no IP routing table',
      'A switch translates domain names via DNS'
    ],
    correctAnswer: 'A router forwards packets between different IP networks, while a switch forwards frames within a LAN using MAC addresses',
    explanation: 'Switches operate at Data Link (Layer 2) via MAC tables; routers operate at Network (Layer 3) via IP prefixes.'
  },
  {
    topic: 'Networking',
    question: 'What does a subnet mask determine for an IPv4 address?',
    options: [
      'Which bits identify the network prefix and which bits identify the host',
      'The physical distance between two routers',
      'The TLS cipher suite supported by a server',
      'The maximum HTTP header size'
    ],
    correctAnswer: 'Which bits identify the network prefix and which bits identify the host',
    explanation: 'Performing a bitwise AND between an IP address and its subnet mask yields the network identifier.'
  },
  {
    topic: 'Networking',
    question: 'What are the three packet flags exchanged during a TCP 3-way handshake?',
    options: ['SYN -> SYN-ACK -> ACK', 'ACK -> FIN -> RST', 'GET -> OK -> CLOSE', 'ARP -> DNS -> HTTP'],
    correctAnswer: 'SYN -> SYN-ACK -> ACK',
    explanation: 'The client sends SYN, the server replies SYN-ACK, and the client confirms with ACK.'
  },
  {
    topic: 'Networking',
    question: 'Why is UDP often chosen over TCP for live video conferencing and online gaming?',
    options: [
      'UDP avoids handshake and retransmission delays, prioritizing low latency over strict ordered recovery',
      'UDP automatically encrypts all packets with AES-256',
      'UDP guarantees zero packet loss on congested links',
      'UDP supports larger DNS domain names'
    ],
    correctAnswer: 'UDP avoids handshake and retransmission delays, prioritizing low latency over strict ordered recovery',
    explanation: 'Real-time media prefers timely delivery of new frames rather than stalling for old lost packets.'
  },
  {
    topic: 'Networking',
    question: 'What problem does NAT (Network Address Translation) solve for IPv4 networks?',
    options: [
      'Allowing multiple private LAN devices to share one or a few public IPv4 addresses',
      'Increasing fiber-optic cable bandwidth tenfold',
      'Replacing MAC addresses on Ethernet switches',
      'Eliminating the need for DNS servers'
    ],
    correctAnswer: 'Allowing multiple private LAN devices to share one or a few public IPv4 addresses',
    explanation: 'NAT translates private RFC 1918 addresses to public IP addresses at the network gateway.'
  },
  {
    topic: 'Networking',
    question: 'Which protocol maps a known IPv4 address to its hardware MAC address on a local Ethernet segment?',
    options: ['ARP (Address Resolution Protocol)', 'DHCP', 'BGP', 'ICMP'],
    correctAnswer: 'ARP (Address Resolution Protocol)',
    explanation: 'ARP broadcasts on the LAN to resolve an IPv4 address to the target NIC MAC address.'
  },
  {
    topic: 'Networking',
    question: 'What is the role of DHCP on a local network?',
    options: [
      'Automatically leasing IP addresses, subnet masks, default gateways, and DNS servers to hosts',
      'Encrypting web browser cookies',
      'Routing packets between autonomous internet backbones',
      'Blocking cross-site scripting payloads'
    ],
    correctAnswer: 'Automatically leasing IP addresses, subnet masks, default gateways, and DNS servers to hosts',
    explanation: 'DHCP removes the need to manually configure static IP parameters on every client device.'
  },
  {
    topic: 'Networking',
    question: 'How does HTTP/2 improve page load performance compared to HTTP/1.1?',
    options: [
      'It multiplexes multiple concurrent request/response streams over a single TCP connection with header compression',
      'It disables TLS encryption completely',
      'It opens 50 separate TCP connections per image',
      'It replaces HTML with binary machine code'
    ],
    correctAnswer: 'It multiplexes multiple concurrent request/response streams over a single TCP connection with header compression',
    explanation: 'HTTP/2 eliminates application-layer head-of-line blocking and uses HPACK header compression.'
  },
  {
    topic: 'Networking',
    question: 'What is the primary purpose of a Reverse Proxy (such as Nginx) placed in front of backend servers?',
    options: [
      'Handling TLS termination, load balancing, caching, and hiding internal backend topology from clients',
      'Assigning private Wi-Fi passwords to laptops',
      'Replacing client browsers on user devices',
      'Running SQL migrations automatically'
    ],
    correctAnswer: 'Handling TLS termination, load balancing, caching, and hiding internal backend topology from clients',
    explanation: 'A reverse proxy receives client requests and routes them cleanly across backend services.'
  },
  {
    topic: 'Networking',
    question: 'How does a SYN flood DDoS attack exhaust a target server?',
    options: [
      'By sending massive numbers of TCP SYN packets without completing the final ACK, filling half-open connection queues',
      'By sending oversized HTML forms that crash CSS parsers',
      'By corrupting browser localStorage entries',
      'By forcing DNS servers to disable HTTPS'
    ],
    correctAnswer: 'By sending massive numbers of TCP SYN packets without completing the final ACK, filling half-open connection queues',
    explanation: 'SYN floods leave TCP handshakes half-open, consuming server backlog state until legitimate connections are rejected.'
  },
  {
    topic: 'Networking',
    question: 'Which command-line diagnostic tool uses incrementing IP TTL values to reveal each router hop along the path to a host?',
    options: ['traceroute (or tracert)', 'nslookup', 'netstat', 'curl'],
    correctAnswer: 'traceroute (or tracert)',
    explanation: 'traceroute sends packets with TTL=1, 2, 3... and records ICMP Time Exceeded replies from each hop.'
  },
  {
    topic: 'Networking',
    question: 'How does a Content Delivery Network (CDN) reduce latency for globally distributed users?',
    options: [
      'By caching static and edge-computed assets on geographically nearby edge servers closer to users',
      'By increasing the clock speed of the origin database CPU',
      'By converting TCP traffic into ICMP echo replies',
      'By disabling browser HTTP caching headers'
    ],
    correctAnswer: 'By caching static and edge-computed assets on geographically nearby edge servers closer to users',
    explanation: 'Serving assets from regional edge PoPs minimizes physical round-trip network distance.'
  }
];

const EXTRA_QUIZ_SETS = [
  ...require('./quizSets/html'),
  ...require('./quizSets/css'),
  ...require('./quizSets/javascript'),
  ...require('./quizSets/react'),
  ...require('./quizSets/java'),
  ...require('./quizSets/database'),
  ...require('./quizSets/networking')
];

const topicCounters = new Map();
const CURATED_QUIZ_BANK = [...BASE_CURATED_QUIZ_BANK, ...EXTRA_QUIZ_SETS].map((item) => {
  const count = (topicCounters.get(item.topic) || 0) + 1;
  topicCounters.set(item.topic, count);
  return {
    ...item,
    quizSet: Math.ceil(count / 10)
  };
});

module.exports = { CURATED_QUIZ_BANK };
