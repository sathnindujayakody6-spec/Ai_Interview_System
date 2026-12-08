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

const realWorldQuestions = [
  {
    topic: 'HTML',
    question: 'A visually impaired user is navigating your site using a screen reader. How should you structure a complex data table to ensure maximum accessibility?',
    options: ['Use <div> tags with display: table CSS properties', 'Use <table> with <caption>, <thead>, <tbody>, and proper scope attributes on <th>', 'Use the aria-table="true" attribute on a flexbox container', 'Omit <th> tags to reduce screen reader verbosity'],
    correctAnswer: 'Use <table> with <caption>, <thead>, <tbody>, and proper scope attributes on <th>',
    explanation: 'Screen readers rely on semantic HTML tags like caption and th with scope attributes (col/row) to accurately announce table data relationships.'
  },
  {
    topic: 'HTML',
    question: 'You are building a high-performance landing page. How should you load a non-critical external JavaScript file to avoid blocking the initial HTML parsing?',
    options: ['Place the <script> tag in the <head> with no attributes', 'Use the defer or async attribute on the <script> tag', 'Use an inline <script> block with setTimeout', 'Place the <script> tag inside a hidden <div>'],
    correctAnswer: 'Use the defer or async attribute on the <script> tag',
    explanation: 'The defer and async attributes allow background script downloads without pausing HTML parsing.'
  },
  {
    topic: 'CSS',
    question: 'Your team is building a complex dashboard UI. You notice severe layout thrashing causing performance drops when a side-panel animates. Which CSS property is best for animating the panel?',
    options: ['margin-left', 'width', 'transform: translateX()', 'left'],
    correctAnswer: 'transform: translateX()',
    explanation: 'Animating transform does not trigger layout recalculations (reflows), keeping animations smooth.'
  },
  {
    topic: 'CSS',
    question: 'You are migrating a legacy codebase from floated layouts to CSS Grid. How do you create a responsive grid that automatically adds as many columns as fit a 300px width without media queries?',
    options: ['grid-template-columns: repeat(auto-fill, minmax(300px, 1fr))', 'grid-template-columns: repeat(3, 300px)', 'grid-auto-columns: minmax(300px, auto)', 'display: flex; flex-wrap: wrap; flex-basis: 300px'],
    correctAnswer: 'grid-template-columns: repeat(auto-fill, minmax(300px, 1fr))',
    explanation: 'auto-fill combined with minmax() automatically computes column tracks to fit available space.'
  },
  {
    topic: 'JavaScript',
    question: 'You need to perform a deep clone of a heavily nested user configuration object that contains Dates, Maps, and nested objects. What is the most robust modern approach natively available?',
    options: ['JSON.parse(JSON.stringify(obj))', 'Object.assign({}, obj)', 'The structuredClone() global function', 'Using the spread operator {...obj}'],
    correctAnswer: 'The structuredClone() global function',
    explanation: 'structuredClone() natively deep-copies complex types like Dates, Maps, and Sets.'
  },
  {
    topic: 'JavaScript',
    question: 'You are debugging a memory leak in an SPA. You suspect DOM elements are not being garbage collected. Which JS feature should you use to hold references to elements without preventing garbage collection?',
    options: ['WeakMap or WeakSet', 'Global window variables', 'Closures', 'Map or Set'],
    correctAnswer: 'WeakMap or WeakSet',
    explanation: 'WeakMap and WeakSet hold weak references, allowing garbage collection when no other references exist.'
  },
  {
    topic: 'React',
    question: 'A complex React component is re-rendering too often because a deeply nested child component updates the context. How can you prevent sibling components from re-rendering unnecessarily?',
    options: ['Wrap sibling components in useMemo or React.memo', 'Move the state to Redux instead of Context', 'Force a render block using shouldComponentUpdate', 'Use inline styles to bypass the Virtual DOM'],
    correctAnswer: 'Wrap sibling components in useMemo or React.memo',
    explanation: 'React.memo prevents functional components from re-rendering when their props have not changed.'
  },
  {
    topic: 'React',
    question: 'You are fetching data in a useEffect hook. If the user rapidly clicks between tabs, race conditions occur causing the wrong data to display. How do you fix this?',
    options: ['Use a setTimeout to delay the fetch', 'Implement a cleanup function with a boolean flag (e.g., isMounted or AbortController) to ignore stale responses', 'Use synchronous XMLHttpRequest instead of fetch', 'Move the fetch call outside the useEffect'],
    correctAnswer: 'Implement a cleanup function with a boolean flag (e.g., isMounted or AbortController) to ignore stale responses',
    explanation: 'Cleanup with AbortController or an ignore flag discards stale out-of-order responses.'
  },
  {
    topic: 'Java',
    question: 'You are building a high-throughput multi-threaded application. Multiple threads must safely update a shared integer counter. What is the most performant approach?',
    options: ['Use a standard int inside a synchronized block', 'Use the volatile keyword on the int', 'Use AtomicInteger and its incrementAndGet() method', 'Use ThreadLocal variables'],
    correctAnswer: 'Use AtomicInteger and its incrementAndGet() method',
    explanation: 'AtomicInteger uses hardware-level CAS operations for scalable lock-free updates.'
  },
  {
    topic: 'Java',
    question: 'Your application is crashing with an OutOfMemoryError. Upon analyzing the heap dump, you see a massive accumulation of objects in the Old Generation. What is the likely cause?',
    options: ['Short-lived objects are being created too quickly', 'A memory leak where static collections are holding permanent references to objects', 'The Garbage Collector is running too frequently', 'The JVM stack size is too small (-Xss)'],
    correctAnswer: 'A memory leak where static collections are holding permanent references to objects',
    explanation: 'Long-lived retained references in static collections fill Old Gen until OutOfMemoryError occurs.'
  },
  {
    topic: 'Database',
    question: 'You are designing an e-commerce database. Users complain that fetching the product catalog is extremely slow. The query filters on category_id and sorts by price. How do you optimize this?',
    options: ['Create separate indexes on category_id and price', 'Create a composite B-Tree index on (category_id, price)', 'Denormalize the database entirely to a single table', 'Use a hash index on the price column'],
    correctAnswer: 'Create a composite B-Tree index on (category_id, price)',
    explanation: 'A composite B-Tree index supports filtering by category_id and ordered retrieval by price.'
  },
  {
    topic: 'Database',
    question: 'Your financial application requires strict consistency. A user transfers money between accounts, requiring multiple SQL updates. How do you ensure partial updates never occur if the server crashes?',
    options: ['Use ACID-compliant transactions with COMMIT and ROLLBACK', 'Use NoSQL document stores with eventual consistency', 'Write the updates to a text log file first', 'Rely on the database foreign key constraints'],
    correctAnswer: 'Use ACID-compliant transactions with COMMIT and ROLLBACK',
    explanation: 'Transactions guarantee Atomicity so partial updates are rolled back on failure.'
  },
  {
    topic: 'Networking',
    question: 'Your microservices are communicating via HTTP, but experiencing high latency due to connection overhead for every request. How can you optimize the TCP connections?',
    options: ['Switch to UDP for all traffic', 'Enable HTTP Keep-Alive to reuse established TCP connections', 'Decrease the MTU size on the network interfaces', 'Use ICMP pings to warm up the connection'],
    correctAnswer: 'Enable HTTP Keep-Alive to reuse established TCP connections',
    explanation: 'HTTP Keep-Alive reuses established TCP connections across multiple requests.'
  },
  {
    topic: 'Networking',
    question: 'You are securing a corporate web application. A penetration test reveals that session cookies can be stolen via Cross-Site Scripting (XSS). What is the most effective immediate mitigation?',
    options: ['Set the HttpOnly and Secure flags on the session cookie', 'Encrypt the cookie data using Base64', 'Store the token in LocalStorage instead', 'Change the HTTP port from 80 to 443'],
    correctAnswer: 'Set the HttpOnly and Secure flags on the session cookie',
    explanation: 'HttpOnly blocks JavaScript access to cookies and Secure enforces HTTPS transmission.'
  }
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');

  await Quiz.deleteMany({});
  console.log('Cleared old questions.');

  const uniqueQuestions = deduplicateQuizQuestions([...CURATED_QUIZ_BANK, ...realWorldQuestions]);
  await Quiz.insertMany(uniqueQuestions);

  for (const topic of QUIZ_TOPICS) {
    const count = uniqueQuestions.filter((q) => q.topic === topic).length;
    console.log(`Seeded ${count} unique real-world questions for ${topic}.`);
  }

  console.log(`Successfully seeded ${uniqueQuestions.length} unique real-world questions with zero clones.`);
  process.exit(0);
}

run();
