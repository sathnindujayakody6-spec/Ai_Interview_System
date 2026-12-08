module.exports = [
  // Set 3 (21-30)
  {
    topic: 'HTML',
    question: 'Which HTML5 element represents a thematic break or shift in topic within a section, typically rendered as a horizontal rule?',
    options: ['<hr>', '<br>', '<divider>', '<break>'],
    correctAnswer: '<hr>',
    explanation: '<hr> represents a thematic break between paragraph-level elements in HTML5.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on an <input> element provides a short hint inside the field before the user enters a value?',
    options: ['placeholder', 'title', 'hint', 'value'],
    correctAnswer: 'placeholder',
    explanation: 'The placeholder attribute displays temporary hint text inside an empty input control.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element is used to highlight or mark text for reference purposes?',
    options: ['<mark>', '<em>', '<strong>', '<cite>'],
    correctAnswer: '<mark>',
    explanation: '<mark> denotes text highlighted for relevance or reference in the current context.'
  },
  {
    topic: 'HTML',
    question: 'What does the <datalist> element provide when linked to an <input> via the list attribute?',
    options: [
      'A predefined list of autocomplete suggestions while still allowing free input',
      'A strictly locked dropdown that forbids custom text',
      'A server-side SQL query binding',
      'A paginated table of database records'
    ],
    correctAnswer: 'A predefined list of autocomplete suggestions while still allowing free input',
    explanation: '<datalist> supplies native autocomplete <option> suggestions for an associated <input>.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element defines the title of a creative work such as a book, film, or research paper?',
    options: ['<cite>', '<q>', '<blockquote>', '<abbr>'],
    correctAnswer: '<cite>',
    explanation: '<cite> semantically marks up the title of a referenced creative work.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on a <form> element disables native browser validation on submission?',
    options: ['novalidate', 'disabled', 'readonly', 'skipvalidate'],
    correctAnswer: 'novalidate',
    explanation: 'Adding novalidate to <form> bypasses built-in HTML5 constraint validation.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element is designed to encapsulate multiple <source> media elements for responsive art direction?',
    options: ['<picture>', '<figure>', '<canvas>', '<object>'],
    correctAnswer: '<picture>',
    explanation: '<picture> wraps zero or more <source> elements and a fallback <img> for art direction and format switching.'
  },
  {
    topic: 'HTML',
    question: 'What is the semantic difference between <strong> and <b> in HTML5?',
    options: [
      '<strong> indicates strong importance semantically, whereas <b> only stylistically draws attention without extra importance',
      '<b> is deprecated and throws a browser syntax error',
      '<strong> makes text italic by default',
      'There is no semantic difference between them in HTML5'
    ],
    correctAnswer: '<strong> indicates strong importance semantically, whereas <b> only stylistically draws attention without extra importance',
    explanation: '<strong> conveys semantic urgency or importance to assistive technologies, while <b> is purely presentational attention.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <input type="file"> restricts the file picker dialog to PNG and JPEG images?',
    options: ['accept="image/png, image/jpeg"', 'filter="png,jpeg"', 'mime="image/*"', 'allow="png,jpg"'],
    correctAnswer: 'accept="image/png, image/jpeg"',
    explanation: 'The accept attribute hints to the browser file picker which file types or MIME types to filter.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element displays a scalar measurement within a known range, such as disk usage or battery level?',
    options: ['<meter>', '<progress>', '<output>', '<range>'],
    correctAnswer: '<meter>',
    explanation: '<meter> represents a static gauge measurement within a min/max range, unlike <progress> which tracks task completion.'
  },

  // Set 4 (31-40)
  {
    topic: 'HTML',
    question: 'Which element inside <head> specifies the base URL for all relative URLs in an HTML document?',
    options: ['<base>', '<link>', '<meta>', '<origin>'],
    correctAnswer: '<base>',
    explanation: '<base href="..."> sets the document base URL used to resolve relative links and asset paths.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element renders timed text tracks such as subtitles or captions inside <video> or <audio>?',
    options: ['<track>', '<caption-track>', '<subtitle>', '<source>'],
    correctAnswer: '<track>',
    explanation: '<track kind="subtitles" src="..."> attaches WebVTT captions or subtitles to media elements.'
  },
  {
    topic: 'HTML',
    question: 'What does the autocomplete="off" or specific token like autocomplete="email" control on form fields?',
    options: [
      'Whether and how the browser autofills saved user values into the field',
      'Whether JavaScript can read the input value',
      'Whether CSS :focus styles apply',
      'Whether the field sends data over GET or POST'
    ],
    correctAnswer: 'Whether and how the browser autofills saved user values into the field',
    explanation: 'The autocomplete attribute guides browser autofill engines on the expected data type.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element represents a machine-readable date or time value via its datetime attribute?',
    options: ['<time>', '<date>', '<clock>', '<span-time>'],
    correctAnswer: '<time>',
    explanation: '<time datetime="2026-01-01"> pairs human-readable dates with standardized machine-readable timestamps.'
  },
  {
    topic: 'HTML',
    question: 'Which <form> enctype value is required when uploading binary files via POST?',
    options: [
      'multipart/form-data',
      'application/x-www-form-urlencoded',
      'text/plain',
      'application/octet-stream'
    ],
    correctAnswer: 'multipart/form-data',
    explanation: 'multipart/form-data encodes binary file payloads alongside text fields in HTTP POST forms.'
  },
  {
    topic: 'HTML',
    question: 'What does the tabindex="0" attribute do when added to a custom non-interactive element?',
    options: [
      'Places the element into the natural keyboard Tab order',
      'Removes the element from keyboard navigation completely',
      'Makes the element the first focused item regardless of DOM position',
      'Disables click events on the element'
    ],
    correctAnswer: 'Places the element into the natural keyboard Tab order',
    explanation: 'tabindex="0" inserts an element into the sequential keyboard focus order based on its DOM position.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element defines a term and its corresponding definition inside a <dl> description list?',
    options: ['<dt> and <dd>', '<th> and <td>', '<li-term> and <li-def>', '<label> and <data>'],
    correctAnswer: '<dt> and <dd>',
    explanation: 'Inside <dl>, <dt> specifies the description term and <dd> provides the description details.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on an <iframe> restricts potentially dangerous capabilities like scripts, popups, or form submission?',
    options: ['sandbox', 'isolate', 'lockdown', 'csp'],
    correctAnswer: 'sandbox',
    explanation: 'The sandbox attribute applies extra security restrictions to embedded iframe content.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 attribute lets any element become editable directly by the user in the browser?',
    options: ['contenteditable', 'editable', 'designmode', 'useredit'],
    correctAnswer: 'contenteditable',
    explanation: 'Setting contenteditable="true" turns an HTML element into a rich-text editable region.'
  },
  {
    topic: 'HTML',
    question: 'What is the purpose of the <noscript> element in an HTML document?',
    options: [
      'To display fallback content when JavaScript is disabled or unsupported in the browser',
      'To prevent inline scripts from executing',
      'To defer JavaScript execution until idle time',
      'To strip script tags during HTML parsing'
    ],
    correctAnswer: 'To display fallback content when JavaScript is disabled or unsupported in the browser',
    explanation: 'Browsers render <noscript> contents only when scripting is turned off or unavailable.'
  },

  // Set 5 (41-50)
  {
    topic: 'HTML',
    question: 'Which ARIA attribute should be placed on an icon-only button so screen readers announce its action clearly?',
    options: ['aria-label', 'aria-live', 'aria-hidden', 'aria-expanded'],
    correctAnswer: 'aria-label',
    explanation: 'aria-label provides an accessible name string for elements that lack visible text.'
  },
  {
    topic: 'HTML',
    question: 'What is the difference between disabled and readonly attributes on an HTML <input>?',
    options: [
      'disabled prevents focus and omits the value from form submission, whereas readonly allows focus and still submits the value',
      'readonly hides the input from the page completely',
      'disabled still submits the field value in POST requests',
      'There is no behavioral difference between disabled and readonly'
    ],
    correctAnswer: 'disabled prevents focus and omits the value from form submission, whereas readonly allows focus and still submits the value',
    explanation: 'Disabled controls are excluded from form submission and keyboard focus, while readonly controls remain focusable and submittable.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element provides a bitmap drawing surface controlled via JavaScript 2D or WebGL contexts?',
    options: ['<canvas>', '<svg>', '<draw>', '<paint>'],
    correctAnswer: '<canvas>',
    explanation: '<canvas> creates a pixel-based drawing buffer manipulated programmatically with JavaScript.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <img> instructs the browser to defer loading offscreen images until the user scrolls near them?',
    options: ['loading="lazy"', 'defer="image"', 'fetch="later"', 'async="true"'],
    correctAnswer: 'loading="lazy"',
    explanation: 'loading="lazy" enables native browser lazy loading for images and iframes.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element represents tangentially related content such as a sidebar or callout box?',
    options: ['<aside>', '<main>', '<header>', '<nav>'],
    correctAnswer: '<aside>',
    explanation: '<aside> marks content indirectly related to the main surrounding content, like sidebars.'
  },
  {
    topic: 'HTML',
    question: 'How does the <main> landmark element help assistive technology users?',
    options: [
      'It identifies the dominant unique content of the document so screen readers can jump straight past repeated headers and navs',
      'It automatically centers all child elements horizontally',
      'It disables CSS inheritance inside the page body',
      'It prevents search engines from indexing footer links'
    ],
    correctAnswer: 'It identifies the dominant unique content of the document so screen readers can jump straight past repeated headers and navs',
    explanation: 'The <main> landmark enables skip-to-content navigation for keyboard and screen-reader users.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute specifies a regular expression that an <input> value must match for native HTML form validation?',
    options: ['pattern', 'regex', 'match', 'rule'],
    correctAnswer: 'pattern',
    explanation: 'The pattern attribute validates text input values against a JavaScript regular expression.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element is used to group <option> items into labeled categories inside a <select> dropdown?',
    options: ['<optgroup>', '<optiongroup>', '<fieldset>', '<category>'],
    correctAnswer: '<optgroup>',
    explanation: '<optgroup label="..."> organizes related <option> elements under non-selectable group headings.'
  },
  {
    topic: 'HTML',
    question: 'Which <link> rel value specifies the canonical URL of a page to prevent duplicate-content SEO issues?',
    options: ['rel="canonical"', 'rel="primary"', 'rel="original"', 'rel="index"'],
    correctAnswer: 'rel="canonical"',
    explanation: '<link rel="canonical" href="..."> tells search engines which URL is the authoritative version.'
  },
  {
    topic: 'HTML',
    question: 'What does the download attribute on an <a> anchor tag instruct the browser to do?',
    options: [
      'Prompt or save the linked resource as a file download rather than navigating to it',
      'Preload the target HTML page into memory',
      'Compress the linked image before displaying it',
      'Open the URL inside an embedded iframe'
    ],
    correctAnswer: 'Prompt or save the linked resource as a file download rather than navigating to it',
    explanation: 'The download attribute triggers file saving for same-origin URLs instead of in-tab navigation.'
  },

  // Set 6 (51-60)
  {
    topic: 'HTML',
    question: 'Which HTML element creates a clickable summary heading for a <details> disclosure widget?',
    options: ['<summary>', '<legend>', '<caption>', '<title>'],
    correctAnswer: '<summary>',
    explanation: '<summary> must be the first child of <details> to act as its interactive toggle label.'
  },
  {
    topic: 'HTML',
    question: 'Which character entity represents a non-breaking space in HTML?',
    options: ['&nbsp;', '&space;', '&lt;', '&amp;'],
    correctAnswer: '&nbsp;',
    explanation: '&nbsp; inserts a space that prevents automatic line wrapping between adjacent words.'
  },
  {
    topic: 'HTML',
    question: 'Which global HTML attribute stores custom application data directly on DOM elements for JavaScript access via dataset?',
    options: ['data-*', 'meta-*', 'prop-*', 'x-*'],
    correctAnswer: 'data-*',
    explanation: 'Custom data-* attributes (e.g. data-user-id) are exposed through element.dataset in JavaScript.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <html> declares the primary natural language of the page for screen readers and search engines?',
    options: ['lang', 'locale', 'charset', 'dir'],
    correctAnswer: 'lang',
    explanation: 'Setting <html lang="en"> lets screen readers select the correct pronunciation rules.'
  },
  {
    topic: 'HTML',
    question: 'What does <meta charset="UTF-8"> ensure when placed near the top of <head>?',
    options: [
      'The browser decodes international characters and symbols consistently using Unicode UTF-8',
      'All external scripts execute in strict UTF-8 mode',
      'The server enables gzip compression on HTML responses',
      'HTML comments are stripped before rendering'
    ],
    correctAnswer: 'The browser decodes international characters and symbols consistently using Unicode UTF-8',
    explanation: 'Declaring UTF-8 encoding prevents mojibake character corruption across languages and emojis.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element represents keyboard input keys, such as Ctrl + C, in documentation?',
    options: ['<kbd>', '<code>', '<samp>', '<var>'],
    correctAnswer: '<kbd>',
    explanation: '<kbd> semantically denotes user keyboard or voice input commands.'
  },
  {
    topic: 'HTML',
    question: 'Which inputmode attribute value displays a numeric keypad on mobile devices without adding number spinner arrows?',
    options: ['inputmode="numeric"', 'inputmode="digits-only"', 'type="spinner"', 'keyboard="numpad"'],
    correctAnswer: 'inputmode="numeric"',
    explanation: 'inputmode="numeric" on <input type="text"> opens a numeric soft keyboard without <input type="number"> side effects.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element represents an inline quotation and typically renders quotation marks automatically?',
    options: ['<q>', '<blockquote>', '<cite>', '<pre>'],
    correctAnswer: '<q>',
    explanation: '<q> is used for short inline quotations, while <blockquote> is for block-level excerpts.'
  },
  {
    topic: 'HTML',
    question: 'What does the hidden boolean HTML attribute do when placed on an element?',
    options: [
      'Marks the element as not yet or no longer relevant so browsers do not render it',
      'Makes the element transparent while preserving its layout box space',
      'Encrypts the element text inside the DOM',
      'Prevents JavaScript querySelector from finding the element'
    ],
    correctAnswer: 'Marks the element as not yet or no longer relevant so browsers do not render it',
    explanation: 'The hidden attribute instructs browsers not to display the element (similar to display: none unless overridden).'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <script> indicates that the script should be treated as an ES module supporting import/export?',
    options: ['type="module"', 'mode="esm"', 'import="true"', 'rel="module"'],
    correctAnswer: 'type="module"',
    explanation: '<script type="module"> enables ES module syntax and defers execution automatically.'
  },

  // Set 7 (61-70)
  {
    topic: 'HTML',
    question: 'Which HTML element preserves exact whitespace, spaces, and line breaks as written in the source?',
    options: ['<pre>', '<code-block>', '<nowrap>', '<literal>'],
    correctAnswer: '<pre>',
    explanation: '<pre> renders preformatted text without collapsing spaces or newlines.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <ol> allows changing the numbering style to uppercase Roman numerals or letters?',
    options: ['type', 'list-num', 'format', 'marker'],
    correctAnswer: 'type',
    explanation: 'An <ol type="I"> or <ol type="a"> sets the marker numbering style natively.'
  },
  {
    topic: 'HTML',
    question: 'What does the integrity attribute on <script> or <link> tags provide (Subresource Integrity)?',
    options: [
      'A cryptographic hash check verifying a CDN-hosted file has not been tampered with',
      'Automatic retry logic if a network request fails',
      'Compression verification for gzip assets',
      'Browser cache expiration duration'
    ],
    correctAnswer: 'A cryptographic hash check verifying a CDN-hosted file has not been tampered with',
    explanation: 'Subresource Integrity (SRI) blocks execution if the fetched resource hash mismatches the integrity hash.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element displays the result of a calculation or user action in a form?',
    options: ['<output>', '<result>', '<calc>', '<summary>'],
    correctAnswer: '<output>',
    explanation: '<output> semantically represents the outcome of a calculation or script operation.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <textarea> defines the visible width of the control in average character columns?',
    options: ['cols', 'width-chars', 'rows', 'size'],
    correctAnswer: 'cols',
    explanation: 'cols specifies the visible character width and rows specifies the visible line height of a <textarea>.'
  },
  {
    topic: 'HTML',
    question: 'What is the purpose of the <abbr title="..."> element in HTML?',
    options: [
      'To mark an abbreviation or acronym and optionally provide its full expansion via title',
      'To truncate long headings with an ellipsis',
      'To create an anchor jump link',
      'To embed inline SVG icons'
    ],
    correctAnswer: 'To mark an abbreviation or acronym and optionally provide its full expansion via title',
    explanation: '<abbr title="Application Programming Interface">API</abbr> clarifies abbreviations semantically.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 input type renders a slider control for selecting an approximate numeric value?',
    options: ['type="range"', 'type="slider"', 'type="meter"', 'type="scale"'],
    correctAnswer: 'type="range"',
    explanation: '<input type="range" min="0" max="100"> renders a native slider widget.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute groups multiple <input type="radio"> buttons so only one option can be selected at a time?',
    options: ['Sharing the same name attribute', 'Sharing the same id attribute', 'Sharing the same class attribute', 'Sharing the same value attribute'],
    correctAnswer: 'Sharing the same name attribute',
    explanation: 'Radio buttons with identical name attributes form a mutually exclusive radio group.'
  },
  {
    topic: 'HTML',
    question: 'What does the dir="rtl" attribute specify on an HTML element?',
    options: [
      'Right-to-left text directionality for languages such as Arabic or Hebrew',
      'Recursive directory listing for file inputs',
      'Reverse tab order for keyboard navigation',
      'Real-time layout reflow priority'
    ],
    correctAnswer: 'Right-to-left text directionality for languages such as Arabic or Hebrew',
    explanation: 'The dir attribute sets bidirectional text flow (ltr, rtl, or auto).'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element defines the contact information for the author or owner of a document or article?',
    options: ['<address>', '<contact>', '<footer>', '<author>'],
    correctAnswer: '<address>',
    explanation: '<address> provides semantic contact details for the nearest <article> or <body> ancestor.'
  },

  // Set 8 (71-80)
  {
    topic: 'HTML',
    question: 'Which attribute on <img> provides hints to the browser to prioritize fetching the hero LCP image early?',
    options: ['fetchpriority="high"', 'preload="image"', 'priority="1"', 'critical="true"'],
    correctAnswer: 'fetchpriority="high"',
    explanation: 'fetchpriority="high" hints to the browser network scheduler to fetch critical LCP images sooner.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element represents a modal or non-modal dialog box with native showModal() and close() JavaScript methods?',
    options: ['<dialog>', '<modal>', '<popup>', '<alert>'],
    correctAnswer: '<dialog>',
    explanation: 'The native <dialog> element supports top-layer modal presentation, ::backdrop styling, and Escape key closing.'
  },
  {
    topic: 'HTML',
    question: 'What does aria-live="polite" instruct a screen reader to do when the element content updates dynamically?',
    options: [
      'Announce the updated text once the user pauses or current speech finishes',
      'Interrupt whatever the user is hearing immediately',
      'Hide the updated region from assistive technologies',
      'Disable keyboard focus inside the region'
    ],
    correctAnswer: 'Announce the updated text once the user pauses or current speech finishes',
    explanation: 'aria-live="polite" queues dynamic status announcements without interrupting active screen-reader output.'
  },
  {
    topic: 'HTML',
    question: 'Which <video> attribute allows playback to start automatically in modern browsers without being blocked by autoplay policies?',
    options: ['muted', 'controls', 'loop', 'poster'],
    correctAnswer: 'muted',
    explanation: 'Browsers generally permit autoplay only when the video has the muted attribute.'
  },
  {
    topic: 'HTML',
    question: 'What is the purpose of the poster attribute on a <video> element?',
    options: [
      'Displays a preview thumbnail image before video playback begins',
      'Uploads the video to a remote server',
      'Specifies the aspect ratio in pixels',
      'Adds a watermark overlay across all frames'
    ],
    correctAnswer: 'Displays a preview thumbnail image before video playback begins',
    explanation: 'poster="thumb.jpg" shows a static image until the user plays the video or frames load.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element defines a column group inside a <table> so shared styles can be applied across columns?',
    options: ['<colgroup>', '<colset>', '<trgroup>', '<thead-cols>'],
    correctAnswer: '<colgroup>',
    explanation: '<colgroup> and <col> let developers style entire table columns cleanly.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <td> or <th> makes a single table cell span horizontally across 3 columns?',
    options: ['colspan="3"', 'rowspan="3"', 'span="3"', 'width="3"'],
    correctAnswer: 'colspan="3"',
    explanation: 'colspan merges a cell across multiple columns, whereas rowspan merges vertically across rows.'
  },
  {
    topic: 'HTML',
    question: 'Why should heading elements (<h1> through <h6>) follow a logical hierarchical order instead of skipping levels for font size?',
    options: [
      'Screen reader users rely on heading levels to navigate document outlines cleanly',
      'Skipping from <h1> to <h4> causes an HTML parser syntax error',
      'CSS stylesheets refuse to load if <h2> is missing',
      'Search engines ignore pages that contain more than one heading'
    ],
    correctAnswer: 'Screen reader users rely on heading levels to navigate document outlines cleanly',
    explanation: 'Consistent heading hierarchy creates an accessible outline; visual sizing should be controlled with CSS.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML attribute on <input> restricts the user to selecting multiple email addresses or multiple files?',
    options: ['multiple', 'multi', 'array', 'repeat'],
    correctAnswer: 'multiple',
    explanation: 'The boolean multiple attribute works on email and file inputs (as well as <select>).'
  },
  {
    topic: 'HTML',
    question: 'What does decoding="async" on an <img> tag hint to the browser?',
    options: [
      'Image decoding may happen off the main thread to avoid blocking other content presentation',
      'The image will be converted into WebP automatically',
      'The image will bypass browser HTTP caching',
      'JavaScript onload events will be suppressed'
    ],
    correctAnswer: 'Image decoding may happen off the main thread to avoid blocking other content presentation',
    explanation: 'decoding="async" allows the browser to decode large image bitmaps asynchronously.'
  },

  // Set 9 (81-90)
  {
    topic: 'HTML',
    question: 'Which HTML element represents sample output from a computer program or command-line tool?',
    options: ['<samp>', '<kbd>', '<var>', '<ins>'],
    correctAnswer: '<samp>',
    explanation: '<samp> semantically marks program output, distinct from <kbd> (user input) and <code> (source code).'
  },
  {
    topic: 'HTML',
    question: 'Which pair of HTML elements represents text that was newly inserted or deleted in a document diff?',
    options: ['<ins> and <del>', '<add> and <rem>', '<mark> and <strike>', '<u> and <s>'],
    correctAnswer: '<ins> and <del>',
    explanation: '<ins> and <del> semantically indicate document edits with optional cite and datetime attributes.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 attribute disables browser spellchecking on an <input> or <textarea>?',
    options: ['spellcheck="false"', 'grammar="off"', 'autocorrect="none"', 'check="false"'],
    correctAnswer: 'spellcheck="false"',
    explanation: 'spellcheck="false" prevents red squiggly spellcheck underlines on code, usernames, or IDs.'
  },
  {
    topic: 'HTML',
    question: 'What is the purpose of the <wbr> (Word Break Opportunity) element in HTML?',
    options: [
      'Suggests an optional line-break position inside a long URL or compound word when needed',
      'Forces an immediate mandatory newline like <br>',
      'Prevents text wrapping across the entire paragraph',
      'Inserts a visible hyphen character unconditionally'
    ],
    correctAnswer: 'Suggests an optional line-break position inside a long URL or compound word when needed',
    explanation: '<wbr> lets the browser break long strings only if they exceed container width.'
  },
  {
    topic: 'HTML',
    question: 'Which <link> rel value instructs the browser to establish early DNS, TCP, and TLS connections to a third-party origin?',
    options: ['rel="preconnect"', 'rel="prefetch"', 'rel="stylesheet"', 'rel="alternate"'],
    correctAnswer: 'rel="preconnect"',
    explanation: 'rel="preconnect" performs early connection handshakes to critical cross-origin servers.'
  },
  {
    topic: 'HTML',
    question: 'What does the inert boolean HTML attribute do to an element and all of its descendants?',
    options: [
      'Makes the subtree non-interactive, unfocusable, and hidden from assistive technologies (ideal behind an open modal)',
      'Freezes CSS animations inside the element only',
      'Prevents JavaScript from modifying innerHTML',
      'Forces the element to stay sticky at the top of the viewport'
    ],
    correctAnswer: 'Makes the subtree non-interactive, unfocusable, and hidden from assistive technologies (ideal behind an open modal)',
    explanation: 'inert disables pointer events, text selection, focus, and accessibility tree exposure on background UI.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML attribute on <input> specifies the step interval for numeric or date inputs (e.g. decimals like 0.01)?',
    options: ['step', 'increment', 'interval', 'precision'],
    correctAnswer: 'step',
    explanation: 'step="0.01" or step="any" allows decimal values in <input type="number"> validation.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element wraps ruby annotations (pronunciation guides) above or beside East Asian characters?',
    options: ['<ruby>', '<aside>', '<note>', '<sup-text>'],
    correctAnswer: '<ruby>',
    explanation: '<ruby> combined with <rt> and <rp> renders phonetic ruby annotations cleanly.'
  },
  {
    topic: 'HTML',
    question: 'What does the role="status" ARIA role implicitly convey on a notification banner?',
    options: [
      'A polite live region that announces advisory status updates to screen readers',
      'A blocking modal alert dialog that steals focus immediately',
      'A decorative element ignored by assistive technology',
      'A top-level navigation menu bar'
    ],
    correctAnswer: 'A polite live region that announces advisory status updates to screen readers',
    explanation: 'role="status" maps to an implicit aria-live="polite" region for non-urgent status messages.'
  },
  {
    topic: 'HTML',
    question: 'Which attribute on <a> indicates the MIME media type of the linked resource?',
    options: ['type', 'mime', 'format', 'accept'],
    correctAnswer: 'type',
    explanation: '<a href="doc.pdf" type="application/pdf"> gives an advisory hint about the linked document format.'
  },

  // Set 10 (91-100)
  {
    topic: 'HTML',
    question: 'In SVG embedded inline inside HTML5, which attribute defines the internal coordinate system and aspect ratio scaling?',
    options: ['viewBox', 'coords', 'viewport', 'scaleBox'],
    correctAnswer: 'viewBox',
    explanation: 'viewBox="0 0 width height" allows inline <svg> graphics to scale responsively.'
  },
  {
    topic: 'HTML',
    question: 'Which <meta> directive prevents search engine crawlers from indexing a private page or following its links?',
    options: [
      '<meta name="robots" content="noindex, nofollow">',
      '<meta name="seo" content="private">',
      '<meta name="crawler" content="block">',
      '<meta http-equiv="index" content="false">'
    ],
    correctAnswer: '<meta name="robots" content="noindex, nofollow">',
    explanation: 'The robots meta tag instructs compliant search crawlers not to index or follow links on that page.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML element represents a variable in a mathematical expression or programming context?',
    options: ['<var>', '<samp>', '<kbd>', '<em>'],
    correctAnswer: '<var>',
    explanation: '<var> marks mathematical or programming variable identifiers semantically.'
  },
  {
    topic: 'HTML',
    question: 'What happens if two elements in the same HTML document share the exact same id attribute?',
    options: [
      'It is invalid HTML; document.getElementById() only returns the first match and label/ARIA references break',
      'The browser throws a fatal runtime exception and halts rendering',
      'Both elements merge into one DOM node automatically',
      'CSS styles apply only to the last element with that id'
    ],
    correctAnswer: 'It is invalid HTML; document.getElementById() only returns the first match and label/ARIA references break',
    explanation: 'id values must be unique across a document for reliable DOM querying, label associations, and accessibility.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML attribute allows an <input> placed outside a <form> element to still belong to that form?',
    options: ['form="form-id"', 'target-form="form-id"', 'belongs-to="form-id"', 'parent="form-id"'],
    correctAnswer: 'form="form-id"',
    explanation: 'The form attribute associates form controls anywhere in the document with a form by its id.'
  },
  {
    topic: 'HTML',
    question: 'Which <button> attribute overrides the parent <form> action URL when that specific button is clicked?',
    options: ['formaction', 'action-override', 'submit-to', 'href'],
    correctAnswer: 'formaction',
    explanation: 'formaction (and formmethod) let different submit buttons target different endpoints.'
  },
  {
    topic: 'HTML',
    question: 'What does the referrerpolicy="no-referrer" attribute on an <a> or <img> tag do?',
    options: [
      'Prevents the browser from sending the Referer HTTP header when fetching or navigating to that URL',
      'Blocks the link from opening in a new browser tab',
      'Disables browser history back-button caching',
      'Removes all query string parameters from the href URL'
    ],
    correctAnswer: 'Prevents the browser from sending the Referer HTTP header when fetching or navigating to that URL',
    explanation: 'referrerpolicy="no-referrer" protects user privacy by omitting the originating page URL from the request.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element represents an indeterminate or determinate task completion bar, such as file upload progress?',
    options: ['<progress>', '<meter>', '<loading>', '<status-bar>'],
    correctAnswer: '<progress>',
    explanation: '<progress value="60" max="100"> tracks completion progress of an ongoing operation.'
  },
  {
    topic: 'HTML',
    question: 'When using a <button> inside a web page for a JavaScript click action (not a form), why is <button> preferred over <div onclick="...">?',
    options: [
      '<button> provides built-in keyboard focus, Enter/Space activation, and native button semantics for assistive tech',
      '<div> elements cannot receive mouse click events in HTML5',
      '<button> automatically prevents all CSS layout shifts',
      '<div> elements cannot be styled with Tailwind or CSS classes'
    ],
    correctAnswer: '<button> provides built-in keyboard focus, Enter/Space activation, and native button semantics for assistive tech',
    explanation: 'Native <button> elements handle keyboard accessibility and screen reader roles automatically.'
  },
  {
    topic: 'HTML',
    question: 'Which HTML5 element defines a reusable client-side slot placeholder inside a Web Component Shadow DOM?',
    options: ['<slot>', '<portal>', '<outlet>', '<placeholder>'],
    correctAnswer: '<slot>',
    explanation: '<slot> marks insertion points inside a Shadow DOM template for light DOM children.'
  }
];
