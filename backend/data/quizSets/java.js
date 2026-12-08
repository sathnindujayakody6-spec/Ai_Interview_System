module.exports = [
  // Set 3 (21-30)
  {
    topic: 'Java',
    question: 'What is the difference between `==` and `.equals()` when comparing two `Integer` objects outside the -128..127 cache range?',
    options: [
      '== compares object memory references (returning false for distinct objects), whereas .equals() compares numeric value',
      '== always compares numeric value for wrapper classes',
      '.equals() compares memory addresses for Integer',
      'Integer objects throw a NullPointerException on =='
    ],
    correctAnswer: '== compares object memory references (returning false for distinct objects), whereas .equals() compares numeric value',
    explanation: 'Java caches Integer values from -128 to 127; outside that range, == checks reference identity while .equals() checks value.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of the `final` keyword when applied to a Java class (such as `public final class String`)?',
    options: [
      'Prevents any other class from subclassing (extending) it',
      'Makes all fields inside the class static automatically',
      'Allows the class to be instantiated only once (Singleton)',
      'Forces all methods inside the class to be private'
    ],
    correctAnswer: 'Prevents any other class from subclassing (extending) it',
    explanation: 'A final class cannot be extended, which helps enforce immutability and security invariants.'
  },
  {
    topic: 'Java',
    question: 'How does `String` differ from `StringBuilder` and `StringBuffer` in Java?',
    options: [
      'String is immutable; StringBuilder is mutable and non-synchronized; StringBuffer is mutable and thread-safe via synchronized methods',
      'StringBuilder is immutable and String is mutable',
      'StringBuffer is faster than StringBuilder in single-threaded loops',
      'String cannot be stored in the Java heap'
    ],
    correctAnswer: 'String is immutable; StringBuilder is mutable and non-synchronized; StringBuffer is mutable and thread-safe via synchronized methods',
    explanation: 'Use StringBuilder for single-threaded string construction and String for immutable value semantics.'
  },
  {
    topic: 'Java',
    question: 'What does Java `record` (introduced in Java 16) automatically generate for a data carrier class?',
    options: [
      'Private final fields, a canonical constructor, accessor methods, equals(), hashCode(), and toString()',
      'Mutable setter methods for every field',
      'An automatic JPA database table mapping',
      'Thread-safe synchronized locks on every getter'
    ],
    correctAnswer: 'Private final fields, a canonical constructor, accessor methods, equals(), hashCode(), and toString()',
    explanation: 'Records eliminate boilerplate for immutable data-transfer objects.'
  },
  {
    topic: 'Java',
    question: 'What is "autoboxing" in Java?',
    options: [
      'Automatic compiler conversion between primitive types (e.g. int) and their corresponding wrapper classes (e.g. Integer)',
      'Automatic wrapping of checked exceptions into RuntimeException',
      'Packing compiled .class files into a .jar archive',
      'Garbage-collecting unused stack frames'
    ],
    correctAnswer: 'Automatic compiler conversion between primitive types (e.g. int) and their corresponding wrapper classes (e.g. Integer)',
    explanation: 'Autoboxing and unboxing let primitives work seamlessly with generic collections like List<Integer>.'
  },
  {
    topic: 'Java',
    question: 'Which Java collection maintains insertion order AND provides O(1) average lookup by key?',
    options: ['LinkedHashMap', 'TreeMap', 'HashSet', 'PriorityQueue'],
    correctAnswer: 'LinkedHashMap',
    explanation: 'LinkedHashMap pairs a hash table with a doubly linked list to preserve insertion (or access) order.'
  },
  {
    topic: 'Java',
    question: 'What is the time complexity of `TreeMap.get(key)` in Java?',
    options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
    correctAnswer: 'O(log n)',
    explanation: 'TreeMap is backed by a Red-Black self-balancing binary search tree, giving O(log n) lookup.'
  },
  {
    topic: 'Java',
    question: 'Why does `HashMap` in Java 8+ convert long hash-bucket linked lists into balanced red-black trees when a bucket exceeds 8 entries?',
    options: [
      'To improve worst-case lookup performance under hash collisions from O(n) down to O(log n)',
      'To sort all map keys alphabetically on insertion',
      'To make HashMap safe for concurrent multi-threaded writes',
      'To reduce memory usage for empty buckets'
    ],
    correctAnswer: 'To improve worst-case lookup performance under hash collisions from O(n) down to O(log n)',
    explanation: 'Treeifying collision buckets mitigates hash-flooding degradation.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `throw` and `throws` in Java?',
    options: [
      'throw explicitly throws an exception instance inside a method, whereas throws declares in the method signature which checked exceptions it may propagate',
      'throws catches exceptions inside a try block',
      'throw can only be used in constructors',
      'Both keywords are interchangeable synonyms'
    ],
    correctAnswer: 'throw explicitly throws an exception instance inside a method, whereas throws declares in the method signature which checked exceptions it may propagate',
    explanation: 'throw executes an exception jump; throws warns callers at compile time.'
  },
  {
    topic: 'Java',
    question: 'What happens if a `finally` block contains a `return` statement after a `try` block throws an exception?',
    options: [
      'The finally return overrides and suppresses the thrown exception, which is considered an anti-pattern',
      'The original exception still propagates and finally return is ignored',
      'The JVM throws a CompileError at runtime',
      'Both the exception and return value are returned together'
    ],
    correctAnswer: 'The finally return overrides and suppresses the thrown exception, which is considered an anti-pattern',
    explanation: 'Never return inside finally because it silently swallows exceptions thrown in try/catch.'
  },

  // Set 4 (31-40)
  {
    topic: 'Java',
    question: 'What is a Functional Interface in Java (annotated with `@FunctionalInterface`)?',
    options: [
      'An interface with exactly one abstract method, allowing it to be implemented using a lambda expression or method reference',
      'An interface containing only static fields and zero methods',
      'An abstract class with private constructors',
      'Any class inside java.util.function package'
    ],
    correctAnswer: 'An interface with exactly one abstract method, allowing it to be implemented using a lambda expression or method reference',
    explanation: 'Examples include Runnable, Comparator<T>, Predicate<T>, and Function<T, R>.'
  },
  {
    topic: 'Java',
    question: 'In Java Streams, what is the difference between `map()` and `flatMap()`?',
    options: [
      'map transforms each element 1-to-1, whereas flatMap transforms each element into a Stream and flattens nested streams into one stream',
      'flatMap only works on integer arrays',
      'map sorts elements whereas flatMap filters nulls',
      'flatMap is an eager terminal operation'
    ],
    correctAnswer: 'map transforms each element 1-to-1, whereas flatMap transforms each element into a Stream and flattens nested streams into one stream',
    explanation: 'flatMap flattens Stream<Stream<T>> or Stream<List<T>> into a single Stream<T>.'
  },
  {
    topic: 'Java',
    question: 'What happens if you call a terminal operation twice on the same Java `Stream` instance?',
    options: [
      'It throws IllegalStateException: stream has already been operated upon or closed',
      'It re-reads the source collection cleanly',
      'It returns an empty Optional automatically',
      'It duplicates the output list'
    ],
    correctAnswer: 'It throws IllegalStateException: stream has already been operated upon or closed',
    explanation: 'Java Streams are single-use pipelines and cannot be reused after a terminal operation.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `Runnable` and `Callable<V>` in Java concurrency?',
    options: [
      'Callable<V> can return a typed result and throw checked exceptions, whereas Runnable returns void and cannot throw checked exceptions',
      'Runnable runs asynchronously while Callable always blocks the main thread',
      'Callable cannot be submitted to an ExecutorService',
      'Runnable automatically returns a Future<String>'
    ],
    correctAnswer: 'Callable<V> can return a typed result and throw checked exceptions, whereas Runnable returns void and cannot throw checked exceptions',
    explanation: 'ExecutorService.submit(Callable<V>) returns a Future<V> carrying the result or exception.'
  },
  {
    topic: 'Java',
    question: 'What is `CompletableFuture` used for in modern Java asynchronous programming?',
    options: [
      'Composing non-blocking async stages (thenApply, thenCompose, allOf) and handling async errors cleanly',
      'Managing JDBC database connection pools synchronously',
      'Compiling Java bytecode ahead of time',
      'Replacing HashMap with lock-free arrays'
    ],
    correctAnswer: 'Composing non-blocking async stages (thenApply, thenCompose, allOf) and handling async errors cleanly',
    explanation: 'CompletableFuture overcomes blocking Future.get() limitations with composable pipelines.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of Java Virtual Threads (Project Loom, Java 21)?',
    options: [
      'Lightweight JVM-managed threads that let servers handle millions of concurrent blocking I/O tasks with minimal OS thread overhead',
      'Hardware GPU shader threads for graphics',
      'Eliminating garbage collection from the JVM',
      'Running JavaScript directly inside Swing UI'
    ],
    correctAnswer: 'Lightweight JVM-managed threads that let servers handle millions of concurrent blocking I/O tasks with minimal OS thread overhead',
    explanation: 'Virtual threads mount onto a small pool of carrier platform threads and park cheaply during blocking I/O.'
  },
  {
    topic: 'Java',
    question: 'What happens in Java when you iterate over an `ArrayList` using a `for-each` loop and call `list.remove(item)` directly?',
    options: [
      'Throws ConcurrentModificationException due to the fail-fast iterator modCount check',
      'Safely removes the element without error',
      'Skips the entire loop body',
      'Deletes all elements in the list'
    ],
    correctAnswer: 'Throws ConcurrentModificationException due to the fail-fast iterator modCount check',
    explanation: 'Use Iterator.remove() or list.removeIf(predicate) to safely remove items during iteration.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `Stack` memory and `Heap` memory in the JVM?',
    options: [
      'Each thread has its own Stack for local primitives/references and call frames, whereas the Heap is shared across threads for objects and arrays',
      'Objects are always allocated on the thread Stack by default',
      'The Heap is cleared automatically every time a method returns',
      'Stack memory is shared globally across all threads'
    ],
    correctAnswer: 'Each thread has its own Stack for local primitives/references and call frames, whereas the Heap is shared across threads for objects and arrays',
    explanation: 'Thread stacks store method frames; the shared heap holds object instances managed by GC.'
  },
  {
    topic: 'Java',
    question: 'Which JVM memory region (introduced in Java 8 replacing PermGen) stores class metadata in native memory?',
    options: ['Metaspace', 'Eden Space', 'Survivor Space', 'CodeCache'],
    correctAnswer: 'Metaspace',
    explanation: 'Metaspace holds loaded class structures in native memory instead of the fixed-size PermGen heap region.'
  },
  {
    topic: 'Java',
    question: 'What is "method overloading" versus "method overriding" in Java?',
    options: [
      'Overloading is compile-time polymorphism (same method name, different parameter list); overriding is runtime polymorphism (subclass redefines superclass method)',
      'Overriding happens at compile time only',
      'Overloading requires inheritance between two classes',
      'Overriding changes only the parameter types while keeping return type unrelated'
    ],
    correctAnswer: 'Overloading is compile-time polymorphism (same method name, different parameter list); overriding is runtime polymorphism (subclass redefines superclass method)',
    explanation: 'Overloading resolves by static signature at compile time; overriding dispatches dynamically on runtime object type.'
  },

  // Set 5 (41-50)
  {
    topic: 'Java',
    question: 'Can a `static` method in a Java class be overridden by a subclass?',
    options: [
      'No; static methods belong to the class and are hidden (method hiding), not dynamically overridden at runtime',
      'Yes; @Override works identically on static methods',
      'Only if the subclass is abstract',
      'Only when using interfaces'
    ],
    correctAnswer: 'No; static methods belong to the class and are hidden (method hiding), not dynamically overridden at runtime',
    explanation: 'Calling a static method resolves based on the reference/class type at compile time, not runtime instance type.'
  },
  {
    topic: 'Java',
    question: 'What does `super(...)` inside a Java subclass constructor do?',
    options: [
      'Explicitly invokes a parent class constructor and must be the first statement (prior to Java 22 flexible constructors)',
      'Calls the Object.finalize() destructor',
      'Accesses private fields of sibling classes',
      'Creates a deep copy of the subclass'
    ],
    correctAnswer: 'Explicitly invokes a parent class constructor and must be the first statement (prior to Java 22 flexible constructors)',
    explanation: 'Subclass initialization chains up to its parent constructor via super().'
  },
  {
    topic: 'Java',
    question: 'Why is `char[]` sometimes preferred over `String` for temporarily holding passwords in Java security code?',
    options: [
      'A char[] can be explicitly overwritten with zeros immediately after use, whereas immutable Strings linger in the heap/string pool until GC',
      'char[] automatically encrypts characters with SHA-256',
      'String objects cannot store special characters like @ or !',
      'char[] is never readable in heap memory'
    ],
    correctAnswer: 'A char[] can be explicitly overwritten with zeros immediately after use, whereas immutable Strings linger in the heap/string pool until GC',
    explanation: 'Clearing sensitive char[] arrays shrinks the window where plaintext secrets appear in memory dumps.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of `String.intern()` in Java?',
    options: [
      'Returns the canonical reference from the JVM String Pool, adding the string if not already present',
      'Translates strings into internationalized locales',
      'Converts a String into a byte[] array',
      'Trims leading and trailing whitespace'
    ],
    correctAnswer: 'Returns the canonical reference from the JVM String Pool, adding the string if not already present',
    explanation: 'intern() deduplicates equal String values onto a single pooled instance.'
  },
  {
    topic: 'Java',
    question: 'Which Java keyword guarantees mutual exclusion so only one thread executes a block or method on a monitor lock at a time?',
    options: ['synchronized', 'volatile', 'transient', 'native'],
    correctAnswer: 'synchronized',
    explanation: 'synchronized acquires an intrinsic monitor lock providing both mutual exclusion and memory visibility.'
  },
  {
    topic: 'Java',
    question: 'What causes a Java deadlock between two threads?',
    options: [
      'Thread A holds Lock 1 waiting for Lock 2 while Thread B holds Lock 2 waiting for Lock 1 (circular wait)',
      'Two threads reading the same volatile boolean concurrently',
      'Calling Thread.sleep(100) inside main()',
      'Using ConcurrentHashMap with 4 threads'
    ],
    correctAnswer: 'Thread A holds Lock 1 waiting for Lock 2 while Thread B holds Lock 2 waiting for Lock 1 (circular wait)',
    explanation: 'Consistent global lock ordering or timed tryLock() prevents circular lock deadlocks.'
  },
  {
    topic: 'Java',
    question: 'What does `ThreadLocal<T>` provide in multi-threaded Java applications?',
    options: [
      'Gives each thread its own isolated copy of a variable (like per-request user context) without sharing across threads',
      'Broadcasts variable updates immediately to all threads',
      'Persists variables across JVM restarts',
      'Locks every object inside the thread stack'
    ],
    correctAnswer: 'Gives each thread its own isolated copy of a variable (like per-request user context) without sharing across threads',
    explanation: 'Remember to call threadLocal.remove() when reusing pooled worker threads to avoid memory leaks.'
  },
  {
    topic: 'Java',
    question: 'Which Java `enum` capability makes Java enums much more powerful than C-style integer constants?',
    options: [
      'Java enums are full type-safe classes that can declare fields, constructors, and methods',
      'Java enums can extend arbitrary abstract classes',
      'Java enums are mutable at runtime',
      'Java enums serialize as raw arrays automatically'
    ],
    correctAnswer: 'Java enums are full type-safe classes that can declare fields, constructors, and methods',
    explanation: 'Each Java enum constant is a singleton object instance capable of encapsulating rich behavior.'
  },
  {
    topic: 'Java',
    question: 'What is `sealed` class/interface in Java 17?',
    options: [
      'Restricts which specific subclasses or implementations are permitted to extend or implement it via `permits`',
      'Prevents reflection from inspecting public methods',
      'Makes every field in the class transient',
      'Automatically converts the class into a final Singleton'
    ],
    correctAnswer: 'Restricts which specific subclasses or implementations are permitted to extend or implement it via `permits`',
    explanation: 'Sealed hierarchies enable exhaustive pattern matching in switch expressions.'
  },
  {
    topic: 'Java',
    question: 'What does `List.of("a", "b")` (introduced in Java 9) return compared to `Arrays.asList("a", "b")`?',
    options: [
      'An unmodifiable list that disallows both resizing and set() modifications (and forbids null elements)',
      'A mutable ArrayList supporting add() and remove()',
      'A synchronized LinkedList',
      'A list that allows null elements and dynamic resizing'
    ],
    correctAnswer: 'An unmodifiable list that disallows both resizing and set() modifications (and forbids null elements)',
    explanation: 'List.of() creates truly unmodifiable null-hostile collections, whereas Arrays.asList() allows set() and nulls.'
  },

  // Set 6 (51-60)
  {
    topic: 'Java',
    question: 'What is "type erasure" in Java Generics?',
    options: [
      'Generic type parameters (like <String>) are checked at compile time and erased to raw types/bounds (like Object) in runtime bytecode',
      'Java deletes unused generic classes from the JAR file',
      'Variables lose their runtime types when serialized to JSON',
      'Primitive ints are erased into Strings at runtime'
    ],
    correctAnswer: 'Generic type parameters (like <String>) are checked at compile time and erased to raw types/bounds (like Object) in runtime bytecode',
    explanation: 'Type erasure preserves backwards compatibility with pre-generics JVM bytecode, which is why `new T()` is disallowed.'
  },
  {
    topic: 'Java',
    question: 'In Java Generics, what does `? extends Number` (upper-bounded wildcard) allow vs `? super Integer` (lower-bounded)?',
    options: [
      'Producer Extends, Consumer Super (PECS): `? extends Number` safely reads Numbers; `? super Integer` safely writes Integers',
      '`? extends Number` allows adding Double and Float safely',
      '`? super Integer` guarantees elements read out are Integer',
      'Both wildcards mean exact invariance'
    ],
    correctAnswer: 'Producer Extends, Consumer Super (PECS): `? extends Number` safely reads Numbers; `? super Integer` safely writes Integers',
    explanation: 'The PECS rule explains why List<? extends Number> is read-safe and List<? super Integer> is write-safe.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `Error` and `Exception` in the Java `Throwable` hierarchy?',
    options: [
      'Error signals serious JVM/system failures (like OutOfMemoryError or StackOverflowError) applications generally should not catch, whereas Exception represents recoverable conditions',
      'Error is a checked throwable that must be declared in throws',
      'Exception cannot be caught in try/catch blocks',
      'Error only happens during javac compilation'
    ],
    correctAnswer: 'Error signals serious JVM/system failures (like OutOfMemoryError or StackOverflowError) applications generally should not catch, whereas Exception represents recoverable conditions',
    explanation: 'Both extend Throwable, but Error indicates fatal VM/environment issues.'
  },
  {
    topic: 'Java',
    question: 'Which Java `java.time` class represents a date-time with a specific time zone (such as `Asia/Colombo` or `America/New_York`) including DST rules?',
    options: ['ZonedDateTime', 'LocalDateTime', 'Instant', 'LocalDate'],
    correctAnswer: 'ZonedDateTime',
    explanation: 'ZonedDateTime handles regional ZoneId rules and Daylight Saving transitions, unlike LocalDateTime.'
  },
  {
    topic: 'Java',
    question: 'What does `BlockingQueue` (such as `ArrayBlockingQueue`) solve in Java producer-consumer pipelines?',
    options: [
      'Thread-safely queues items and automatically blocks producers when full or consumers when empty without manual wait/notify loops',
      'Prevents exceptions from ever being thrown in worker threads',
      'Sorts queued messages by alphabetical priority automatically',
      'Persists queue items to disk on JVM shutdown'
    ],
    correctAnswer: 'Thread-safely queues items and automatically blocks producers when full or consumers when empty without manual wait/notify loops',
    explanation: 'BlockingQueue handles thread coordination cleanly for ThreadPoolExecutor and worker pipelines.'
  },
  {
    topic: 'Java',
    question: 'Why should `BigDecimal` be used instead of `double` for financial currency calculations in Java?',
    options: [
      'double uses binary floating-point which introduces rounding errors like 0.1 + 0.2 != 0.3, whereas BigDecimal provides exact base-10 arithmetic',
      'BigDecimal is stored directly in CPU registers faster than double',
      'double cannot represent numbers larger than 1,000,000',
      'BigDecimal automatically converts currencies using live exchange rates'
    ],
    correctAnswer: 'double uses binary floating-point which introduces rounding errors like 0.1 + 0.2 != 0.3, whereas BigDecimal provides exact base-10 arithmetic',
    explanation: 'Always construct BigDecimal from String (new BigDecimal("19.99")) for exact monetary precision.'
  },
  {
    topic: 'Java',
    question: 'What does `Collectors.groupingBy(Employee::getDept)` do at the end of a Java Stream pipeline?',
    options: [
      'Collects stream elements into a Map<Department, List<Employee>> grouped by department',
      'Filters out duplicate employees',
      'Sorts employees by department in place',
      'Counts only distinct departments as an integer'
    ],
    correctAnswer: 'Collects stream elements into a Map<Department, List<Employee>> grouped by department',
    explanation: 'Collectors.groupingBy aggregates stream items into grouped maps concisely.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of `WeakHashMap` in Java?',
    options: [
      'Automatically removes entries once their key objects are no longer strongly referenced elsewhere, preventing cache memory leaks',
      'Stores keys in weak sorted order',
      'Allows null keys to be garbage collected only on exit',
      'Provides thread-safe locking with weak locks'
    ],
    correctAnswer: 'Automatically removes entries once their key objects are no longer strongly referenced elsewhere, preventing cache memory leaks',
    explanation: 'WeakHashMap wraps keys in WeakReferences, useful for metadata caches tied to object lifetimes.'
  },
  {
    topic: 'Java',
    question: 'What is the access visibility of a class member in Java when NO access modifier (`public`, `protected`, `private`) is written?',
    options: [
      'Package-private (accessible only to classes within the same package)',
      'Public across all packages',
      'Private to the declaring class only',
      'Protected for subclasses across all packages'
    ],
    correctAnswer: 'Package-private (accessible only to classes within the same package)',
    explanation: 'Default (package-private) visibility grants access to classes in the same package only.'
  },
  {
    topic: 'Java',
    question: 'How does `ReentrantLock` offer more flexibility than Java `synchronized` blocks?',
    options: [
      'Supports non-blocking tryLock(), interruptible lock acquisition, fairness policies, and multiple Condition queues',
      'Automatically unlocks even if you forget unlock() without finally',
      'Cannot cause deadlocks under any circumstances',
      'Works across separate physical JVM servers over TCP'
    ],
    correctAnswer: 'Supports non-blocking tryLock(), interruptible lock acquisition, fairness policies, and multiple Condition queues',
    explanation: 'Always release ReentrantLock inside a try { ... } finally { lock.unlock(); } block.'
  },

  // Set 7 (61-70)
  {
    topic: 'Java',
    question: 'What is "Dependency Injection" in Java frameworks like Spring Boot?',
    options: [
      'An IoC pattern where dependencies are provided to a class (typically via constructor) by a container rather than instantiated internally with `new`',
      'Injecting SQL queries directly into String templates',
      'Loading native C++ DLL libraries via JNI',
      'Downloading Maven JARs at runtime dynamically'
    ],
    correctAnswer: 'An IoC pattern where dependencies are provided to a class (typically via constructor) by a container rather than instantiated internally with `new`',
    explanation: 'Constructor injection decouples components and makes unit testing with mocks straightforward.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `ArrayDeque` and `Stack` (`java.util.Stack`) in Java?',
    options: [
      'ArrayDeque is faster and non-synchronized (recommended for stacks/queues), whereas legacy java.util.Stack extends synchronized Vector',
      'Stack is faster and lock-free',
      'ArrayDeque only supports FIFO queues, not LIFO stacks',
      'ArrayDeque allows storing null elements'
    ],
    correctAnswer: 'ArrayDeque is faster and non-synchronized (recommended for stacks/queues), whereas legacy java.util.Stack extends synchronized Vector',
    explanation: 'Java Javadocs recommend ArrayDeque over legacy Vector-backed Stack for single-threaded stacks.'
  },
  {
    topic: 'Java',
    question: 'What does `CountDownLatch` in `java.util.concurrent` allow threads to do?',
    options: [
      'Allows one or more threads to wait until a set of operations being performed in other threads decrements the latch count to zero',
      'Automatically restarts crashed threads',
      'Limits CPU core usage to 1 thread',
      'Resets repeatedly after reaching zero (unlike CyclicBarrier)'
    ],
    correctAnswer: 'Allows one or more threads to wait until a set of operations being performed in other threads decrements the latch count to zero',
    explanation: 'CountDownLatch is a one-shot synchronization barrier; CyclicBarrier can reset and be reused.'
  },
  {
    topic: 'Java',
    question: 'What happens if a Java object has a circular reference (`a.ref = b; b.ref = a;`) and becomes unreachable from all GC roots?',
    options: [
      'The JVM Garbage Collector still collects both objects cleanly because tracing GC checks reachability from GC roots, not reference counts',
      'Both objects leak permanently in the Java heap',
      'The JVM throws a CircularReferenceError',
      'Only one of the two objects can be collected'
    ],
    correctAnswer: 'The JVM Garbage Collector still collects both objects cleanly because tracing GC checks reachability from GC roots, not reference counts',
    explanation: 'Tracing collectors (G1GC, ZGC) reclaim unreachable islands regardless of cyclic references.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of the `@Override` annotation in Java?',
    options: [
      'Instructs the compiler to verify at compile time that the method actually overrides a superclass or interface method',
      'Forces private methods to become public',
      'Changes the runtime dispatch priority of the method',
      'Allows overloading methods by return type only'
    ],
    correctAnswer: 'Instructs the compiler to verify at compile time that the method actually overrides a superclass or interface method',
    explanation: '@Override catches accidental signature typos at compile time instead of silently creating an overload.'
  },
  {
    topic: 'Java',
    question: 'What is "reflection" in Java (`java.lang.reflect`) and what is its main trade-off?',
    options: [
      'Allows inspecting and invoking classes/methods/fields dynamically at runtime, at the cost of slower performance and bypassed compile-time checks',
      'Automatically clones objects across network sockets',
      'Optimizes hot loops using JIT inlining',
      'Replaces Garbage Collection in Java 17'
    ],
    correctAnswer: 'Allows inspecting and invoking classes/methods/fields dynamically at runtime, at the cost of slower performance and bypassed compile-time checks',
    explanation: 'Frameworks like Spring and Jackson use reflection for DI and serialization, though startup/runtime cost must be managed.'
  },
  {
    topic: 'Java',
    question: 'Which Java `Set` implementation guarantees elements are maintained in sorted natural (or Comparator) order?',
    options: ['TreeSet', 'HashSet', 'LinkedHashSet', 'CopyOnWriteArraySet'],
    correctAnswer: 'TreeSet',
    explanation: 'TreeSet stores unique elements in a Red-Black tree in sorted order.'
  },
  {
    topic: 'Java',
    question: 'What does `Comparator.comparing(User::getName).thenComparingInt(User::getAge)` do?',
    options: [
      'Sorts Users primarily by name and breaks ties by age',
      'Filters out Users whose names are null',
      'Groups Users into a HashMap by name',
      'Mutates each User age to match name length'
    ],
    correctAnswer: 'Sorts Users primarily by name and breaks ties by age',
    explanation: 'Comparator combinators build clean multi-field sort chains.'
  },
  {
    topic: 'Java',
    question: 'What happens in Java when an interface declares a `default` method (introduced in Java 8)?',
    options: [
      'Existing implementing classes inherit the default implementation without breaking backwards compatibility, while still able to override it',
      'The interface becomes an abstract class and loses multiple-inheritance support',
      'Every implementing class must override the default method',
      'Default methods cannot call other methods on the interface'
    ],
    correctAnswer: 'Existing implementing classes inherit the default implementation without breaking backwards compatibility, while still able to override it',
    explanation: 'Default methods allowed Java 8 to add Stream/forEach methods to Collection interfaces safely.'
  },
  {
    topic: 'Java',
    question: 'What does `CopyOnWriteArrayList` optimize for in Java concurrent applications?',
    options: [
      'Scenarios with very frequent thread-safe reads/iterations and rare writes, by copying the backing array on each mutation',
      'Heavy write-intensive sorting pipelines',
      'Lock-free integer increments',
      'Key-value caching with TTL expiration'
    ],
    correctAnswer: 'Scenarios with very frequent thread-safe reads/iterations and rare writes, by copying the backing array on each mutation',
    explanation: 'CopyOnWriteArrayList makes snapshot iterations lock-free at the expense of O(n) copy overhead on writes.'
  },

  // Set 8 (71-80)
  {
    topic: 'Java',
    question: 'What is the difference between `ClassNotFoundException` and `NoClassDefFoundError` in Java?',
    options: [
      'ClassNotFoundException occurs when dynamically loading a class by name (e.g. Class.forName); NoClassDefFoundError occurs when a class was present at compile time but missing at runtime',
      'Both are identical checked exceptions',
      'NoClassDefFoundError only happens for primitive types',
      'ClassNotFoundException is an unchecked JVM Error'
    ],
    correctAnswer: 'ClassNotFoundException occurs when dynamically loading a class by name (e.g. Class.forName); NoClassDefFoundError occurs when a class was present at compile time but missing at runtime',
    explanation: 'NoClassDefFoundError commonly signals missing runtime classpath dependencies or failed static initializers.'
  },
  {
    topic: 'Java',
    question: 'What is a Java "Method Reference" (`System.out::println`)?',
    options: [
      'Shorthand lambda syntax referencing an existing method or constructor directly',
      'A pointer to native C memory addresses',
      'A static reflection proxy object',
      'A synchronized method lock handle'
    ],
    correctAnswer: 'Shorthand lambda syntax referencing an existing method or constructor directly',
    explanation: 'Method references (Class::method, obj::method, Class::new) simplify lambdas that simply delegate to one method.'
  },
  {
    topic: 'Java',
    question: 'What does `Stream.parallel()` (or `parallelStream()`) use under the hood by default to execute tasks?',
    options: [
      'The shared `ForkJoinPool.commonPool()`',
      'A dedicated OS process per stream element',
      'Virtual Threads exclusively',
      'Single-threaded event loops'
    ],
    correctAnswer: 'The shared `ForkJoinPool.commonPool()`',
    explanation: 'Because parallelStream() shares the global commonPool, avoid blocking I/O inside parallel streams.'
  },
  {
    topic: 'Java',
    question: 'Why must a class whose instances are used as keys in a `HashMap` be effectively immutable with respect to fields used in `equals()` and `hashCode()`?',
    options: [
      'If a key mutates after insertion so its hashCode changes, HashMap looks in the wrong bucket and cannot find the entry anymore',
      'HashMap throws a CompileError on mutable classes',
      'Mutating a key deletes every entry in the HashMap',
      'HashMap re-hashes the entire table on every getter call'
    ],
    correctAnswer: 'If a key mutates after insertion so its hashCode changes, HashMap looks in the wrong bucket and cannot find the entry anymore',
    explanation: 'Immutable keys (like String, Integer, or Records) guarantee stable hash buckets.'
  },
  {
    topic: 'Java',
    question: 'What is the role of the `JIT (Just-In-Time)` compiler in the HotSpot JVM?',
    options: [
      'Compiles frequently executed ("hot") bytecode paths into optimized native machine code at runtime',
      'Translates Java source files (.java) directly into Python',
      'Replaces the javac compiler so .java files run without bytecode',
      'Compresses JAR archives on disk'
    ],
    correctAnswer: 'Compiles frequently executed ("hot") bytecode paths into optimized native machine code at runtime',
    explanation: 'HotSpot JIT performs inlining, escape analysis, and loop unrolling for hot code paths.'
  },
  {
    topic: 'Java',
    question: 'What does `Escape Analysis` in the HotSpot JVM allow the JIT compiler to optimize?',
    options: [
      'Allocating short-lived non-escaping objects on the stack (or scalar replacing their fields) and eliding unnecessary synchronization locks',
      'Escaping SQL injection strings automatically',
      'Moving static variables into Metaspace',
      'Skipping class verification on startup'
    ],
    correctAnswer: 'Allocating short-lived non-escaping objects on the stack (or scalar replacing their fields) and eliding unnecessary synchronization locks',
    explanation: 'If an object never escapes a method/thread, JVM JIT can avoid heap allocation and GC pressure.'
  },
  {
    topic: 'Java',
    question: 'Which Java `ExecutorService` factory creates a pool with a fixed number of worker threads backed by an unbounded queue?',
    options: [
      'Executors.newFixedThreadPool(n)',
      'Executors.newCachedThreadPool()',
      'Executors.newSingleThreadScheduledExecutor()',
      'Executors.newWorkStealingPool(1)'
    ],
    correctAnswer: 'Executors.newFixedThreadPool(n)',
    explanation: 'newFixedThreadPool(n) bounds active threads to n, though in production explicit ThreadPoolExecutor bounds prevent queue OOM.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of `Semaphore` in `java.util.concurrent`?',
    options: [
      'Controls access to a shared resource pool by maintaining a fixed number of permits (`acquire()` / `release()`)',
      'Guarantees only one JVM instance runs per machine',
      'Encrypts inter-thread messages',
      'Replaces try/catch blocks in async code'
    ],
    correctAnswer: 'Controls access to a shared resource pool by maintaining a fixed number of permits (`acquire()` / `release()`)',
    explanation: 'Semaphores limit concurrency (e.g., max N concurrent database connections or API calls).'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `peek()` and `poll()` on a Java `Queue`?',
    options: [
      'peek() inspects the head element without removing it, whereas poll() retrieves and removes the head element (returning null if empty)',
      'poll() throws NoSuchElementException on an empty queue',
      'peek() removes all elements from the queue',
      'Both methods always remove the tail element'
    ],
    correctAnswer: 'peek() inspects the head element without removing it, whereas poll() retrieves and removes the head element (returning null if empty)',
    explanation: 'Unlike element() and remove() which throw when empty, peek() and poll() return null cleanly.'
  },
  {
    topic: 'Java',
    question: 'What does `var` (local variable type inference, Java 10+) do at compile time?',
    options: [
      'Infers the static type from the initializer expression at compile time while keeping Java strictly statically typed',
      'Makes the variable dynamically typed like JavaScript var',
      'Allows reassigning a String to an int variable later',
      'Works on class fields and method return types too'
    ],
    correctAnswer: 'Infers the static type from the initializer expression at compile time while keeping Java strictly statically typed',
    explanation: '`var` only works for initialized local variables and preserves full compile-time type safety.'
  },

  // Set 9 (81-90)
  {
    topic: 'Java',
    question: 'In Java 14+, what helpful information does a `NullPointerException` automatically print (`ShowCodeDetailsInExceptionMessages`)?',
    options: [
      'The exact variable or method chain expression that evaluated to null on that line',
      'A full dump of all Heap objects',
      'Suggested automatic null-check code patches',
      'The OS user password hash'
    ],
    correctAnswer: 'The exact variable or method chain expression that evaluated to null on that line',
    explanation: 'Helpful NPE messages identify precisely which dereference (e.g. `user.getAddress()`) was null.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `String.isEmpty()` and `String.isBlank()` (Java 11+)?',
    options: [
      'isEmpty() returns true only when length == 0, whereas isBlank() returns true when empty OR containing only whitespace characters',
      'isBlank() throws NullPointerException less often than isEmpty()',
      'isEmpty() ignores spaces and tabs automatically',
      'Both methods behave identically on "   "'
    ],
    correctAnswer: 'isEmpty() returns true only when length == 0, whereas isBlank() returns true when empty OR containing only whitespace characters',
    explanation: '"   ".isBlank() is true, whereas "   ".isEmpty() is false.'
  },
  {
    topic: 'Java',
    question: 'Why does `Arrays.asList(new int[]{1, 2, 3}).size()` return `1` instead of `3` in Java?',
    options: [
      'Because primitive `int[]` is treated as a single object reference (`List<int[]>`), whereas `Integer[]` boxes into `List<Integer>` of size 3',
      'Because Arrays.asList drops duplicate primitives',
      'Because int arrays cannot be passed to varargs methods',
      'Because Arrays.asList only reads the first element'
    ],
    correctAnswer: 'Because primitive `int[]` is treated as a single object reference (`List<int[]>`), whereas `Integer[]` boxes into `List<Integer>` of size 3',
    explanation: 'Generics cannot hold primitive `int`, so Arrays.asList(int[]) creates a 1-element list containing the array itself.'
  },
  {
    topic: 'Java',
    question: 'What does `Collections.unmodifiableList(backingList)` guarantee versus `List.copyOf(backingList)`?',
    options: [
      'unmodifiableList is a read-only view that still reflects mutations made to backingList, whereas List.copyOf creates an independent immutable snapshot',
      'unmodifiableList makes a deep copy of all elements',
      'List.copyOf allows calling add() on the copy',
      'Both allow null elements freely'
    ],
    correctAnswer: 'unmodifiableList is a read-only view that still reflects mutations made to backingList, whereas List.copyOf creates an independent immutable snapshot',
    explanation: 'Use List.copyOf() when you need a true defensive immutable copy.'
  },
  {
    topic: 'Java',
    question: 'Which Java `Object` method must be called inside a `synchronized` block when coordinating threads waiting for a condition, and why is `notifyAll()` generally safer than `notify()`?',
    options: [
      'wait()/notifyAll(); notifyAll() wakes all waiting threads so a wrong-condition thread does not swallow a single wakeup signal',
      'sleep()/wake(); wake() terminates blocked threads',
      'yield()/resume(); resume() runs without holding any monitor',
      'join()/detach(); detach() skips monitor ownership'
    ],
    correctAnswer: 'wait()/notifyAll(); notifyAll() wakes all waiting threads so a wrong-condition thread does not swallow a single wakeup signal',
    explanation: 'Always check wait conditions inside a `while (!condition)` loop to guard against spurious wakeups.'
  },
  {
    topic: 'Java',
    question: 'What is "spurious wakeup" when using `Object.wait()` in Java?',
    options: [
      'A waiting thread waking up without notify() or interrupt(), which is why wait() must always be wrapped in a `while` loop re-checking the condition',
      'A thread waking up after JVM shutdown',
      'A deadlock caused by volatile fields',
      'A timer firing 1 millisecond early'
    ],
    correctAnswer: 'A waiting thread waking up without notify() or interrupt(), which is why wait() must always be wrapped in a `while` loop re-checking the condition',
    explanation: 'Using `while (!ready) lock.wait();` instead of `if` handles both spurious wakeups and stolen signals.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of Java `Properties` or `ResourceBundle` classes?',
    options: [
      'Loading key-value configuration settings or localized UI strings from `.properties` files',
      'Managing JVM heap garbage collection flags',
      'Compiling SQL stored procedures',
      'Encrypting TLS network sockets'
    ],
    correctAnswer: 'Loading key-value configuration settings or localized UI strings from `.properties` files',
    explanation: 'Properties and ResourceBundle handle externalized config and i18n message bundles.'
  },
  {
    topic: 'Java',
    question: 'How does `Pattern.compile(regex)` improve performance inside loops in Java compared to `str.matches(regex)`?',
    options: [
      'Compiling the Pattern once outside the loop avoids recompiling the regex finite automaton on every iteration',
      'Pattern.compile runs regex matching on the GPU',
      'str.matches() throws an exception inside loops',
      'Pattern.compile caches every input string forever'
    ],
    correctAnswer: 'Compiling the Pattern once outside the loop avoids recompiling the regex finite automaton on every iteration',
    explanation: 'String.matches() compiles a fresh Pattern internally each call, hurting hot-loop performance.'
  },
  {
    topic: 'Java',
    question: 'What is the difference between `InputStream`/`OutputStream` and `Reader`/`Writer` in `java.io`?',
    options: [
      'Streams read/write raw 8-bit binary bytes, whereas Readers/Writers handle character text streams with explicit Charset encoding',
      'Readers only read from network sockets',
      'InputStream automatically decodes UTF-8 characters',
      'Writers cannot write to local files'
    ],
    correctAnswer: 'Streams read/write raw 8-bit binary bytes, whereas Readers/Writers handle character text streams with explicit Charset encoding',
    explanation: 'Use InputStream/OutputStream for binary data and Reader/Writer (with StandardCharsets.UTF_8) for text.'
  },
  {
    topic: 'Java',
    question: 'What does `java.nio.file.Files.readString(path)` (Java 11+) default to for character encoding?',
    options: ['UTF-8', 'ASCII', 'ISO-8859-1', 'UTF-16BE'],
    correctAnswer: 'UTF-8',
    explanation: 'Modern NIO.2 convenience methods like Files.readString and Files.writeString default cleanly to UTF-8.'
  },

  // Set 10 (91-100)
  {
    topic: 'Java',
    question: 'What is the difference between `LinkedHashSet` and `HashSet` in Java?',
    options: [
      'LinkedHashSet preserves predictable insertion order using a doubly linked list, while HashSet makes no ordering guarantees',
      'HashSet sorts elements alphabetically',
      'LinkedHashSet allows duplicate elements',
      'HashSet is thread-safe whereas LinkedHashSet is not'
    ],
    correctAnswer: 'LinkedHashSet preserves predictable insertion order using a doubly linked list, while HashSet makes no ordering guarantees',
    explanation: 'LinkedHashSet offers O(1) uniqueness checks plus deterministic iteration order.'
  },
  {
    topic: 'Java',
    question: 'What does `PriorityQueue` in Java guarantee when iterating over it with a `for-each` loop vs calling `poll()`?',
    options: [
      'poll() always returns elements in priority (min-heap) order, whereas iterating with for-each does NOT guarantee sorted order',
      'for-each always prints elements in sorted ascending order',
      'PriorityQueue is a max-heap by default',
      'PriorityQueue allows null elements safely'
    ],
    correctAnswer: 'poll() always returns elements in priority (min-heap) order, whereas iterating with for-each does NOT guarantee sorted order',
    explanation: 'PriorityQueue stores a binary heap array internally; only poll()/remove() extract elements in heap order.'
  },
  {
    topic: 'Java',
    question: 'What is "ClassLoader delegation" (parent-delegation model) in the JVM?',
    options: [
      'A ClassLoader first delegates class loading requests up to its parent ClassLoader (Bootstrap -> Platform -> Application) before attempting to load the class itself',
      'Subclasses automatically load before parent classes',
      'All JARs are loaded simultaneously over HTTP',
      'Every thread creates a separate Bootstrap ClassLoader'
    ],
    correctAnswer: 'A ClassLoader first delegates class loading requests up to its parent ClassLoader (Bootstrap -> Platform -> Application) before attempting to load the class itself',
    explanation: 'Parent delegation prevents untrusted code from spoofing core JDK classes like java.lang.String.'
  },
  {
    topic: 'Java',
    question: 'In Java switch expressions (Java 14+), why does arrow syntax `case MON -> 1;` prevent accidental fall-through bugs?',
    options: [
      'Arrow cases execute only the single matching branch without needing explicit `break` statements',
      'Arrow cases automatically throw an exception on match',
      'Arrow cases convert switch into an if-else chain at runtime only',
      'Arrow cases run all branches in parallel'
    ],
    correctAnswer: 'Arrow cases execute only the single matching branch without needing explicit `break` statements',
    explanation: 'Switch expressions with `->` also require exhaustiveness when returning a value.'
  },
  {
    topic: 'Java',
    question: 'What is `Text Blocks` (`""" ... """`) in Java 15+?',
    options: [
      'Multi-line string literals that preserve formatting and automatically strip incidental leading indentation',
      'Compiled HTML templates executed on the server',
      'Multi-line JavaDoc comments only',
      'Mutable StringBuilder syntax sugar'
    ],
    correctAnswer: 'Multi-line string literals that preserve formatting and automatically strip incidental leading indentation',
    explanation: 'Text blocks make embedded JSON, SQL, and HTML snippets clean and readable in Java code.'
  },
  {
    topic: 'Java',
    question: 'What is the purpose of `Objects.requireNonNull(arg, "message")` in Java constructors and public methods?',
    options: [
      'Fails fast at the method boundary with a clear NullPointerException if a required argument is null',
      'Converts null references into empty strings automatically',
      'Ignores null arguments silently',
      'Marks the field as nullable for the compiler'
    ],
    correctAnswer: 'Fails fast at the method boundary with a clear NullPointerException if a required argument is null',
    explanation: 'Fail-fast validation surfaces bugs immediately at the call site rather than deep inside later logic.'
  },
  {
    topic: 'Java',
    question: 'What does `G1GC` (Garbage-First Collector, default since Java 9) divide the Java Heap into?',
    options: [
      'Many equal-sized regions, prioritizing collecting regions with the highest amount of reclaimable garbage first to meet pause-time goals',
      'Only two fixed halves called PermGen and Eden',
      'One global non-moving stack buffer',
      'Per-class isolated OS processes'
    ],
    correctAnswer: 'Many equal-sized regions, prioritizing collecting regions with the highest amount of reclaimable garbage first to meet pause-time goals',
    explanation: 'Region-based G1GC balances high throughput with predictable low-latency pause targets.'
  },
  {
    topic: 'Java',
    question: 'When implementing `Comparable<T>`, what should `a.compareTo(b)` return?',
    options: [
      'A negative integer if a < b, zero if equal, or a positive integer if a > b',
      'true if a > b, false otherwise',
      'Always -1 or +1, never 0',
      'The hashCode difference `a.hashCode() - b.hashCode()`'
    ],
    correctAnswer: 'A negative integer if a < b, zero if equal, or a positive integer if a > b',
    explanation: 'Use Integer.compare(x, y) rather than `x - y` to avoid integer overflow bugs in compareTo.'
  },
  {
    topic: 'Java',
    question: 'What is "dependency inversion" (D in SOLID) in Java design?',
    options: [
      'High-level business modules should depend on abstractions (interfaces) rather than concrete low-level implementation classes',
      'Interfaces must extend concrete service classes',
      'Controllers should construct database drivers directly with `new`',
      'Every class must inherit from a single base class'
    ],
    correctAnswer: 'High-level business modules should depend on abstractions (interfaces) rather than concrete low-level implementation classes',
    explanation: 'Depending on interfaces lets you swap storage, gateways, or mocks cleanly without rewriting business logic.'
  },
  {
    topic: 'Java',
    question: 'Why does `List<String>` NOT allow assigning `List<Object> objs = listOfStrings;` in Java?',
    options: [
      'Java Generics are invariant: if allowed, someone could add an Integer into `objs`, corrupting type safety of `listOfStrings`',
      'String does not extend Object in Java',
      'List interfaces do not support polymorphism',
      'Java arrays are invariant while Lists are covariant'
    ],
    correctAnswer: 'Java Generics are invariant: if allowed, someone could add an Integer into `objs`, corrupting type safety of `listOfStrings`',
    explanation: 'Arrays in Java are covariant (risking ArrayStoreException at runtime), whereas Generics are invariant for compile-time safety.'
  }
];
