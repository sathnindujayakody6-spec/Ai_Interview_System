module.exports = [
  // Set 3 (21-30)
  {
    topic: 'CSS',
    question: 'Which CSS Grid property sets the space between both rows and columns at once?',
    options: ['gap', 'margin', 'padding', 'grid-spacing'],
    correctAnswer: 'gap',
    explanation: 'gap (shorthand for row-gap and column-gap) defines gutters between Grid and Flexbox tracks.'
  },
  {
    topic: 'CSS',
    question: 'What happens to vertical margins when two adjacent block-level elements touch in normal flow?',
    options: [
      'Their top and bottom margins collapse into a single margin equal to the larger of the two',
      'Their margins always add together even in normal block flow',
      'The top element margin is completely ignored',
      'Both margins convert into padding automatically'
    ],
    correctAnswer: 'Their top and bottom margins collapse into a single margin equal to the larger of the two',
    explanation: 'Adjacent vertical margins in normal block flow collapse to max(marginA, marginB).'
  },
  {
    topic: 'CSS',
    question: 'Which CSS selector targets only direct children of a .card element, excluding deeper nested descendants?',
    options: ['.card > p', '.card p', '.card + p', '.card ~ p'],
    correctAnswer: '.card > p',
    explanation: 'The child combinator (>) matches only immediate child elements.'
  },
  {
    topic: 'CSS',
    question: 'What is the difference between display: none and visibility: hidden?',
    options: [
      'display: none removes the element from layout flow, whereas visibility: hidden hides it visually while keeping its layout space',
      'visibility: hidden removes the element from the DOM completely',
      'display: none preserves the element bounding box space',
      'Both behave identically in layout and accessibility trees'
    ],
    correctAnswer: 'display: none removes the element from layout flow, whereas visibility: hidden hides it visually while keeping its layout space',
    explanation: 'visibility: hidden makes an element invisible without collapsing the space it occupies.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property controls how text overflows a fixed-width single-line container when paired with overflow: hidden and white-space: nowrap?',
    options: ['text-overflow: ellipsis', 'word-break: ellipsis', 'line-clamp: 1', 'overflow-wrap: clip'],
    correctAnswer: 'text-overflow: ellipsis',
    explanation: 'text-overflow: ellipsis renders "..." when clipped inline text overflows its box.'
  },
  {
    topic: 'CSS',
    question: 'Which pseudo-class selects every odd-numbered row in a table (1st, 3rd, 5th...)?',
    options: ['tr:nth-child(odd)', 'tr:nth-of-row(1)', 'tr:odd-child', 'tr:every(2n)'],
    correctAnswer: 'tr:nth-child(odd)',
    explanation: ':nth-child(odd) or :nth-child(2n+1) matches elements at odd sibling positions.'
  },
  {
    topic: 'CSS',
    question: 'In CSS Flexbox, what does flex: 1 0 0% (or flex: 1) instruct items to do?',
    options: [
      'Grow equally to share available main-axis space starting from a zero flex-basis',
      'Prevent the item from growing or shrinking',
      'Force the item onto a new wrapped row',
      'Set the item width to 1px permanently'
    ],
    correctAnswer: 'Grow equally to share available main-axis space starting from a zero flex-basis',
    explanation: 'flex: 1 sets flex-grow: 1, flex-shrink: 1, and flex-basis: 0% so items distribute space evenly.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property prevents an element and its children from receiving mouse clicks or hover pointer events?',
    options: ['pointer-events: none', 'cursor: disabled', 'user-select: none', 'touch-action: off'],
    correctAnswer: 'pointer-events: none',
    explanation: 'pointer-events: none allows mouse events to pass through the element to elements underneath.'
  },
  {
    topic: 'CSS',
    question: 'What does the CSS universal selector * match?',
    options: [
      'Every element in the document with zero specificity contribution',
      'Only root <html> and <body> elements',
      'Only elements with inline styles',
      'Every element with higher specificity than an ID selector'
    ],
    correctAnswer: 'Every element in the document with zero specificity contribution',
    explanation: 'The universal selector (*) matches all elements and adds (0, 0, 0) specificity.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS feature lets you style an element based on whether it contains a specific child selector (e.g. .card:has(img))?',
    options: [':has()', ':contains()', ':parent()', ':where()'],
    correctAnswer: ':has()',
    explanation: 'The relational :has() pseudo-class acts as a parent/sibling selector in modern CSS.'
  },

  // Set 4 (31-40)
  {
    topic: 'CSS',
    question: 'How do :where() and :is() pseudo-classes differ in CSS specificity?',
    options: [
      ':where() always has 0 specificity, whereas :is() takes the specificity of its most specific argument',
      ':is() always has 0 specificity and :where() has ID specificity',
      'Both always add (0, 1, 0) specificity',
      ':where() only works inside @media queries'
    ],
    correctAnswer: ':where() always has 0 specificity, whereas :is() takes the specificity of its most specific argument',
    explanation: ':where() is ideal for low-specificity defaults that are easy to override later.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property defines the aspect ratio of a box automatically when only one dimension (width or height) is set?',
    options: ['aspect-ratio', 'object-fit', 'ratio-box', 'intrinsic-size'],
    correctAnswer: 'aspect-ratio',
    explanation: 'aspect-ratio: 16 / 9 maintains proportional sizing as width or height scales.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS rule imports styles only for screens at least 768px wide?',
    options: [
      '@media (min-width: 768px)',
      '@media (max-width: 768px)',
      '@media (width < 768px)',
      '@screen min 768px'
    ],
    correctAnswer: '@media (min-width: 768px)',
    explanation: 'min-width: 768px applies styles when the viewport width is 768px or greater (mobile-first breakpoint).'
  },
  {
    topic: 'CSS',
    question: 'What does user-select: none do in CSS?',
    options: [
      'Prevents the user from highlighting or selecting text inside the element',
      'Removes focus outlines from form inputs',
      'Disables form <select> dropdown menus',
      'Blocks keyboard Tab navigation'
    ],
    correctAnswer: 'Prevents the user from highlighting or selecting text inside the element',
    explanation: 'user-select: none disables text selection on UI controls like buttons or drag handles.'
  },
  {
    topic: 'CSS',
    question: 'In CSS Grid, what does the fr unit represent?',
    options: [
      'A fraction of the remaining available space in the grid container',
      'A fixed percentage of the browser viewport height',
      'The font-relative height of the root element',
      'A physical frame-rate timing unit'
    ],
    correctAnswer: 'A fraction of the remaining available space in the grid container',
    explanation: 'fr units distribute leftover track space after fixed tracks and gaps are allocated.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property smoothly animates property changes when a state like :hover changes?',
    options: ['transition', '@keyframes', 'will-change', 'transform-style'],
    correctAnswer: 'transition',
    explanation: 'transition interpolates between old and new CSS values over a specified duration and timing function.'
  },
  {
    topic: 'CSS',
    question: 'What does isolation: isolate do on a container element?',
    options: [
      'Creates a new stacking context so child z-index and mix-blend-mode values stay contained inside it',
      'Detaches the element from the parent grid layout',
      'Prevents CSS variables from inheriting into children',
      'Sandboxes embedded scripts inside the container'
    ],
    correctAnswer: 'Creates a new stacking context so child z-index and mix-blend-mode values stay contained inside it',
    explanation: 'isolation: isolate cleanly establishes a new stacking context without altering positioning or opacity.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS sibling combinator selects only the immediately following sibling element?',
    options: ['+', '~', '>', '::'],
    correctAnswer: '+',
    explanation: 'A + B matches B only if it immediately follows A with the same parent; A ~ B matches all following siblings.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property prevents text inside an element from wrapping onto multiple lines?',
    options: ['white-space: nowrap', 'word-wrap: none', 'text-wrap: fixed', 'line-break: strict'],
    correctAnswer: 'white-space: nowrap',
    explanation: 'white-space: nowrap keeps inline text on a single line until an explicit <br> is encountered.'
  },
  {
    topic: 'CSS',
    question: 'What is the purpose of @layer in modern CSS?',
    options: [
      'Defines explicit cascade layers so layer order overrides selector specificity conflicts predictably',
      'Creates 3D hardware-accelerated GPU layers',
      'Splits CSS files into separate HTTP/2 packets',
      'Replaces CSS Grid z-index ordering'
    ],
    correctAnswer: 'Defines explicit cascade layers so layer order overrides selector specificity conflicts predictably',
    explanation: 'CSS Cascade Layers (@layer base, components, utilities) make override precedence deterministic.'
  },

  // Set 5 (41-50)
  {
    topic: 'CSS',
    question: 'Which CSS property controls how background images scale to cover an entire container without leaving empty gaps?',
    options: ['background-size: cover', 'background-size: contain', 'background-repeat: stretch', 'object-fit: cover'],
    correctAnswer: 'background-size: cover',
    explanation: 'background-size: cover scales the background image proportionally so it fills the entire box, cropping excess edges.'
  },
  {
    topic: 'CSS',
    question: 'What does overscroll-behavior: contain prevent inside a scrollable modal or sidebar?',
    options: [
      'Prevents scroll chaining from scrolling the underlying page body once the container hits its scroll boundary',
      'Disables all scrolling inside the modal',
      'Hides the browser scrollbar completely',
      'Forces smooth inertial scrolling on desktop browsers'
    ],
    correctAnswer: 'Prevents scroll chaining from scrolling the underlying page body once the container hits its scroll boundary',
    explanation: 'overscroll-behavior: contain stops scroll events from bubbling out to ancestor scroll containers.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS unit equals 1% of the dynamic viewport height, accounting for mobile browser toolbars expanding or collapsing?',
    options: ['dvh', 'vh', 'vmin', 'svh'],
    correctAnswer: 'dvh',
    explanation: 'dvh dynamically adjusts as mobile browser address bars appear or retract, avoiding clipped layouts.'
  },
  {
    topic: 'CSS',
    question: 'What is the effect of align-content versus align-items in a Flexbox container?',
    options: [
      'align-items aligns items within a single flex line, whereas align-content distributes multiple wrapped flex lines',
      'align-content only works on non-wrapping single-row flex containers',
      'align-items aligns along the main axis',
      'They are exact aliases for the same property'
    ],
    correctAnswer: 'align-items aligns items within a single flex line, whereas align-content distributes multiple wrapped flex lines',
    explanation: 'align-content only takes effect when flex-wrap creates multiple lines along the cross axis.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property creates a frosted-glass blur effect on the area behind a semi-transparent element?',
    options: ['backdrop-filter: blur(12px)', 'filter: blur(12px)', 'box-shadow: blur(12px)', 'opacity-blur: 12px'],
    correctAnswer: 'backdrop-filter: blur(12px)',
    explanation: 'backdrop-filter applies graphical filters to whatever is rendered behind the element.'
  },
  {
    topic: 'CSS',
    question: 'Which attribute selector matches <a> links whose href starts with "https://"?',
    options: ['a[href^="https://"]', 'a[href$="https://"]', 'a[href*="https://"]', 'a[href~="https://"]'],
    correctAnswer: 'a[href^="https://"]',
    explanation: 'The ^= operator checks prefix matches, $= checks suffixes, and *= checks substrings.'
  },
  {
    topic: 'CSS',
    question: 'What happens when a flex item has min-width: auto (the default) and contains a very long unbroken string or wide <pre> block?',
    options: [
      'The flex item refuses to shrink below its minimum content width and may overflow its container',
      'The flex container automatically sets overflow: hidden',
      'The browser splits the flex item into two rows automatically',
      'flex-shrink: 1 overrides min-width: auto automatically'
    ],
    correctAnswer: 'The flex item refuses to shrink below its minimum content width and may overflow its container',
    explanation: 'Setting min-width: 0 on the flex item allows it to shrink below its intrinsic content width.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property sets the point around which a 2D or 3D transform (such as rotate or scale) pivots?',
    options: ['transform-origin', 'perspective-origin', 'pivot-point', 'anchor-point'],
    correctAnswer: 'transform-origin',
    explanation: 'transform-origin defaults to 50% 50% (center) and can be moved to corners or custom coordinates.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS pseudo-class matches an element when a user clicks or holds down the pointer on it?',
    options: [':active', ':focus', ':visited', ':checked'],
    correctAnswer: ':active',
    explanation: ':active applies during the moment an element is being activated by pointer press or keyboard Enter/Space.'
  },
  {
    topic: 'CSS',
    question: 'Why does the CSS rule `outline: none` on :focus without a replacement style hurt accessibility?',
    options: [
      'Keyboard-only users can no longer see which button, link, or input currently has focus',
      'It disables form submission on Enter key press',
      'It prevents screen readers from reading placeholder text',
      'It disables CSS hover transitions across the page'
    ],
    correctAnswer: 'Keyboard-only users can no longer see which button, link, or input currently has focus',
    explanation: 'Visible focus indicators (such as :focus-visible rings) are essential for keyboard navigation accessibility.'
  },

  // Set 6 (51-60)
  {
    topic: 'CSS',
    question: 'Which CSS property allows breaking an overly long unbroken URL across lines only when necessary to prevent overflow?',
    options: ['overflow-wrap: anywhere', 'white-space: pre', 'text-align: justify', 'letter-spacing: normal'],
    correctAnswer: 'overflow-wrap: anywhere',
    explanation: 'overflow-wrap: anywhere (or break-word) wraps unbreakable strings before they overflow their container.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS Grid function specifies a minimum and maximum size constraint for a grid track?',
    options: ['minmax(200px, 1fr)', 'clamp(200px, 1fr)', 'range(200px, 1fr)', 'bound(200px, 1fr)'],
    correctAnswer: 'minmax(200px, 1fr)',
    explanation: 'minmax(min, max) defines flexible grid track bounds that never shrink below min or exceed max.'
  },
  {
    topic: 'CSS',
    question: 'What is the difference between auto-fill and auto-fit inside CSS Grid repeat()?',
    options: [
      'auto-fit collapses empty trailing tracks to 0 so existing items expand, while auto-fill preserves empty track space',
      'auto-fill always creates exactly 12 columns regardless of width',
      'auto-fit only works with grid-template-rows',
      'There is no difference when fewer items exist than available columns'
    ],
    correctAnswer: 'auto-fit collapses empty trailing tracks to 0 so existing items expand, while auto-fill preserves empty track space',
    explanation: 'When items do not fill a full row, auto-fit stretches existing tracks while auto-fill leaves empty column slots.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property creates a smooth scrolling animation when navigating to an anchor #section link?',
    options: ['scroll-behavior: smooth', 'scroll-snap-type: y', 'overflow-scrolling: smooth', 'transition: scroll 0.3s'],
    correctAnswer: 'scroll-behavior: smooth',
    explanation: 'scroll-behavior: smooth on html or a scroll container animates programmatic and fragment jumps.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property restricts where a fixed or sticky header overlaps anchored jump targets when scrolling to #id?',
    options: ['scroll-margin-top', 'margin-top', 'top-offset', 'z-index'],
    correctAnswer: 'scroll-margin-top',
    explanation: 'scroll-margin-top adds breathing room above a target element so sticky navbars do not cover it.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS pseudo-class matches an input element whose value fails HTML5 validation constraints?',
    options: [':invalid', ':error', ':mismatch', ':broken'],
    correctAnswer: ':invalid',
    explanation: ':invalid (and :user-invalid) lets CSS style inputs that fail required, type, or pattern checks.'
  },
  {
    topic: 'CSS',
    question: 'What does accent-color in CSS customize?',
    options: [
      'The highlight color of native form controls like checkboxes, radio buttons, and range sliders',
      'The browser address bar color on desktop Chrome',
      'The default underline color of every hyperlink',
      'The SVG fill color of all inline icons'
    ],
    correctAnswer: 'The highlight color of native form controls like checkboxes, radio buttons, and range sliders',
    explanation: 'accent-color themes native checkboxes, radios, progress bars, and sliders with one declaration.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property clips an element into a custom geometric polygon, circle, or ellipse shape?',
    options: ['clip-path', 'mask-shape', 'border-clip', 'crop-box'],
    correctAnswer: 'clip-path',
    explanation: 'clip-path hides portions of an element outside a defined geometric region.'
  },
  {
    topic: 'CSS',
    question: 'What does `display: contents` do to a wrapper element in CSS layout?',
    options: [
      'Causes the wrapper element not to generate a layout box so its children participate directly in the parent Grid or Flex layout',
      'Centers all text content vertically inside the wrapper',
      'Hides the wrapper and all of its children from the screen',
      'Turns the element into an inline-block container'
    ],
    correctAnswer: 'Causes the wrapper element not to generate a layout box so its children participate directly in the parent Grid or Flex layout',
    explanation: 'display: contents promotes child nodes directly into the ancestor layout formatting context.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property controls how table column widths are computed so wide cell text does not expand columns unpredictably?',
    options: ['table-layout: fixed', 'table-fit: strict', 'border-collapse: collapse', 'column-width: locked'],
    correctAnswer: 'table-layout: fixed',
    explanation: 'table-layout: fixed sizes columns based on the table and first-row column widths rather than scanning all rows.'
  },

  // Set 7 (61-70)
  {
    topic: 'CSS',
    question: 'Which CSS property aligns an individual grid or flex item differently from its siblings along the cross axis?',
    options: ['align-self', 'justify-content', 'place-items', 'flex-basis'],
    correctAnswer: 'align-self',
    explanation: 'align-self overrides the container align-items setting for a single child item.'
  },
  {
    topic: 'CSS',
    question: 'What does `place-items: center` do inside a `display: grid` container?',
    options: [
      'Centers grid items both vertically (align-items) and horizontally (justify-items) within their grid cells',
      'Centers only the first child element horizontally',
      'Sets grid-template-columns to 1fr automatically',
      'Centers the entire grid container inside the browser window'
    ],
    correctAnswer: 'Centers grid items both vertically (align-items) and horizontally (justify-items) within their grid cells',
    explanation: 'place-items is shorthand for align-items and justify-items in CSS Grid.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property prevents an image or video from having its layout shift before loading when width/height attributes are set?',
    options: ['Reserving intrinsic aspect ratio from width/height before paint', 'Setting z-index: 10', 'Using float: left', 'Adding display: inline'],
    correctAnswer: 'Reserving intrinsic aspect ratio from width/height before paint',
    explanation: 'Modern browsers compute aspect-ratio from HTML width/height attributes combined with height: auto to prevent CLS.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS function blends two colors together in a chosen color space (e.g. srgb or oklch)?',
    options: ['color-mix()', 'rgba-blend()', 'mix-color()', 'tint()'],
    correctAnswer: 'color-mix()',
    explanation: 'color-mix(in srgb, #6366f1 70%, white) mixes colors dynamically in native CSS.'
  },
  {
    topic: 'CSS',
    question: 'What is the purpose of CSS Container Queries (`@container`) compared to `@media` queries?',
    options: [
      'Styles adapt based on the size of a parent container component rather than the full browser viewport',
      'Styles only apply inside Docker containers',
      'Styles execute asynchronously after JavaScript hydration',
      'Styles apply exclusively to <table> elements'
    ],
    correctAnswer: 'Styles adapt based on the size of a parent container component rather than the full browser viewport',
    explanation: '@container queries enable reusable components to adapt to whatever sidebar or grid slot they occupy.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property lets an image inside a box align its focal crop to the top edge when using object-fit: cover?',
    options: ['object-position: top', 'background-position: top', 'vertical-align: top', 'crop-align: top'],
    correctAnswer: 'object-position: top',
    explanation: 'object-position controls alignment of replaced media (<img>, <video>) inside its content box.'
  },
  {
    topic: 'CSS',
    question: 'What does `border-collapse: collapse` do on an HTML <table>?',
    options: [
      'Merges adjacent cell borders into a single shared border instead of double-spaced borders',
      'Hides all table borders automatically',
      'Collapses empty table rows to zero height',
      'Converts the table into a flexbox layout'
    ],
    correctAnswer: 'Merges adjacent cell borders into a single shared border instead of double-spaced borders',
    explanation: 'border-collapse: collapse removes default cell spacing so adjacent borders share a single line.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property ensures numbers in a live timer or scoreboard keep fixed character widths so digits do not jitter?',
    options: ['font-variant-numeric: tabular-nums', 'font-stretch: condensed', 'letter-spacing: 2px', 'text-rendering: geometricPrecision'],
    correctAnswer: 'font-variant-numeric: tabular-nums',
    explanation: 'tabular-nums gives every digit equal horizontal advance width, preventing timer wobble.'
  },
  {
    topic: 'CSS',
    question: 'What does `animation-fill-mode: forwards` do after a CSS `@keyframes` animation completes?',
    options: [
      'Retains the final keyframe computed styles instead of snapping back to the element initial styles',
      'Reverses the animation direction continuously',
      'Delays animation start until mouse hover',
      'Runs the animation infinitely'
    ],
    correctAnswer: 'Retains the final keyframe computed styles instead of snapping back to the element initial styles',
    explanation: 'animation-fill-mode: forwards keeps the 100% keyframe styles applied once the animation ends.'
  },
  {
    topic: 'CSS',
    question: 'Why is `will-change: transform` meant to be applied sparingly rather than to hundreds of elements permanently?',
    options: [
      'Promoting too many elements to separate GPU compositor layers consumes excessive graphics memory',
      'It disables CSS transitions on all descendant elements',
      'It forces the browser to re-download webfonts',
      'It breaks CSS Grid track sizing'
    ],
    correctAnswer: 'Promoting too many elements to separate GPU compositor layers consumes excessive graphics memory',
    explanation: 'Overusing will-change wastes VRAM and can degrade performance rather than improve it.'
  },

  // Set 8 (71-80)
  {
    topic: 'CSS',
    question: 'Which CSS property specifies whether an element box acts as a positioning anchor for `position: absolute` children?',
    options: ['Any position value other than static (such as relative, absolute, fixed, or sticky)', 'Only position: fixed', 'display: block', 'float: left'],
    correctAnswer: 'Any position value other than static (such as relative, absolute, fixed, or sticky)',
    explanation: 'An absolutely positioned element resolves against its nearest positioned (non-static) ancestor.'
  },
  {
    topic: 'CSS',
    question: 'What does `inset: 0` represent in modern CSS?',
    options: [
      'Shorthand setting top: 0, right: 0, bottom: 0, and left: 0 simultaneously',
      'Sets padding to 0 on all four sides',
      'Adds an inner box-shadow around the element',
      'Resets margin-inline to auto'
    ],
    correctAnswer: 'Shorthand setting top: 0, right: 0, bottom: 0, and left: 0 simultaneously',
    explanation: 'inset: 0 cleanly stretches positioned overlays to cover all four edges of their containing block.'
  },
  {
    topic: 'CSS',
    question: 'Which logical CSS properties adapt automatically between left-to-right and right-to-left writing modes?',
    options: ['margin-inline and padding-block', 'margin-left and margin-right', 'top and bottom', 'float-left and clear-right'],
    correctAnswer: 'margin-inline and padding-block',
    explanation: 'Logical properties (inline/block) respect writing-mode and text directionality automatically.'
  },
  {
    topic: 'CSS',
    question: 'What does `text-wrap: balance` help achieve on multi-line headings?',
    options: [
      'Distributes words more evenly across lines so the final line does not contain a lonely orphan word',
      'Justifies text by stretching word spacing edge-to-edge',
      'Truncates headings cleanly at 2 lines',
      'Centers text vertically inside flex containers'
    ],
    correctAnswer: 'Distributes words more evenly across lines so the final line does not contain a lonely orphan word',
    explanation: 'text-wrap: balance computes balanced line widths for short headings and captions.'
  },
  {
    topic: 'CSS',
    question: 'Which pseudo-element styles the translucent dimmed layer behind an open native `<dialog>` opened with `showModal()`?',
    options: ['dialog::backdrop', 'dialog::before', 'dialog::overlay', 'dialog::shadow'],
    correctAnswer: 'dialog::backdrop',
    explanation: '::backdrop styles the full-viewport backdrop rendered beneath top-layer modal dialogs.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property defines the gap or space inside an element border around its inner content?',
    options: ['padding', 'margin', 'outline-offset', 'border-spacing'],
    correctAnswer: 'padding',
    explanation: 'Padding sits inside the border around the content box, whereas margin sits outside the border.'
  },
  {
    topic: 'CSS',
    question: 'How does `outline` differ from `border` in the CSS box model?',
    options: [
      'outline is drawn outside the border edge without taking up layout space or shifting element dimensions',
      'outline increases total box width even under box-sizing: border-box',
      'outline can only be styled on table cells',
      'border cannot have rounded corners whereas outline always does'
    ],
    correctAnswer: 'outline is drawn outside the border edge without taking up layout space or shifting element dimensions',
    explanation: 'Because outline does not affect box geometry, focus outlines never cause layout jumps.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS Grid property lets items automatically fill earlier sparse gaps left by large spanning cards?',
    options: ['grid-auto-flow: dense', 'grid-auto-flow: compact', 'grid-wrap: tight', 'align-tracks: pack'],
    correctAnswer: 'grid-auto-flow: dense',
    explanation: 'dense packing backfills smaller grid items into open holes left by larger spanning cells.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS pseudo-class targets the root element of the document (usually <html> in HTML)?',
    options: [':root', ':host', ':document', ':base'],
    correctAnswer: ':root',
    explanation: ':root matches the document root with (0, 1, 0) specificity and is commonly used to declare global CSS variables.'
  },
  {
    topic: 'CSS',
    question: 'What does `scrollbar-gutter: stable` prevent when dynamic content toggles a vertical scrollbar?',
    options: [
      'Horizontal layout shift caused by the scrollbar appearing and disappearing',
      'Mouse wheel scrolling inside nested iframes',
      'Sticky headers from detaching on Safari',
      'Text selection across fixed sidebars'
    ],
    correctAnswer: 'Horizontal layout shift caused by the scrollbar appearing and disappearing',
    explanation: 'scrollbar-gutter: stable reserves scrollbar space consistently so page width does not jump.'
  },

  // Set 9 (81-90)
  {
    topic: 'CSS',
    question: 'Which CSS property controls whether a box expands beyond its grid/flex container or scrolls horizontally?',
    options: ['overflow-x: auto', 'scroll-snap-align: start', 'flex-wrap: nowrap', 'text-indent: 0'],
    correctAnswer: 'overflow-x: auto',
    explanation: 'overflow-x: auto shows a horizontal scrollbar only when content exceeds the horizontal container bounds.'
  },
  {
    topic: 'CSS',
    question: 'What is the purpose of `scroll-snap-type: x mandatory` on a horizontal carousel?',
    options: [
      'Snaps the scroll position cleanly to designated child snap points after scrolling finishes',
      'Disables touch swipe gestures on mobile',
      'Automatically plays carousel slides every 3 seconds',
      'Mirrors scroll direction from vertical to horizontal'
    ],
    correctAnswer: 'Snaps the scroll position cleanly to designated child snap points after scrolling finishes',
    explanation: 'CSS Scroll Snap creates smooth native carousels without heavy JavaScript scroll listeners.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS selector matches any <input> element that is currently disabled?',
    options: ['input:disabled', 'input[enabled="false"]', 'input:inactive', 'input::disabled'],
    correctAnswer: 'input:disabled',
    explanation: ':disabled targets form controls with the disabled boolean attribute.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property creates a multi-column newspaper-style text layout automatically across N columns?',
    options: ['column-count', 'grid-columns', 'flex-columns', 'text-columns'],
    correctAnswer: 'column-count',
    explanation: 'CSS Multi-column Layout uses column-count and column-gap to flow text across columns.'
  },
  {
    topic: 'CSS',
    question: 'What does `currentColor` resolve to when used as a CSS color value (e.g. `border-color: currentColor`)?',
    options: [
      'The element computed `color` property value',
      'The parent background-color value',
      'The browser default link blue color',
      'Always pure black #000000'
    ],
    correctAnswer: 'The element computed `color` property value',
    explanation: 'currentColor acts as a built-in variable referencing the element active text color.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS function lets you perform mixed-unit arithmetic such as `width: calc(100% - 2rem)`?',
    options: ['calc()', 'math()', 'eval()', 'unit()'],
    correctAnswer: 'calc()',
    explanation: 'calc() evaluates arithmetic expressions mixing percentages, rem, px, and viewport units at runtime.'
  },
  {
    topic: 'CSS',
    question: 'What happens if you omit spaces around `+` or `-` inside CSS `calc(100%-20px)`?',
    options: [
      'The declaration becomes invalid and is ignored by the browser CSS parser',
      'CSS automatically inserts spaces during parsing',
      'It multiplies the two numbers instead',
      'It converts 20px into 20%'
    ],
    correctAnswer: 'The declaration becomes invalid and is ignored by the browser CSS parser',
    explanation: 'In CSS calc(), + and - operators must be surrounded by whitespace to distinguish them from signed values.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property sets the blend mode between an element and the backdrop behind it (e.g. `multiply` or `screen`)?',
    options: ['mix-blend-mode', 'background-blend-mode', 'composite-mode', 'layer-blend'],
    correctAnswer: 'mix-blend-mode',
    explanation: 'mix-blend-mode blends the entire element pixels with underlying content.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS pseudo-class matches a checkbox or radio button when it is toggled on?',
    options: [':checked', ':selected', ':on', ':active'],
    correctAnswer: ':checked',
    explanation: ':checked matches checked radio buttons, checkboxes, and selected <option> elements.'
  },
  {
    topic: 'CSS',
    question: 'Why does `line-height: 1.5` (unitless) generally behave better than `line-height: 24px` or `150%` when inherited?',
    options: [
      'Unitless line-height inherits as a multiplier so nested headings scale proportionally with their own font-size',
      'Unitless line-height disables vertical padding',
      'Percentage line-height is unsupported in Flexbox',
      'Pixel line-height cannot be animated'
    ],
    correctAnswer: 'Unitless line-height inherits as a multiplier so nested headings scale proportionally with their own font-size',
    explanation: 'A percentage or px line-height passes down the computed px value, whereas a unitless factor scales per child font-size.'
  },

  // Set 10 (91-100)
  {
    topic: 'CSS',
    question: 'Which CSS rule detects whether the user operating system is configured to Dark Mode?',
    options: [
      '@media (prefers-color-scheme: dark)',
      '@media (theme: dark)',
      '@media (dark-mode: true)',
      '@supports (color-scheme: dark)'
    ],
    correctAnswer: '@media (prefers-color-scheme: dark)',
    explanation: 'prefers-color-scheme queries the user OS/browser light or dark appearance preference.'
  },
  {
    topic: 'CSS',
    question: 'What does `@supports (display: grid)` allow stylesheets to do?',
    options: [
      'Apply CSS rules conditionally only if the browser supports the specified property and value',
      'Load external CSS files asynchronously',
      'Polyfill missing CSS Grid features automatically',
      'Verify CSS syntax during npm build'
    ],
    correctAnswer: 'Apply CSS rules conditionally only if the browser supports the specified property and value',
    explanation: '@supports performs native CSS feature detection before applying progressive styles.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property prevents an element from being split across pages when printing or across multi-column breaks?',
    options: ['break-inside: avoid', 'page-split: none', 'overflow: clip', 'display: inline'],
    correctAnswer: 'break-inside: avoid',
    explanation: 'break-inside: avoid keeps cards or table rows intact across print pages or CSS columns.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property creates a smooth linear gradient background transitioning from #4f46e5 to #06b6d4 at 90 degrees?',
    options: [
      'background: linear-gradient(90deg, #4f46e5, #06b6d4)',
      'background-color: gradient(90deg, #4f46e5, #06b6d4)',
      'background-image: fade(90deg, #4f46e5, #06b6d4)',
      'color-gradient: 90deg #4f46e5 #06b6d4'
    ],
    correctAnswer: 'background: linear-gradient(90deg, #4f46e5, #06b6d4)',
    explanation: 'linear-gradient() generates a smooth CSS image gradient along the specified angle.'
  },
  {
    topic: 'CSS',
    question: 'What does `resize: none` prevent on a `<textarea>` element?',
    options: [
      'Prevents users from dragging the bottom-right corner handle to resize the textarea manually',
      'Prevents text from scrolling vertically inside the textarea',
      'Locks the textarea font size during browser zoom',
      'Disables responsive media queries on the form'
    ],
    correctAnswer: 'Prevents users from dragging the bottom-right corner handle to resize the textarea manually',
    explanation: 'resize: none (or resize: vertical) controls user-draggable resizing on <textarea> boxes.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property shifts an element visual position along X/Y axes without affecting surrounding layout geometry?',
    options: ['transform: translate(10px, 20px)', 'margin: 20px 0 0 10px', 'padding-left: 10px', 'width: calc(100% + 10px)'],
    correctAnswer: 'transform: translate(10px, 20px)',
    explanation: 'transform operates in the compositor stage and never shifts neighboring elements layout.'
  },
  {
    topic: 'CSS',
    question: 'What does `font-display: swap` inside `@font-face` prevent?',
    options: [
      'Invisible text (FOIT) by rendering a fallback system font immediately until the custom webfont finishes downloading',
      'Downloading italic font weights',
      'Subpixel antialiasing on macOS',
      'Cross-origin font CORS checks'
    ],
    correctAnswer: 'Invisible text (FOIT) by rendering a fallback system font immediately until the custom webfont finishes downloading',
    explanation: 'font-display: swap improves perceived load speed and avoids blank text flashes.'
  },
  {
    topic: 'CSS',
    question: 'Which CSS property defines how an element padding and border behave when a flex or grid item uses `order: -1`?',
    options: [
      'It visually moves the item to the start of the flex/grid axis without changing DOM order or Tab order',
      'It reorders the actual HTML nodes in the DOM tree',
      'It deletes sibling elements with positive order values',
      'It automatically updates screen reader Tab order'
    ],
    correctAnswer: 'It visually moves the item to the start of the flex/grid axis without changing DOM order or Tab order',
    explanation: 'CSS order changes visual placement only; DOM and keyboard navigation order remain unchanged.'
  },
  {
    topic: 'CSS',
    question: 'Which pseudo-element targets the placeholder hint text inside an `<input>` or `<textarea>`?',
    options: ['::placeholder', ':placeholder-text', '::hint', ':empty-label'],
    correctAnswer: '::placeholder',
    explanation: 'input::placeholder lets you style placeholder color and opacity cleanly.'
  },
  {
    topic: 'CSS',
    question: 'What does `contain: layout paint` hint to the browser rendering engine?',
    options: [
      'Changes inside the element subtree will not affect layout or painting outside its boundaries, speeding up browser recalculations',
      'Locks the element width to 100vw permanently',
      'Disables scrolling inside the page',
      'Compresses all child PNG images automatically'
    ],
    correctAnswer: 'Changes inside the element subtree will not affect layout or painting outside its boundaries, speeding up browser recalculations',
    explanation: 'CSS Containment isolates layout/paint invalidation to the element subtree for rendering performance.'
  }
];
