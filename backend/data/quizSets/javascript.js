module.exports = [
  // Set 3 (21-30)
  {
    topic: 'JavaScript',
    question: 'What does `Array.isArray([1, 2, 3])` return, and why is it preferred over `typeof [1, 2, 3]`?',
    options: [
      'true, because typeof returns "object" for arrays',
      'false, because arrays are primitive values',
      '"array", matching typeof',
      'undefined unless Array.prototype is extended'
    ],
    correctAnswer: 'true, because typeof returns "object" for arrays',
    explanation: 'typeof [] evaluates to "object", so Array.isArray() reliably distinguishes arrays.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the difference between `Object.keys(obj)` and `for...in` when iterating over an object?',
    options: [
      'Object.keys returns only own enumerable string keys, whereas for...in also iterates over inherited enumerable prototype properties',
      'for...in ignores all properties unless they are Symbols',
      'Object.keys includes non-enumerable properties automatically',
      'for...in iterates in guaranteed reverse insertion order'
    ],
    correctAnswer: 'Object.keys returns only own enumerable string keys, whereas for...in also iterates over inherited enumerable prototype properties',
    explanation: 'Object.keys() safely avoids inherited prototype chain properties without needing hasOwnProperty checks.'
  },
  {
    topic: 'JavaScript',
    question: 'What does the spread syntax `{ ...objA, ...objB }` perform if both objects share the key `role`?',
    options: [
      'Creates a shallow copy where objB.role overwrites objA.role',
      'Throws a TypeError on duplicate keys',
      'Deeply merges nested objects recursively',
      'Keeps objA.role and discards objB.role'
    ],
    correctAnswer: 'Creates a shallow copy where objB.role overwrites objA.role',
    explanation: 'Later properties in object spread overwrite earlier ones and copy nested references shallowly.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of `console.log(1 + "2" + 3)` in JavaScript?',
    options: ['"123"', '6', '"33"', 'NaN'],
    correctAnswer: '"123"',
    explanation: 'Left-to-right evaluation turns 1 + "2" into string "12", then "12" + 3 into "123".'
  },
  {
    topic: 'JavaScript',
    question: 'Which method converts a JSON-formatted string into a JavaScript value?',
    options: ['JSON.parse()', 'JSON.stringify()', 'Object.fromJSON()', 'JSON.decode()'],
    correctAnswer: 'JSON.parse()',
    explanation: 'JSON.parse() parses a valid JSON string into objects, arrays, or primitives.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Promise.race([p1, p2])` settle with?',
    options: [
      'The outcome (fulfilled value or rejection reason) of whichever promise settles first',
      'An array of all resolved values in completion order',
      'Only the first fulfilled promise, ignoring earlier rejections',
      'The slowest promise once all finish'
    ],
    correctAnswer: 'The outcome (fulfilled value or rejection reason) of whichever promise settles first',
    explanation: 'Promise.race adopts the state of the very first promise to resolve or reject (unlike Promise.any).'
  },
  {
    topic: 'JavaScript',
    question: 'How does `Promise.any()` differ from `Promise.race()`?',
    options: [
      'Promise.any resolves as soon as any input promise fulfills and only rejects if ALL input promises reject',
      'Promise.any rejects immediately on the first rejection',
      'Promise.any waits for every promise to settle before resolving',
      'Promise.any returns an array of status objects'
    ],
    correctAnswer: 'Promise.any resolves as soon as any input promise fulfills and only rejects if ALL input promises reject',
    explanation: 'Promise.any ignores individual rejections until one succeeds, rejecting with AggregateError only if all fail.'
  },
  {
    topic: 'JavaScript',
    question: 'Which Set method removes duplicates from an array `[1, 2, 2, 3]` concisely in ES6?',
    options: ['[...new Set([1, 2, 2, 3])]', 'Array.unique([1, 2, 2, 3])', 'Set.dedupe([1, 2, 2, 3])', '[1, 2, 2, 3].distinct()'],
    correctAnswer: '[...new Set([1, 2, 2, 3])]',
    explanation: 'A Set stores unique values only, and spreading it back into an array yields [1, 2, 3].'
  },
  {
    topic: 'JavaScript',
    question: 'What is the purpose of `event.preventDefault()` inside a DOM event listener?',
    options: [
      'Cancels the browser default action for that event (such as form page reload or link navigation)',
      'Stops the event from bubbling up to parent DOM elements',
      'Removes the event listener after one execution',
      'Deletes the target DOM element immediately'
    ],
    correctAnswer: 'Cancels the browser default action for that event (such as form page reload or link navigation)',
    explanation: 'preventDefault() stops default browser behavior, whereas stopPropagation() halts DOM bubbling.'
  },
  {
    topic: 'JavaScript',
    question: 'Which statement accurately describes `event.stopPropagation()`?',
    options: [
      'Prevents the event from bubbling up (or capturing down) to remaining ancestor/descendant listeners',
      'Prevents a form from submitting via its default action',
      'Cancels pending fetch requests inside the handler',
      'Freezes DOM rendering for the current frame'
    ],
    correctAnswer: 'Prevents the event from bubbling up (or capturing down) to remaining ancestor/descendant listeners',
    explanation: 'stopPropagation() halts further event propagation along the DOM tree.'
  },

  // Set 4 (31-40)
  {
    topic: 'JavaScript',
    question: 'What is the difference between `Function.prototype.call()` and `Function.prototype.bind()`?',
    options: [
      'call() invokes the function immediately with a given `this` context, whereas bind() returns a new bound function to invoke later',
      'bind() invokes the function immediately and call() returns a new function',
      'call() only accepts an array of arguments',
      'bind() mutates the original function permanently'
    ],
    correctAnswer: 'call() invokes the function immediately with a given `this` context, whereas bind() returns a new bound function to invoke later',
    explanation: 'call/apply invoke right away (apply takes an argument array), while bind returns a permanently bound wrapper function.'
  },
  {
    topic: 'JavaScript',
    question: 'Why does `0.1 + 0.2 === 0.3` evaluate to `false` in JavaScript?',
    options: [
      'IEEE 754 binary64 floating-point representation cannot represent 0.1 and 0.2 exactly in binary',
      'The + operator performs string concatenation on decimals',
      '=== converts floats to integers before comparing',
      'JavaScript rounds all numbers down with Math.floor'
    ],
    correctAnswer: 'IEEE 754 binary64 floating-point representation cannot represent 0.1 and 0.2 exactly in binary',
    explanation: 'In binary floating-point, 0.1 + 0.2 produces 0.30000000000000004.'
  },
  {
    topic: 'JavaScript',
    question: 'What happens if you try to reassign a `const` variable holding an object, versus mutating a property on that object?',
    options: [
      'Reassigning the variable throws a TypeError, but mutating properties on the object is allowed unless frozen',
      'Both reassigning and mutating properties throw a TypeError',
      'Reassigning succeeds silently in non-strict mode',
      'const deeply freezes all nested object properties automatically'
    ],
    correctAnswer: 'Reassigning the variable throws a TypeError, but mutating properties on the object is allowed unless frozen',
    explanation: 'const makes the variable binding constant, not the underlying object immutable.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Array.prototype.flat(Infinity)` do to a deeply nested array?',
    options: [
      'Recursively flattens nested sub-arrays of any depth into a single-level array',
      'Sorts all nested numbers in ascending order',
      'Throws a RangeError on any nested array',
      'Converts the array into a flat JSON string'
    ],
    correctAnswer: 'Recursively flattens nested sub-arrays of any depth into a single-level array',
    explanation: 'flat(depth) concatenates sub-arrays up to the specified depth; Infinity flattens arbitrarily deep nesting.'
  },
  {
    topic: 'JavaScript',
    question: 'Which built-in object allows using arbitrary objects or functions as keys while maintaining insertion order and a `.size` property?',
    options: ['Map', 'Plain Object {}', 'Array', 'WeakSet'],
    correctAnswer: 'Map',
    explanation: 'Map supports any key type (objects, primitives, functions) and exposes .size directly.'
  },
  {
    topic: 'JavaScript',
    question: 'What does the rest parameter syntax `function sum(...nums)` collect?',
    options: [
      'All remaining passed arguments into a real JavaScript Array',
      'Only the first argument as a string',
      'An array-like `arguments` object without array methods',
      'All global variables in scope'
    ],
    correctAnswer: 'All remaining passed arguments into a real JavaScript Array',
    explanation: 'Rest parameters pack trailing arguments into a genuine Array instance supporting map/reduce/filter.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of `[1, 2, 3].find(n => n > 1)`?',
    options: ['2', '[2, 3]', 'true', '1'],
    correctAnswer: '2',
    explanation: 'Array.prototype.find() returns the first element matching the predicate (or undefined if none match).'
  },
  {
    topic: 'JavaScript',
    question: 'How does `Array.prototype.slice()` differ from `Array.prototype.splice()`?',
    options: [
      'slice() returns a shallow copy without modifying the original array, whereas splice() mutates the array in place',
      'splice() never modifies the original array',
      'slice() deletes elements directly from the original array',
      'Both methods mutate the original array identically'
    ],
    correctAnswer: 'slice() returns a shallow copy without modifying the original array, whereas splice() mutates the array in place',
    explanation: 'slice() is pure/non-mutating; splice() adds/removes elements in place.'
  },
  {
    topic: 'JavaScript',
    question: 'What is "hoisting" in JavaScript for `var` declarations versus `function` declarations?',
    options: [
      'Function declarations are hoisted with their body, while `var` declarations are hoisted initialized to undefined',
      'Neither var nor function declarations are hoisted',
      'var declarations throw a ReferenceError before their line like let',
      'Arrow functions assigned to const are callable before their definition line'
    ],
    correctAnswer: 'Function declarations are hoisted with their body, while `var` declarations are hoisted initialized to undefined',
    explanation: 'Function declarations can be invoked earlier in scope, whereas var reads undefined until assignment runs.'
  },
  {
    topic: 'JavaScript',
    question: 'What does an `async` function ALWAYS return?',
    options: [
      'A Promise wrapping the returned value (or rejecting with any thrown error)',
      'The raw synchronous value directly without wrapping',
      'An EventEmitter instance',
      'A Generator iterator'
    ],
    correctAnswer: 'A Promise wrapping the returned value (or rejecting with any thrown error)',
    explanation: 'Every async function implicitly returns a Promise.'
  },

  // Set 5 (41-50)
  {
    topic: 'JavaScript',
    question: 'Why is `await` inside a `forEach` callback generally ineffective for sequential async operations?',
    options: [
      'Array.prototype.forEach ignores returned Promises and fires all callbacks synchronously without awaiting them',
      'forEach throws a SyntaxError if async is used',
      'await pauses the entire browser tab forever inside callbacks',
      'forEach reverses the array order when async is present'
    ],
    correctAnswer: 'Array.prototype.forEach ignores returned Promises and fires all callbacks synchronously without awaiting them',
    explanation: 'Use a for...of loop for sequential awaits or Promise.all(arr.map(...)) for parallel async execution.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the purpose of `Object.entries(obj)`?',
    options: [
      'Returns an array of [key, value] pairs for an object own enumerable string properties',
      'Adds new entries onto Object.prototype',
      'Counts nested properties recursively',
      'Converts a Map into a JSON string'
    ],
    correctAnswer: 'Returns an array of [key, value] pairs for an object own enumerable string properties',
    explanation: 'Object.entries() pairs cleanly with destructuring and Object.fromEntries() for object transformations.'
  },
  {
    topic: 'JavaScript',
    question: 'Which JavaScript primitive type represents arbitrary-precision integers larger than `Number.MAX_SAFE_INTEGER`?',
    options: ['BigInt', 'Long', 'Decimal', 'SafeInt'],
    correctAnswer: 'BigInt',
    explanation: 'BigInt literals (e.g. 9007199254740993n) store integers beyond 2^53 - 1 without precision loss.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Symbol()` create in JavaScript?',
    options: [
      'A guaranteed unique primitive identifier commonly used for non-colliding object property keys',
      'A mutable string alias',
      'A weak reference to a DOM node',
      'A global singleton class'
    ],
    correctAnswer: 'A guaranteed unique primitive identifier commonly used for non-colliding object property keys',
    explanation: 'Every Symbol() call returns a unique primitive value, avoiding property name collisions.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of `[10, 2, 1].sort()` without a comparator function in JavaScript?',
    options: ['[1, 10, 2]', '[1, 2, 10]', '[10, 2, 1]', 'Throws a TypeError'],
    correctAnswer: '[1, 10, 2]',
    explanation: 'Default Array.prototype.sort() converts elements to UTF-16 strings ("1", "10", "2") unless given (a, b) => a - b.'
  },
  {
    topic: 'JavaScript',
    question: 'Which ES2022 Array method accepts negative indices like `arr.at(-1)` to access the last element?',
    options: ['Array.prototype.at()', 'Array.prototype.last()', 'Array.prototype.get()', 'Array.prototype.nth()'],
    correctAnswer: 'Array.prototype.at()',
    explanation: 'arr.at(-1) cleanly retrieves the last element without writing arr[arr.length - 1].'
  },
  {
    topic: 'JavaScript',
    question: 'What is the difference between `localStorage` and `sessionStorage` in browser JavaScript?',
    options: [
      'localStorage persists across browser restarts for the origin, while sessionStorage clears when that browser tab/session closes',
      'sessionStorage is shared across all browser tabs and windows',
      'localStorage automatically sends its keys in HTTP request headers',
      'sessionStorage supports 10GB while localStorage holds 5KB'
    ],
    correctAnswer: 'localStorage persists across browser restarts for the origin, while sessionStorage clears when that browser tab/session closes',
    explanation: 'Both store string key/value pairs per origin, differing in tab-session vs persistent lifetime.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Object.seal(obj)` allow compared to `Object.freeze(obj)`?',
    options: [
      'seal() still allows modifying existing writable property values while blocking adding or deleting properties',
      'seal() allows adding new properties freely',
      'freeze() allows deleting existing properties',
      'seal() deeply freezes nested arrays automatically'
    ],
    correctAnswer: 'seal() still allows modifying existing writable property values while blocking adding or deleting properties',
    explanation: 'Object.seal prevents adding/removing keys; Object.freeze also prevents modifying existing property values.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `"use strict";` prevent inside JavaScript modules or functions?',
    options: [
      'Accidental global variables from undeclared assignments, silent assignment failures, and duplicate parameter names',
      'Using async/await syntax',
      'Creating closures inside callbacks',
      'Mutating array elements with push()'
    ],
    correctAnswer: 'Accidental global variables from undeclared assignments, silent assignment failures, and duplicate parameter names',
    explanation: 'Strict mode (enabled automatically in ES modules) catches common silent bugs by throwing errors.'
  },
  {
    topic: 'JavaScript',
    question: 'Which operator extracts nested properties cleanly with default fallback values during destructuring?',
    options: [
      'const { theme = "dark" } = userConfig;',
      'const { theme ?? "dark" } = userConfig;',
      'const { theme :| "dark" } = userConfig;',
      'const { theme || "dark" } = userConfig;'
    ],
    correctAnswer: 'const { theme = "dark" } = userConfig;',
    explanation: 'Destructuring defaults use `=` and trigger when the destructured property is strictly undefined.'
  },

  // Set 6 (51-60)
  {
    topic: 'JavaScript',
    question: 'What happens when a function recursively calls itself endlessly without a base case in JavaScript?',
    options: [
      'The JS engine throws a RangeError: Maximum call stack size exceeded',
      'The browser automatically converts recursion into a while loop',
      'It returns undefined after 10 iterations',
      'The microtask queue clears the stack silently'
    ],
    correctAnswer: 'The JS engine throws a RangeError: Maximum call stack size exceeded',
    explanation: 'Unbounded recursion exhausts the fixed call stack frame limit and throws a stack overflow RangeError.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the purpose of `Proxy` in JavaScript?',
    options: [
      'Intercepts and customizes fundamental operations (like get, set, delete) on a target object via trap handlers',
      'Forwards HTTP requests around CORS restrictions automatically',
      'Runs JavaScript code on a background CPU thread',
      'Compresses JSON payloads before fetch()'
    ],
    correctAnswer: 'Intercepts and customizes fundamental operations (like get, set, delete) on a target object via trap handlers',
    explanation: 'Proxy powers reactive frameworks (like Vue 3) and validation wrappers via get/set traps.'
  },
  {
    topic: 'JavaScript',
    question: 'Which ES2023 Array method returns a sorted copy without mutating the original array?',
    options: ['toSorted()', 'sortCopy()', 'pureSort()', 'sorted()'],
    correctAnswer: 'toSorted()',
    explanation: 'toSorted(), toReversed(), and toSpliced() provide non-mutating immutable array operations.'
  },
  {
    topic: 'JavaScript',
    question: 'In browser JavaScript, why should heavy CPU-bound computations (like image processing) be moved to a Web Worker?',
    options: [
      'Web Workers run on a separate background thread so the main UI thread stays responsive at 60fps',
      'Web Workers have direct synchronous access to modify DOM elements faster',
      'Web Workers bypass all memory limits completely',
      'Web Workers execute SQL queries directly in the browser'
    ],
    correctAnswer: 'Web Workers run on a separate background thread so the main UI thread stays responsive at 60fps',
    explanation: 'JavaScript main-thread execution blocks UI painting and user input; Web Workers offload heavy computation via postMessage.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Number.isNaN(value)` check more safely than the global `isNaN(value)`?',
    options: [
      'It returns true ONLY if the value is actually the number NaN, without coercing strings like "hello" to NaN',
      'It returns true for undefined and null',
      'It converts numeric strings like "42" into integers first',
      'It checks whether a number is infinite'
    ],
    correctAnswer: 'It returns true ONLY if the value is actually the number NaN, without coercing strings like "hello" to NaN',
    explanation: 'Global isNaN("hello") returns true due to coercion, whereas Number.isNaN("hello") accurately returns false.'
  },
  {
    topic: 'JavaScript',
    question: 'Which ES6 feature allows iterating lazily over potentially infinite sequences using `function*` and `yield`?',
    options: ['Generator functions', 'Async IIFEs', 'WeakMap iterators', 'Arrow closures'],
    correctAnswer: 'Generator functions',
    explanation: 'Generator functions pause execution at each yield and resume when .next() is called.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `fetch(url)` do when the server responds with an HTTP 404 or 500 status code?',
    options: [
      'The Promise still FULFILLS with response.ok === false, rather than rejecting',
      'The Promise automatically rejects and jumps to catch()',
      'fetch() retries the request 3 times automatically',
      'fetch() returns null instead of a Response object'
    ],
    correctAnswer: 'The Promise still FULFILLS with response.ok === false, rather than rejecting',
    explanation: 'fetch() only rejects on network/abort failures; always check response.ok or response.status.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of `Boolean([])` and `Boolean("")` in JavaScript?',
    options: ['true and false', 'false and false', 'true and true', 'false and true'],
    correctAnswer: 'true and false',
    explanation: 'All objects (including empty arrays [] and {}) are truthy, whereas empty string "" is falsy.'
  },
  {
    topic: 'JavaScript',
    question: 'Which statement accurately describes `queueMicrotask(fn)`?',
    options: [
      'Schedules fn to run in the microtask queue right after the current call stack empties and before rendering or timers',
      'Schedules fn to run after a 4ms macrotask delay like setTimeout(..., 0)',
      'Runs fn on a separate Web Worker thread',
      'Cancels pending Promise rejections'
    ],
    correctAnswer: 'Schedules fn to run in the microtask queue right after the current call stack empties and before rendering or timers',
    explanation: 'queueMicrotask directly enqueues a microtask alongside Promise callbacks.'
  },
  {
    topic: 'JavaScript',
    question: 'How does `IntersectionObserver` improve infinite scroll and lazy-loading performance over `window.onscroll`?',
    options: [
      'It asynchronously notifies only when observed elements cross visibility thresholds without triggering synchronous layout reads on every scroll pixel',
      'It disables browser scrolling while images download',
      'It converts scroll events into WebSocket frames',
      'It runs CSS keyframes on a background thread'
    ],
    correctAnswer: 'It asynchronously notifies only when observed elements cross visibility thresholds without triggering synchronous layout reads on every scroll pixel',
    explanation: 'IntersectionObserver avoids main-thread getBoundingClientRect() thrashing during scroll events.'
  },

  // Set 7 (61-70)
  {
    topic: 'JavaScript',
    question: 'What does `Array.prototype.every(fn)` return if called on an empty array `[]`?',
    options: ['true (vacuous truth)', 'false', 'undefined', 'Throws a TypeError'],
    correctAnswer: 'true (vacuous truth)',
    explanation: 'In JavaScript, [].every(predicate) returns true because no element violates the predicate.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the difference between named exports (`export function foo`) and default exports (`export default foo`) in ES Modules?',
    options: [
      'A module can have multiple named exports imported by exact name in braces, but only one default export imported under any local name',
      'Default exports cannot be functions or classes',
      'Named exports are only supported in CommonJS require()',
      'Default exports execute synchronously while named exports are async'
    ],
    correctAnswer: 'A module can have multiple named exports imported by exact name in braces, but only one default export imported under any local name',
    explanation: 'ES modules support one default export and any number of named exports.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1234.5)` produce?',
    options: ['"$1,234.50"', '"USD 1234.5"', '"1,234.50"', 'Throws an error without a third-party library'],
    correctAnswer: '"$1,234.50"',
    explanation: 'The built-in Intl API formats currencies, dates, and relative times natively per locale.'
  },
  {
    topic: 'JavaScript',
    question: 'Which native browser API provides a structured key-value object storage capable of storing gigabytes of indexed files and blobs asynchronously?',
    options: ['IndexedDB', 'sessionStorage', 'document.cookie', 'localStorage'],
    correctAnswer: 'IndexedDB',
    explanation: 'IndexedDB is an asynchronous transactional browser database supporting large structured payloads and binary blobs.'
  },
  {
    topic: 'JavaScript',
    question: 'Which method removes whitespace from both the start and end of a string without mutating the original string?',
    options: ['str.trim()', 'str.strip()', 'str.clean()', 'str.cut()'],
    correctAnswer: 'str.trim()',
    explanation: 'Strings in JavaScript are immutable; trim() returns a new string with leading/trailing whitespace removed.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `requestAnimationFrame(callback)` synchronize with in the browser?',
    options: [
      'Runs the callback right before the browser next display repaint (~60Hz/120Hz)',
      'Runs every 1000ms regardless of screen refresh rate',
      'Runs immediately inside the microtask queue',
      'Runs only when the browser tab is hidden in the background'
    ],
    correctAnswer: 'Runs the callback right before the browser next display repaint (~60Hz/120Hz)',
    explanation: 'requestAnimationFrame aligns visual updates with display vsync and pauses automatically in inactive tabs.'
  },
  {
    topic: 'JavaScript',
    question: 'What happens when you convert a `Map` or `Set` directly with `JSON.stringify(new Map([["a", 1]]))`?',
    options: [
      'It serializes as "{}" because JSON.stringify only serializes own enumerable object properties',
      'It automatically outputs "[[\"a\",1]]"',
      'It throws a TypeError immediately',
      'It outputs "Map(1)"'
    ],
    correctAnswer: 'It serializes as "{}" because JSON.stringify only serializes own enumerable object properties',
    explanation: 'Convert Map/Set via Array.from(map.entries()) or [...set] before calling JSON.stringify().'
  },
  {
    topic: 'JavaScript',
    question: 'Which JavaScript expression safely creates an array of numbers `[0, 1, 2, 3, 4]` in one line?',
    options: [
      'Array.from({ length: 5 }, (_, i) => i)',
      'new Array(5).map((_, i) => i)',
      'Array.range(0, 5)',
      '[0..4]'
    ],
    correctAnswer: 'Array.from({ length: 5 }, (_, i) => i)',
    explanation: 'new Array(5) produces sparse holes skipped by .map(), whereas Array.from() invokes the mapper for every index.'
  },
  {
    topic: 'JavaScript',
    question: 'What is "currying" in functional JavaScript?',
    options: [
      'Transforming a function taking multiple arguments f(a, b, c) into a sequence of unary functions f(a)(b)(c)',
      'Caching every previous function return value in localStorage',
      'Converting async callbacks into EventEmitters',
      'Sorting array items using a custom comparator'
    ],
    correctAnswer: 'Transforming a function taking multiple arguments f(a, b, c) into a sequence of unary functions f(a)(b)(c)',
    explanation: 'Currying enables partial application and reusable specialized function factories via closures.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Object.groupBy(items, item => item.category)` (ES2024) return?',
    options: [
      'A null-prototype object grouping array items into arrays keyed by the callback return value',
      'A sorted Set of unique categories',
      'A flattened array of category strings',
      'A SQL cursor object'
    ],
    correctAnswer: 'A null-prototype object grouping array items into arrays keyed by the callback return value',
    explanation: 'Object.groupBy() groups iterable elements cleanly without writing manual reduce() boilerplate.'
  },

  // Set 8 (71-80)
  {
    topic: 'JavaScript',
    question: 'In a `try { ... } catch (err) { ... } finally { ... }` block, when does the `finally` block execute?',
    options: [
      'Always executes after try/catch completes, even if an error was thrown or a return statement ran inside try',
      'Executes only when no error occurred',
      'Executes only if catch() rethrows the error',
      'Executes asynchronously after setTimeout'
    ],
    correctAnswer: 'Always executes after try/catch completes, even if an error was thrown or a return statement ran inside try',
    explanation: 'finally is guaranteed to run for cleanup tasks regardless of normal completion or exceptions.'
  },
  {
    topic: 'JavaScript',
    question: 'Why does `parseInt("08")` return `8` in ES5+, whereas `parseInt("10px")` returns `10`?',
    options: [
      'parseInt stops parsing at the first non-digit character and defaults to base 10 when no 0x prefix is present',
      'parseInt strips all letters everywhere in the string and parses remaining digits',
      'parseInt returns NaN whenever any letter appears in the string',
      'parseInt uses octal base 8 for any string starting with 0'
    ],
    correctAnswer: 'parseInt stops parsing at the first non-digit character and defaults to base 10 when no 0x prefix is present',
    explanation: 'Always pass explicit radix parseInt(str, 10) or use Number(str) when strict whole-string parsing is wanted.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `URLSearchParams` simplify in browser and Node.js JavaScript?',
    options: [
      'Safely parsing, reading, updating, and URL-encoding query string parameters',
      'Validating SSL/TLS certificates on HTTPS requests',
      'Compressing static CSS bundles',
      'Creating WebSocket binary frames'
    ],
    correctAnswer: 'Safely parsing, reading, updating, and URL-encoding query string parameters',
    explanation: 'new URLSearchParams(params).toString() handles proper percent-encoding and multi-value parameters.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the difference between `document.querySelector()` and `document.querySelectorAll()`?',
    options: [
      'querySelector returns the first matching Element (or null), while querySelectorAll returns a static NodeList of all matches',
      'querySelectorAll returns a live HTMLCollection that updates automatically',
      'querySelector returns an Array of all matching elements',
      'querySelectorAll only accepts ID selectors'
    ],
    correctAnswer: 'querySelector returns the first matching Element (or null), while querySelectorAll returns a static NodeList of all matches',
    explanation: 'querySelectorAll returns a static NodeList supporting .forEach() directly.'
  },
  {
    topic: 'JavaScript',
    question: 'What happens if an unhandled Promise rejection occurs in modern Node.js (v15+) or browsers?',
    options: [
      'Node.js terminates the process (by default) and browsers emit an unhandledrejection event and log an error',
      'JavaScript automatically retries the Promise once',
      'It is converted silently into undefined',
      'It blocks the garbage collector permanently'
    ],
    correctAnswer: 'Node.js terminates the process (by default) and browsers emit an unhandledrejection event and log an error',
    explanation: 'Always attach .catch() or wrap await calls in try/catch to handle asynchronous errors cleanly.'
  },
  {
    topic: 'JavaScript',
    question: 'What does the nullish coalescing assignment operator `x ??= 10` do?',
    options: [
      'Assigns 10 to x only if x is currently null or undefined',
      'Assigns 10 to x whenever x is falsy (including 0 or "")',
      'Always overwrites x with 10',
      'Compares x with 10 and returns a boolean'
    ],
    correctAnswer: 'Assigns 10 to x only if x is currently null or undefined',
    explanation: '??= is short-circuiting logical nullish assignment, preserving valid falsy values like 0 or false.'
  },
  {
    topic: 'JavaScript',
    question: 'Which statement describes `Shadow DOM` in Web Components?',
    options: [
      'Encapsulates a component internal DOM subtree and CSS styles away from the outer document styles',
      'Stores deleted DOM elements in memory for undo',
      'Replaces the React Virtual DOM inside Node.js',
      'Encrypts HTML markup before sending it over HTTP'
    ],
    correctAnswer: 'Encapsulates a component internal DOM subtree and CSS styles away from the outer document styles',
    explanation: 'Shadow DOM prevents CSS selector leakage in and out of custom web components.'
  },
  {
    topic: 'JavaScript',
    question: 'In JavaScript classes, what does prefixing a field with `#` (e.g., `#balance = 0`) enforce?',
    options: [
      'True language-level private field visibility inaccessible outside the class body',
      'A purely naming-convention hint like _balance that remains publicly readable',
      'A static class constant shared across all instances',
      'Automatic serialization inside JSON.stringify()'
    ],
    correctAnswer: 'True language-level private field visibility inaccessible outside the class body',
    explanation: 'Private class fields (#field) enforce hard encapsulation at runtime and throw SyntaxError if accessed externally.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `String.prototype.padStart(4, "0")` return when called on `"7"`?',
    options: ['"0007"', '"7000"', '"00007"', '"7"'],
    correctAnswer: '"0007"',
    explanation: 'padStart pads the beginning of a string until it reaches the target length.'
  },
  {
    topic: 'JavaScript',
    question: 'How does `MutationObserver` work in browser JavaScript?',
    options: [
      'Asynchronously invokes a callback whenever watched DOM nodes, attributes, or child lists change',
      'Tracks changes to plain JavaScript objects in Node.js',
      'Prevents users from editing HTML in DevTools',
      'Logs every network mutation request automatically'
    ],
    correctAnswer: 'Asynchronously invokes a callback whenever watched DOM nodes, attributes, or child lists change',
    explanation: 'MutationObserver batches DOM tree change records efficiently into microtask callbacks.'
  },

  // Set 9 (81-90)
  {
    topic: 'JavaScript',
    question: 'Which method creates a new object with a specified prototype object directly?',
    options: ['Object.create(proto)', 'Object.assign(proto)', 'Object.clone(proto)', 'new Object.proto()'],
    correctAnswer: 'Object.create(proto)',
    explanation: 'Object.create(proto) sets the internal [[Prototype]] of the newly created object to proto.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of `[..."hello"]` in JavaScript?',
    options: ['["h", "e", "l", "l", "o"]', '["hello"]', 'Throws a TypeError', '[104, 101, 108, 108, 111]'],
    correctAnswer: '["h", "e", "l", "l", "o"]',
    explanation: 'Strings implement the iterable protocol, so spreading into an array splits by Unicode code points.'
  },
  {
    topic: 'JavaScript',
    question: 'Why is `Array.prototype.includes(NaN)` able to find `NaN` inside `[1, NaN, 3]` while `indexOf(NaN)` returns `-1`?',
    options: [
      'includes() uses SameValueZero equality (treating NaN as equal to NaN), whereas indexOf() uses strict equality ===',
      'indexOf() skips non-integer numbers automatically',
      'includes() converts all values to strings first',
      'NaN === NaN evaluates to true in ES2020'
    ],
    correctAnswer: 'includes() uses SameValueZero equality (treating NaN as equal to NaN), whereas indexOf() uses strict equality ===',
    explanation: 'SameValueZero makes includes(), Set, and Map match NaN properly despite NaN !== NaN.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Performance.now()` provide compared to `Date.now()`?',
    options: [
      'A high-resolution monotonic timestamp in sub-millisecond floating point unaffected by system clock adjustments',
      'The user local timezone offset in minutes',
      'The server UTC epoch time synchronized over NTP',
      'CPU temperature and battery telemetry'
    ],
    correctAnswer: 'A high-resolution monotonic timestamp in sub-millisecond floating point unaffected by system clock adjustments',
    explanation: 'performance.now() measures elapsed durations accurately without NTP or clock-skew jumps.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `console.log([] == ![])` evaluate to in JavaScript?',
    options: ['true', 'false', 'Throws a TypeError', 'undefined'],
    correctAnswer: 'true',
    explanation: '![] coerces to false; comparing [] == false coerces both to 0, yielding 0 == 0 (true) — a classic reason to prefer ===.'
  },
  {
    topic: 'JavaScript',
    question: 'Which statement accurately describes ES Module dynamic `import("./chart.js")`?',
    options: [
      'Returns a Promise that resolves to the module namespace object, enabling on-demand code splitting',
      'Synchronously blocks the main thread until the module downloads',
      'Only works inside Node.js CommonJS files',
      'Executes the module in a separate browser tab'
    ],
    correctAnswer: 'Returns a Promise that resolves to the module namespace object, enabling on-demand code splitting',
    explanation: 'Dynamic import() loads modules lazily at runtime and powers bundler code splitting.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `Object.hasOwn(obj, "key")` solve compared to calling `obj.hasOwnProperty("key")` directly?',
    options: [
      'It works safely even on objects created with Object.create(null) or objects that shadow hasOwnProperty',
      'It checks inherited prototype properties as well',
      'It mutates obj to add missing keys',
      'It works on primitive numbers directly without boxing'
    ],
    correctAnswer: 'It works safely even on objects created with Object.create(null) or objects that shadow hasOwnProperty',
    explanation: 'Object.hasOwn() (ES2022) avoids crashes when an object lacks Object.prototype.'
  },
  {
    topic: 'JavaScript',
    question: 'In Node.js/browser EventTarget or EventEmitter, why must you remove listeners when unmounting long-lived subscriptions?',
    options: [
      'Retained listener closures keep referenced objects alive, causing memory leaks',
      'Having more than 2 listeners throws a fatal SyntaxError',
      'Events fire backwards unless listeners are removed',
      'CSS styles stop applying to the target element'
    ],
    correctAnswer: 'Retained listener closures keep referenced objects alive, causing memory leaks',
    explanation: 'Cleaning up event listeners with removeEventListener or AbortController prevents memory retention.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `crypto.randomUUID()` generate natively in modern browsers and Node.js?',
    options: [
      'A cryptographically strong version 4 UUID string',
      'A sequential auto-incrementing database integer',
      'A SHA-256 hash of the current timestamp',
      'An encrypted JWT access token'
    ],
    correctAnswer: 'A cryptographically strong version 4 UUID string',
    explanation: 'crypto.randomUUID() produces RFC 4122 v4 UUIDs using a CSPRNG.'
  },
  {
    topic: 'JavaScript',
    question: 'Which Array method executes a reducer from right to left (end index down to 0)?',
    options: ['reduceRight()', 'reduceReverse()', 'foldBack()', 'reduceLast()'],
    correctAnswer: 'reduceRight()',
    explanation: 'Array.prototype.reduceRight() processes elements from the last index toward index 0.'
  },

  // Set 10 (91-100)
  {
    topic: 'JavaScript',
    question: 'What is "tree shaking" in modern JavaScript bundlers like Vite or Webpack?',
    options: [
      'Static dead-code elimination that drops unused ES module exports from the final production bundle',
      'Balancing binary search trees inside V8 JIT compilation',
      'Minifying CSS class names alphabetically',
      'Removing comments from JSON files at runtime'
    ],
    correctAnswer: 'Static dead-code elimination that drops unused ES module exports from the final production bundle',
    explanation: 'ES module static import/export structure lets bundlers strip unreachable exports.'
  },
  {
    topic: 'JavaScript',
    question: 'What does `new TextEncoder().encode("abc")` return?',
    options: [
      'A Uint8Array of UTF-8 encoded bytes',
      'A Base64 string',
      'A JSON object mapping characters to indices',
      'A Blob containing HTML markup'
    ],
    correctAnswer: 'A Uint8Array of UTF-8 encoded bytes',
    explanation: 'TextEncoder converts JavaScript strings into UTF-8 byte arrays (Uint8Array).'
  },
  {
    topic: 'JavaScript',
    question: 'What happens if you modify an array inside a `for...of` loop by pushing items onto the end while iterating?',
    options: [
      'The iterator continues visiting newly pushed elements (potentially looping infinitely if pushed every iteration)',
      'for...of iterates over a snapshot copy created at loop start',
      'JavaScript throws a ConcurrentModificationError immediately',
      'Pushing inside for...of silently does nothing'
    ],
    correctAnswer: 'The iterator continues visiting newly pushed elements (potentially looping infinitely if pushed every iteration)',
    explanation: 'Array @@iterator tracks the live index against current array length on each step.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the purpose of `FinalizationRegistry` in JavaScript?',
    options: [
      'Registers a cleanup callback that may run after a tracked target object has been garbage collected',
      'Forces immediate synchronous garbage collection of an object',
      'Prevents an object from ever being garbage collected',
      'Seals all properties on a class instance'
    ],
    correctAnswer: 'Registers a cleanup callback that may run after a tracked target object has been garbage collected',
    explanation: 'FinalizationRegistry lets libraries release external resources once a JS wrapper object is reclaimed.'
  },
  {
    topic: 'JavaScript',
    question: 'Which statement accurately describes `for await...of`?',
    options: [
      'Iterates asynchronously over an async iterable (such as streamed chunks or async generators), awaiting each yielded value',
      'Runs all loop iterations in parallel across worker threads',
      'Turns synchronous arrays into Promises automatically without an async function',
      'Replaces Promise.all() for concurrent HTTP calls'
    ],
    correctAnswer: 'Iterates asynchronously over an async iterable (such as streamed chunks or async generators), awaiting each yielded value',
    explanation: 'for await...of consumes Symbol.asyncIterator sources such as ReadableStreams and async generators.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the output of `"hello".replace("l", "x")` versus `"hello".replaceAll("l", "x")`?',
    options: [
      '"hexlo" and "hexxo"',
      '"hexxo" and "hexxo"',
      '"hexlo" and "hexlo"',
      'replaceAll throws unless passed a RegExp'
    ],
    correctAnswer: '"hexlo" and "hexxo"',
    explanation: 'replace() with a string replaces only the first occurrence, whereas replaceAll() replaces every match.'
  },
  {
    topic: 'JavaScript',
    question: 'Why does `JSON.stringify({ a: undefined, b: () => {}, c: 42 })` output `{"c":42}`?',
    options: [
      'JSON.stringify omits object properties whose values are undefined, functions, or Symbols',
      'JSON.stringify throws a TypeError on functions unless omitted manually',
      'Only numeric properties are kept by JSON.stringify',
      'a and b are moved to a prototype property'
    ],
    correctAnswer: 'JSON.stringify omits object properties whose values are undefined, functions, or Symbols',
    explanation: 'Properties with undefined, function, or symbol values are skipped during JSON serialization of objects.'
  },
  {
    topic: 'JavaScript',
    question: 'What is "tail call" recursion, and why do developers often rewrite deep recursion into an iterative loop in V8/Chrome?',
    options: [
      'Most JS engines including V8 do not implement Proper Tail Calls, so deep recursion can still overflow the call stack',
      'Iterative loops are disallowed in strict mode',
      'Recursion cannot return objects in JavaScript',
      'Tail calls execute on the macrotask queue'
    ],
    correctAnswer: 'Most JS engines including V8 do not implement Proper Tail Calls, so deep recursion can still overflow the call stack',
    explanation: 'Converting deep recursion to iteration guarantees O(1) stack space across all JavaScript engines.'
  },
  {
    topic: 'JavaScript',
    question: 'Which method checks whether a string starts with a specified substring at a given position?',
    options: ['str.startsWith()', 'str.beginsWith()', 'str.hasPrefix()', 'str.matchStart()'],
    correctAnswer: 'str.startsWith()',
    explanation: 'startsWith(searchString, position) returns a boolean cleanly without regex overhead.'
  },
  {
    topic: 'JavaScript',
    question: 'In a JavaScript Promise chain, what happens if `.then()` does NOT return a value or Promise?',
    options: [
      'The next `.then()` receives `undefined` as its argument and still runs immediately',
      'The Promise chain pauses indefinitely',
      'The Promise chain automatically rejects',
      'The original resolved value is forwarded unchanged'
    ],
    correctAnswer: 'The next `.then()` receives `undefined` as its argument and still runs immediately',
    explanation: 'Every .then() handler resolves the derived Promise with its return value (undefined if omitted).'
  }
];
