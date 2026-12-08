const mongoose = require('mongoose');
const { CURATED_QUIZ_BANK } = require('./data/curatedQuizBank');
const {
  QUIZ_TOPICS,
  deduplicateQuizQuestions
} = require('./utils/questionUtils');
require('dotenv').config();

const QuizSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String, required: true }
}, { timestamps: true });

const Quiz = mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema);

const questions = [
  // HTML
  {
    topic: 'HTML',
    question: 'You are building a custom complex web application. Which ARIA role should you assign to a <div> that visually acts as a toggle button, but semantically is just a block container? Assume no native <button> can be used due to legacy constraints.',
    options: ['role="checkbox"', 'role="button"', 'role="switch"', 'role="menuitem"'],
    correctAnswer: 'role="button"',
    explanation: 'When a non-interactive element acts as a button, role="button" should be used.'
  },
  {
    topic: 'HTML',
    question: 'Consider an HTML document containing multiple <article> elements on the same page. How should you structure the headings (h1-h6) within these articles according to modern HTML5 semantics?',
    options: ['Each <article> must start with an <h2>, reserving a single <h1> for the page title.', 'Each <article> can have its own <h1>, effectively creating a new document outline scope.', 'Headings should be completely avoided inside <article> elements to prevent SEO penalties.', 'Only <h3> tags and below should be used within <article>.'],
    correctAnswer: 'Each <article> can have its own <h1>, effectively creating a new document outline scope.',
    explanation: 'Sectioning roots like article can define their own heading hierarchy starting with h1.'
  },
  {
    topic: 'HTML',
    question: 'You want to preload a critical font file early in the document lifecycle. Which attributes are strictly required on the <link> tag to ensure the browser fetches it correctly without throwing a CORS error?',
    options: ['rel="preload" as="font" crossorigin', 'rel="prefetch" as="font"', 'rel="preload" type="font/woff2"', 'rel="font" as="preload" crossorigin'],
    correctAnswer: 'rel="preload" as="font" crossorigin',
    explanation: 'Fonts are fetched using anonymous mode CORS, requiring crossorigin alongside rel="preload" and as="font".'
  },
  {
    topic: 'HTML',
    question: 'A user is submitting a form. You have an <input type="text"> field that is visually hidden using "display: none". How will the browser treat this field upon form submission?',
    options: ['The field will be ignored and not included in the payload.', 'The field will throw an HTML5 validation error.', 'The field will be submitted normally with the rest of the form data.', 'The browser will auto-fill the field with a null value.'],
    correctAnswer: 'The field will be submitted normally with the rest of the form data.',
    explanation: 'CSS display: none affects rendering only; enabled form controls are still submitted.'
  },
  {
    topic: 'HTML',
    question: 'You are embedding a third-party iframe. You want to ensure the iframe cannot execute scripts or submit forms, but it must be able to load images. Which sandbox attribute value should you use?',
    options: ['sandbox="allow-images"', 'sandbox="allow-same-origin"', 'sandbox="" (empty attribute)', 'sandbox="allow-scripts allow-forms"'],
    correctAnswer: 'sandbox="" (empty attribute)',
    explanation: 'An empty sandbox attribute applies strict restrictions while still allowing static image rendering.'
  },

  // CSS
  {
    topic: 'CSS',
    question: 'You have a container with "display: flex". Inside, there are three items. Item 1 has "flex-shrink: 0". The container width is 500px, but the total width of the items is 800px. What happens to Item 1?',
    options: ['It shrinks proportionally with the other items.', 'It maintains its original width, forcing the other items to shrink more aggressively.', 'It overflows the container and breaks to the next line.', 'It becomes hidden.'],
    correctAnswer: 'It maintains its original width, forcing the other items to shrink more aggressively.',
    explanation: 'flex-shrink: 0 prevents the item from shrinking below its flex basis.'
  },
  {
    topic: 'CSS',
    question: 'Consider two overlapping elements. Element A has a z-index of 999 but no positioning applied. Element B has a z-index of 1 and "position: relative". Which element appears on top?',
    options: ['Element A, because 999 is greater than 1.', 'Element B, because z-index only works on positioned elements.', 'They will blend together using mix-blend-mode.', 'It depends on their order in the HTML DOM.'],
    correctAnswer: 'Element B, because z-index only works on positioned elements.',
    explanation: 'z-index does not apply to statically positioned elements.'
  },
  {
    topic: 'CSS',
    question: 'You apply "margin-top: 10%" to a child element inside a parent container. How is this 10% calculated?',
    options: ["10% of the parent container's height.", "10% of the child element's height.", '10% of the viewport height (vh).', "10% of the parent container's width."],
    correctAnswer: "10% of the parent container's width.",
    explanation: 'Percentage margins and paddings resolve against the containing block inline size (width).'
  },
  {
    topic: 'CSS',
    question: 'Which of the following selectors has the highest CSS specificity?',
    options: ['.nav-bar ul li a:hover', '#header .logo', 'div#main-content p.text-red', 'nav > ul > li > a[href="#home"]'],
    correctAnswer: 'div#main-content p.text-red',
    explanation: 'div#main-content p.text-red has specificity (1,1,2), outranking (1,1,0).'
  },
  {
    topic: 'CSS',
    question: 'You want to create a CSS grid where the first column takes up 200px, and the remaining space is divided equally among 3 other columns. Which is the correct syntax?',
    options: ['grid-template-columns: 200px 33% 33% 33%;', 'grid-template-columns: 200px repeat(3, 1fr);', 'grid-template-columns: 200px auto auto auto;', 'grid-template-columns: 200px 1fr 1fr;'],
    correctAnswer: 'grid-template-columns: 200px repeat(3, 1fr);',
    explanation: 'repeat(3, 1fr) divides the remaining available space into three equal tracks.'
  },

  // JavaScript
  {
    topic: 'JavaScript',
    question: 'Consider the expression: [] == ![] in JavaScript. What does it evaluate to, and why?',
    options: ['false, because an array is not equal to its negation.', 'true, because both sides coerce to the number 0.', 'TypeError, because you cannot negate an array.', 'undefined.'],
    correctAnswer: 'true, because both sides coerce to the number 0.',
    explanation: '![] becomes false, and both [] and false coerce to 0 under abstract equality.'
  },
  {
    topic: 'JavaScript',
    question: 'What is the exact output of this code: console.log(typeof NaN); ?',
    options: ['"NaN"', '"undefined"', '"number"', '"object"'],
    correctAnswer: '"number"',
    explanation: 'NaN is an IEEE 754 numeric value, so typeof NaN evaluates to "number".'
  },
  {
    topic: 'JavaScript',
    question: 'You are using a standard for-loop with "var" to attach click listeners to 5 buttons, logging the loop index (0 to 4). When you click the first button after the loop finishes, what is logged?',
    options: ['0', '4', '5', 'undefined'],
    correctAnswer: '5',
    explanation: 'var is function-scoped, so all closures reference the final value 5 after the loop exits.'
  },
  {
    topic: 'JavaScript',
    question: 'Which of the following methods creates a true microtask in the JavaScript Event Loop?',
    options: ['setTimeout()', 'requestAnimationFrame()', 'Promise.resolve().then()', 'setInterval()'],
    correctAnswer: 'Promise.resolve().then()',
    explanation: 'Promise reactions execute in the Microtask Queue before the next macrotask.'
  },
  {
    topic: 'JavaScript',
    question: 'If you call Object.freeze() on an object, what operation is still strictly permitted?',
    options: ['Adding a new property.', 'Deleting an existing property.', 'Modifying the value of a deeply nested property.', 'Changing the prototype of the object.'],
    correctAnswer: 'Modifying the value of a deeply nested property.',
    explanation: 'Object.freeze() is shallow and does not freeze nested child objects.'
  },

  // React
  {
    topic: 'React',
    question: 'You have a React component that sets state synchronously three times in a row inside a standard onClick handler. How many times will the component actually re-render in React 18?',
    options: ['3 times', '1 time', '0 times', 'It will throw a Maximum Update Depth error.'],
    correctAnswer: '1 time',
    explanation: 'React 18 batches multiple state updates into a single render.'
  },
  {
    topic: 'React',
    question: 'A parent component passes an identical inline arrow function as a prop to a child wrapped in React.memo(). What happens when the parent re-renders?',
    options: ['The child will not re-render because React.memo() intercepts it.', 'The child will re-render because the inline function has a new reference identity.', 'React will throw an anti-pattern warning.', 'The application will crash.'],
    correctAnswer: 'The child will re-render because the inline function has a new reference identity.',
    explanation: 'An inline function creates a new reference on each render, failing shallow prop comparison.'
  },
  {
    topic: 'React',
    question: 'You need to access the underlying DOM node of a React component to manually trigger a focus event. Which hook is the most appropriate for this task?',
    options: ['useMemo', 'useContext', 'useRef', 'useEffect'],
    correctAnswer: 'useRef',
    explanation: 'useRef attaches directly to DOM nodes via the ref attribute.'
  },
  {
    topic: 'React',
    question: 'What is the primary difference between useEffect and useLayoutEffect?',
    options: ['useLayoutEffect runs asynchronously, while useEffect runs synchronously.', 'useLayoutEffect runs synchronously immediately after DOM mutations, before the browser paints.', 'There is no difference; useLayoutEffect is just a deprecated alias.', 'useLayoutEffect can only be used in Class components.'],
    correctAnswer: 'useLayoutEffect runs synchronously immediately after DOM mutations, before the browser paints.',
    explanation: 'useLayoutEffect runs synchronously before browser paint to prevent visual flicker.'
  },
  {
    topic: 'React',
    question: 'If you return a function from the callback passed to useEffect, when precisely does React execute this returned function?',
    options: ['Immediately after the component mounts.', 'Only when the application is entirely unmounted.', 'Right before the component unmounts, and before the effect runs again on subsequent renders.', 'Whenever the component throws an error.'],
    correctAnswer: 'Right before the component unmounts, and before the effect runs again on subsequent renders.',
    explanation: 'Cleanup functions run before re-invoking the effect and on component unmount.'
  },

  // Java
  {
    topic: 'Java',
    question: 'You declare a String variable as `String a = "hello";` and another as `String b = new String("hello");`. What is the result of `a == b` and why?',
    options: ['true, because they have the same value.', 'false, because "b" is explicitly created outside the String Pool as a new object.', 'true, because the JVM automatically inters all strings.', 'Compiler error.'],
    correctAnswer: 'false, because "b" is explicitly created outside the String Pool as a new object.',
    explanation: '== compares object references, and new String() allocates a distinct heap instance.'
  },
  {
    topic: 'Java',
    question: 'What occurs if a Java method throws an unchecked exception (like RuntimeException) and it is not caught within a try-catch block?',
    options: ['The compiler throws an error and refuses to compile.', 'The exception propagates up the call stack and crashes the thread if unhandled.', 'The JVM automatically swallows the exception and continues execution.', 'It is automatically converted to a checked exception.'],
    correctAnswer: 'The exception propagates up the call stack and crashes the thread if unhandled.',
    explanation: 'Unchecked exceptions propagate up the call stack until handled or the thread terminates.'
  },
  {
    topic: 'Java',
    question: 'You are using a HashMap in a heavily multi-threaded environment where multiple threads frequently write and read concurrently. What is the most severe risk of using a standard HashMap here?',
    options: ['It will throw a ConcurrentModificationException during reads.', 'It can enter an infinite loop during a rehash operation, spiking CPU to 100%.', 'It will randomly delete older elements.', 'It is perfectly safe to use.'],
    correctAnswer: 'It can enter an infinite loop during a rehash operation, spiking CPU to 100%.',
    explanation: 'HashMap is not thread-safe; concurrent resizing can corrupt bucket structures.'
  },
  {
    topic: 'Java',
    question: 'In Java 8 streams, what is the fundamental difference between an intermediate operation (like .map()) and a terminal operation (like .collect())?',
    options: ['Intermediate operations are lazy and do not execute until a terminal operation is invoked.', 'Terminal operations return another Stream.', 'Intermediate operations mutate the original collection.', 'There is no difference.'],
    correctAnswer: 'Intermediate operations are lazy and do not execute until a terminal operation is invoked.',
    explanation: 'Stream intermediate operations are evaluated lazily when a terminal operation runs.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of the "transient" keyword in Java?',
    options: ['To mark a method that executes asynchronously.', 'To mark a variable so it is ignored during Java Object Serialization.', 'To define a variable that can be accessed without synchronization.', 'To indicate that a class cannot be inherited.'],
    correctAnswer: 'To mark a variable so it is ignored during Java Object Serialization.',
    explanation: 'Fields marked transient are skipped during default Java serialization.'
  },

  // Database
  {
    topic: 'Database',
    question: 'You execute a SQL transaction that updates 10,000 rows. Halfway through, the database server suddenly loses power. Due to the "Atomicity" property of ACID, what is the state of the database upon reboot?',
    options: ['5,000 rows are updated, and the rest are left in their original state.', 'The entire transaction is rolled back, and 0 rows are updated.', 'The database gets corrupted and requires a manual backup restore.', 'The database will automatically resume and update the remaining 5,000 rows.'],
    correctAnswer: 'The entire transaction is rolled back, and 0 rows are updated.',
    explanation: 'Atomicity ensures an uncommitted transaction is completely rolled back.'
  },
  {
    topic: 'Database',
    question: 'You notice a query using a B-Tree index on a timestamp column is still running a full table scan. The query looks like: `SELECT * FROM logs WHERE YEAR(created_at) = 2023`. Why is the index ignored?',
    options: ['B-Tree indexes cannot store timestamps.', 'Using a function like YEAR() on an indexed column prevents the optimizer from using the index (SARGability issue).', 'The query needs a GROUP BY clause.', 'The index must be rebuilt.'],
    correctAnswer: 'Using a function like YEAR() on an indexed column prevents the optimizer from using the index (SARGability issue).',
    explanation: 'Wrapping an indexed column in a function prevents direct B-Tree index lookups.'
  },
  {
    topic: 'Database',
    question: 'What is the phenomenon known as a "Dirty Read" in database isolation levels?',
    options: ['Reading data that has been corrupted by a disk failure.', 'A transaction reads uncommitted changes made by another concurrently executing transaction.', 'Reading data that has not been indexed properly.', 'A query that bypasses cache.'],
    correctAnswer: 'A transaction reads uncommitted changes made by another concurrently executing transaction.',
    explanation: 'A dirty read occurs when a transaction reads uncommitted changes from another transaction.'
  },
  {
    topic: 'Database',
    question: 'In an e-commerce database, you have an Orders table and a Customers table. You want a list of ALL customers, including those who have NEVER placed an order. Which SQL join is required?',
    options: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN (from Customers to Orders)', 'RIGHT JOIN (from Customers to Orders)'],
    correctAnswer: 'LEFT JOIN (from Customers to Orders)',
    explanation: 'LEFT JOIN retains all rows from Customers even without matching rows in Orders.'
  },
  {
    topic: 'Database',
    question: 'You are designing a high-traffic NoSQL document database (like MongoDB). Your application frequently displays a User Profile and their 5 most recent comments together. What is the most efficient schema design pattern?',
    options: ['Create separate User and Comment collections and perform a SQL-style JOIN.', 'Embed the 5 recent comments directly into an array within the User document.', 'Use a Graph database structure.', 'Store the comments in a text file.'],
    correctAnswer: 'Embed the 5 recent comments directly into an array within the User document.',
    explanation: 'Embedding bounded co-accessed data avoids extra queries in document stores.'
  },

  // Networking
  {
    topic: 'Networking',
    question: 'A user opens a web page. Which underlying process definitively occurs FIRST in the network stack before any HTTP requests are sent?',
    options: ['The TLS Handshake', 'The DNS Resolution', 'The TCP 3-Way Handshake', 'The HTTP GET Request'],
    correctAnswer: 'The DNS Resolution',
    explanation: 'DNS resolves the domain name to an IP address before TCP and TLS handshakes begin.'
  },
  {
    topic: 'Networking',
    question: 'You are diagnosing a packet loss issue. You notice a router is consistently dropping packets because their "TTL" (Time to Live) reaches 0. What is the primary purpose of the TTL field?',
    options: ['To specify the exact time in seconds the packet can survive.', 'To prioritize voice over IP (VoIP) traffic.', 'To prevent packets from endlessly looping in the network due to routing errors.', 'To encrypt the packet payload.'],
    correctAnswer: 'To prevent packets from endlessly looping in the network due to routing errors.',
    explanation: 'TTL limits the maximum router hops a packet may traverse.'
  },
  {
    topic: 'Networking',
    question: 'What is the core difference between symmetric and asymmetric encryption in the context of network security (like HTTPS)?',
    options: ['Symmetric encryption uses different keys for encryption/decryption; Asymmetric uses the same key.', 'Symmetric encryption uses the same key for encryption/decryption; Asymmetric uses a public-private key pair.', 'Symmetric is used exclusively for UDP, Asymmetric for TCP.', 'Symmetric encryption is significantly slower.'],
    correctAnswer: 'Symmetric encryption uses the same key for encryption/decryption; Asymmetric uses a public-private key pair.',
    explanation: 'Asymmetric cryptography uses a public/private key pair; symmetric encryption uses a shared key.'
  },
  {
    topic: 'Networking',
    question: 'In the OSI Model, at which layer does an IP Address operate?',
    options: ['Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)', 'Layer 7 (Application)'],
    correctAnswer: 'Layer 3 (Network)',
    explanation: 'IP addressing and routing operate at Layer 3 (Network Layer).'
  },
  {
    topic: 'Networking',
    question: 'Your server is under a massive DDoS attack characterized by thousands of SYN packets originating from spoofed IP addresses. What specific type of attack is this?',
    options: ['Ping of Death', 'HTTP Flood', 'SYN Flood (TCP connection exhaustion)', 'DNS Amplification'],
    correctAnswer: 'SYN Flood (TCP connection exhaustion)',
    explanation: 'A SYN flood exhausts half-open TCP connection queues by omitting final ACKs.'
  }
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');

  await Quiz.deleteMany({});
  console.log('Cleared all previous questions.');

  const combined = deduplicateQuizQuestions([...questions, ...CURATED_QUIZ_BANK]);
  await Quiz.insertMany(combined);

  for (const topic of QUIZ_TOPICS) {
    const count = combined.filter((q) => q.topic === topic).length;
    console.log(`Inserted ${count} strictly unique questions for ${topic}.`);
  }

  console.log(`Successfully seeded ${combined.length} unique tricky questions with zero clones.`);
  process.exit(0);
}

run();
