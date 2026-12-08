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

const seedQuestions = [
  // HTML
  { topic: 'HTML', question: 'Which HTML5 element is specifically designed to group related elements in a form?', options: ['<section>', '<fieldset>', '<group>', '<div>'], correctAnswer: '<fieldset>', explanation: '<fieldset> is used to group related elements in a form, often alongside a <legend>.' },
  { topic: 'HTML', question: 'What is the correct HTML element for playing audio files?', options: ['<sound>', '<audio>', '<mp3>', '<media>'], correctAnswer: '<audio>', explanation: 'The <audio> element is the standard HTML5 element for embedding sound.' },
  { topic: 'HTML', question: 'How do you specify that an input field must be filled out before submitting a form?', options: ['validate', 'required', 'placeholder', 'important'], correctAnswer: 'required', explanation: 'The "required" attribute forces the browser to validate that the field is not empty.' },
  { topic: 'HTML', question: 'Which attribute is used to provide alternative text for an image, critical for screen readers?', options: ['title', 'alt', 'src', 'description'], correctAnswer: 'alt', explanation: 'The "alt" attribute provides alternative text for screen readers and when images fail to load.' },
  { topic: 'HTML', question: 'What is the purpose of the <head> element in an HTML document?', options: ['To display the main banner', 'To contain metadata like title, styles, and scripts', 'To define the top navigation bar', 'To store the footer information'], correctAnswer: 'To contain metadata like title, styles, and scripts', explanation: 'The <head> element contains metadata which is not displayed on the page.' },

  // CSS
  { topic: 'CSS', question: 'Which CSS property controls the text size?', options: ['text-size', 'font-style', 'font-size', 'text-style'], correctAnswer: 'font-size', explanation: 'The "font-size" property is used to specify the size of text.' },
  { topic: 'CSS', question: 'How do you center a block element horizontally using margins?', options: ['margin: center', 'margin: 0 auto', 'text-align: center', 'padding: 0 auto'], correctAnswer: 'margin: 0 auto', explanation: 'Setting the left and right margins to "auto" horizontally centers a block-level element.' },
  { topic: 'CSS', question: 'What does the CSS property "box-sizing: border-box" do?', options: ['Includes padding and border in the elements total width and height', 'Adds a border around the entire box', 'Removes all padding from the box', 'Makes the box perfectly square'], correctAnswer: 'Includes padding and border in the elements total width and height', explanation: 'It ensures that padding and borders are included in the specified width and height of an element.' },
  { topic: 'CSS', question: 'In CSS Flexbox, which property defines the alignment of items along the main axis?', options: ['align-items', 'justify-content', 'flex-direction', 'align-content'], correctAnswer: 'justify-content', explanation: 'The "justify-content" property aligns flex items along the main axis of the container.' },
  { topic: 'CSS', question: 'What is the difference between "relative" and "absolute" positioning?', options: ['Absolute is positioned relative to the viewport; relative is positioned relative to its normal position', 'Absolute is positioned relative to its closest positioned ancestor; relative is positioned relative to its normal position', 'They are the exact same thing', 'Relative takes the element out of the document flow'], correctAnswer: 'Absolute is positioned relative to its closest positioned ancestor; relative is positioned relative to its normal position', explanation: 'Absolute elements are removed from normal flow and positioned relative to the nearest positioned ancestor.' },

  // JavaScript
  { topic: 'JavaScript', question: 'Which keyword is used to declare a variable that cannot be reassigned?', options: ['var', 'let', 'const', 'static'], correctAnswer: 'const', explanation: 'Variables declared with "const" maintain a constant reference to their value.' },
  { topic: 'JavaScript', question: 'What will "typeof null" return in JavaScript?', options: ['"null"', '"undefined"', '"object"', '"number"'], correctAnswer: '"object"', explanation: 'Due to a historical bug in JavaScript, typeof null returns "object".' },
  { topic: 'JavaScript', question: 'How do you write an arrow function that returns the square of a number "x"?', options: ['x => { x * x }', 'x => x * x', 'function(x) => x * x', '(x) => return x * x'], correctAnswer: 'x => x * x', explanation: 'Arrow functions have an implicit return when written without curly braces.' },
  { topic: 'JavaScript', question: 'What is a JavaScript Promise?', options: ['An object representing the eventual completion or failure of an asynchronous operation', 'A guarantee that a function will execute immediately', 'A method to strictly type variables', 'A synchronous loop statement'], correctAnswer: 'An object representing the eventual completion or failure of an asynchronous operation', explanation: 'Promises handle asynchronous operations in JS, allowing you to attach .then() and .catch() handlers.' },
  { topic: 'JavaScript', question: 'What does the Array.prototype.map() method do?', options: ['Modifies the original array by removing items', 'Creates a new array populated with the results of calling a provided function on every element', 'Returns the first element that matches a condition', 'Sorts the array alphabetically'], correctAnswer: 'Creates a new array populated with the results of calling a provided function on every element', explanation: 'The map() method creates a brand new array by transforming each element of the original array.' },

  // React
  { topic: 'React', question: 'What is a React Hook?', options: ['A function that lets you "hook into" React state and lifecycle features from function components', 'A tool to connect React to a database', 'A method used exclusively in class components', 'A third-party routing library'], correctAnswer: 'A function that lets you "hook into" React state and lifecycle features from function components', explanation: 'Hooks (like useState and useEffect) allow functional components to manage state and side effects.' },
  { topic: 'React', question: 'Why is it important to use a unique "key" prop when rendering a list of elements in React?', options: ['It helps React identify which items have changed, are added, or are removed', 'It styles the elements uniquely', 'It encrypts the data being rendered', 'It prevents cross-site scripting (XSS) attacks'], correctAnswer: 'It helps React identify which items have changed, are added, or are removed', explanation: 'Keys help React virtual DOM reconciliation algorithm efficiently update list items.' },
  { topic: 'React', question: 'What is the purpose of the useEffect hook?', options: ['To manage complex local state', 'To perform side effects like data fetching, subscriptions, or manually changing the DOM', 'To define context providers', 'To route between different pages'], correctAnswer: 'To perform side effects like data fetching, subscriptions, or manually changing the DOM', explanation: 'useEffect is used for side effects after rendering.' },
  { topic: 'React', question: 'How do you pass data from a parent component down to a child component in React?', options: ['Using State', 'Using Props', 'Using Redux', 'Using useReducer'], correctAnswer: 'Using Props', explanation: 'Props are the standard mechanism for passing read-only data from parent to child components.' },
  { topic: 'React', question: 'What is the Virtual DOM in React?', options: ['A direct reference to the actual browser DOM', 'A lightweight JavaScript representation of the actual DOM', 'A separate database storage system', 'A plugin for Google Chrome'], correctAnswer: 'A lightweight JavaScript representation of the actual DOM', explanation: 'React uses the Virtual DOM to batch updates and minimize direct manipulations of the real DOM.' },

  // Java
  { topic: 'Java', question: 'Which principle of Object-Oriented Programming (OOP) allows a child class to inherit properties from a parent class?', options: ['Polymorphism', 'Encapsulation', 'Inheritance', 'Abstraction'], correctAnswer: 'Inheritance', explanation: 'Inheritance allows a new class to inherit attributes and methods from an existing class.' },
  { topic: 'Java', question: 'What is the difference between an Interface and an Abstract Class in Java?', options: ['Interfaces can have constructors; Abstract classes cannot', 'A class can implement multiple interfaces but can only extend one abstract class', 'Abstract classes cannot have fields', 'They are exactly the same thing'], correctAnswer: 'A class can implement multiple interfaces but can only extend one abstract class', explanation: 'Java supports multiple inheritance through interfaces, but single inheritance for classes.' },
  { topic: 'Java', question: 'What does the "static" keyword mean when applied to a method in Java?', options: ['The method cannot be overridden', 'The method belongs to the class itself rather than an instance of the class', 'The method executes asynchronously', 'The method cannot return a value'], correctAnswer: 'The method belongs to the class itself rather than an instance of the class', explanation: 'Static methods are invoked on the class directly without needing an instance.' },
  { topic: 'Java', question: 'Which Exception is thrown when an application attempts to use null in a case where an object is required?', options: ['NullPointerException', 'IllegalArgumentException', 'ClassCastException', 'IndexOutOfBoundsException'], correctAnswer: 'NullPointerException', explanation: 'A NullPointerException is thrown when code dereferences a null object reference.' },
  { topic: 'Java', question: 'What is the purpose of the JVM (Java Virtual Machine)?', options: ['To compile Java code into machine code', 'To execute Java bytecode, making Java platform-independent', 'To store Java objects in a database', 'To provide a visual user interface for Java apps'], correctAnswer: 'To execute Java bytecode, making Java platform-independent', explanation: 'The JVM executes compiled Java bytecode across different platforms.' },

  // Database
  { topic: 'Database', question: 'What does ACID stand for in the context of database transactions?', options: ['Atomicity, Consistency, Isolation, Durability', 'Automated, Correct, Indexed, Distributed', 'Asynchronous, Cascading, Isolated, Dynamic', 'Array, Collection, Integer, Double'], correctAnswer: 'Atomicity, Consistency, Isolation, Durability', explanation: 'ACID properties guarantee reliable transaction processing.' },
  { topic: 'Database', question: 'What is a Primary Key?', options: ['A key used to encrypt the database', 'A unique identifier for each record in a database table', 'The first column in every table', 'A key that links to another database'], correctAnswer: 'A unique identifier for each record in a database table', explanation: 'A primary key uniquely identifies each row in a table and cannot contain NULL.' },
  { topic: 'Database', question: 'Which SQL statement is used to retrieve unique distinct values from a table?', options: ['SELECT UNIQUE', 'SELECT DISTINCT', 'SELECT DIFFERENT', 'SELECT SEPARATE'], correctAnswer: 'SELECT DISTINCT', explanation: 'The DISTINCT keyword removes duplicate rows from query results.' },
  { topic: 'Database', question: 'What is a JOIN operation in SQL?', options: ['A way to merge two separate databases into one file', 'A method to combine rows from two or more tables based on a related column', 'A command to connect to the database server', 'An operation to add new rows to a table'], correctAnswer: 'A method to combine rows from two or more tables based on a related column', explanation: 'JOINs combine rows across related tables.' },
  { topic: 'Database', question: 'What is the main difference between a SQL (Relational) and NoSQL (Non-relational) database?', options: ['SQL scales horizontally easily, NoSQL scales vertically', 'SQL is schema-less, NoSQL requires strict schemas', 'SQL structures data in tables and rows, NoSQL stores data in documents or key-value pairs', 'NoSQL uses Structured Query Language, SQL does not'], correctAnswer: 'SQL structures data in tables and rows, NoSQL stores data in documents or key-value pairs', explanation: 'SQL uses structured tables and schemas; document NoSQL stores flexible records.' },

  // Networking
  { topic: 'Networking', question: 'What is the purpose of the DNS (Domain Name System)?', options: ['To encrypt web traffic', 'To resolve human-readable domain names (like google.com) into IP addresses', 'To route packets through the fastest physical cables', 'To assign IP addresses to devices dynamically'], correctAnswer: 'To resolve human-readable domain names (like google.com) into IP addresses', explanation: 'DNS resolves domain names into IP addresses.' },
  { topic: 'Networking', question: 'Which transport layer protocol provides reliable, ordered, and error-checked delivery of a stream of bytes?', options: ['UDP', 'ICMP', 'TCP', 'IP'], correctAnswer: 'TCP', explanation: 'TCP guarantees reliable ordered delivery.' },
  { topic: 'Networking', question: 'What does the HTTPS protocol use to encrypt data sent over the network?', options: ['SSL/TLS', 'AES-256 exclusively', 'Base64 Encoding', 'SSH'], correctAnswer: 'SSL/TLS', explanation: 'HTTPS uses TLS (formerly SSL) to encrypt traffic.' },
  { topic: 'Networking', question: 'What is a subnet mask used for?', options: ['To hide your IP address from websites', 'To determine which part of an IP address represents the network and which part represents the host', 'To assign a MAC address to a router', 'To block unauthorized traffic'], correctAnswer: 'To determine which part of an IP address represents the network and which part represents the host', explanation: 'Subnet masks separate the network prefix from the host identifier.' },
  { topic: 'Networking', question: 'What is the difference between a Router and a Switch?', options: ['A router operates at Layer 3 to connect different networks; a switch operates at Layer 2 to connect devices within the same network', 'They are exactly the same device', 'A router connects to Wi-Fi, a switch only uses cables', 'A switch assigns IP addresses, a router does not'], correctAnswer: 'A router operates at Layer 3 to connect different networks; a switch operates at Layer 2 to connect devices within the same network', explanation: 'Switches forward MAC frames within a LAN; routers forward IP packets across networks.' }
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');

  await Quiz.deleteMany({});
  console.log('Cleared all previous questions.');

  const uniqueQuestions = deduplicateQuizQuestions([...CURATED_QUIZ_BANK, ...seedQuestions]);
  await Quiz.insertMany(uniqueQuestions);

  for (const topic of QUIZ_TOPICS) {
    const count = uniqueQuestions.filter((q) => q.topic === topic).length;
    console.log(`Seeded ${count} strictly unique questions for ${topic}.`);
  }

  console.log(`Successfully seeded ${uniqueQuestions.length} unique questions with zero clones.`);
  process.exit(0);
}

run();
