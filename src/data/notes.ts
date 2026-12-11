import type { ModuleId, NoteSection } from "../types";

export const NOTES: Record<ModuleId, NoteSection[]> = {
  oop: [
    {
      id: "blueprint",
      heading: "A class is a blueprint, not the house",
      blocks: [
        {
          type: "analogy",
          text: "A class is the rubber stamp. An object is one stamped copy, with its own field values. With javac, a public top-level class needs a matching source file name; package-private and nested classes need not have their own files. Object is the root of the class hierarchy (equals, clone, and notify are Object methods).",
        },
        {
          type: "p",
          text: "Java source compiles to one .class file per class. The JVM loads that file. Primitives (int, boolean, …) always have a value and have no methods. Non-primitives can be null and can receive method calls. int has no methods; Integer does (intValue, equals, compareTo).",
        },
        {
          type: "bullets",
          items: [
            "Abstraction: program against the idea (a Vehicle, a List) instead of one concrete machine.",
            "Generics are parametric polymorphism: one piece of code, checked by the compiler, no cast. A raw ArrayList stores Object and can hide a bad cast until runtime. List<String> rejects that cast at compile time.",
            "You cannot write new T() or new T[10]. Compare generic values with equals, not ==.",
            "T extends X is an upper bound. List<?> is some one unknown type. List<Animal> can hold a giraffe and a zebra; List<? extends Animal> is one subtype only.",
          ],
        },
      ],
    },
    {
      id: "access",
      heading: "Who can see this field?",
      blocks: [
        {
          type: "analogy",
          text: "Think of a residence. private is your room. No modifier (package) is the hallway of your floor: anyone in the package, nobody from another building. protected adds the family: subclasses, even if they live in another package. public is the street.",
        },
        {
          type: "table",
          headers: ["Modifier", "Class", "Package", "Subclass, other package", "World"],
          rows: [
            ["public", "yes", "yes", "yes", "yes"],
            ["protected", "yes", "yes", "yes", "no"],
            ["(none)", "yes", "yes", "no", "no"],
            ["private", "yes", "no", "no", "no"],
          ],
        },
        {
          type: "callout",
          text: "Sample Q1.1: to test a private helper directly without leaving it public forever, drop the modifier so it is package-private. The posted answer is (d). protected is not package-private.",
        },
        {
          type: "p",
          text: "Sample Q1.5: class C has a package-private int i, and D extends C and writes this.i. That compiles when C and D share a package. The claim “it compiles as long as they are not in the same package” is false.",
        },
      ],
    },
    {
      id: "inherit",
      heading: "Inheritance, overriding, overloading",
      blocks: [
        {
          type: "p",
          text: "Inheritance is an is-a relationship (extends). The UML arrow points at the parent. It is transitive: a Parrot is a Bird, an Animal, and an Object. Put shared features as high as is honest. A Java class extends one class (Object, if you write nothing). The diamond problem is why Java has no multiple class inheritance.",
        },
        {
          type: "bullets",
          items: [
            "Overriding replaces an inherited method with the same signature. A final method cannot be overridden.",
            "Overloading uses the same name with different parameter lists; inherited methods can participate. The compiler picks the overload. The runtime type picks the override.",
            "Polymorphism, in the deck’s words, is “program in the general.” Bird b = new Parrot(); b.eat() runs the Parrot override when eat is overridden.",
          ],
        },
      ],
    },
    {
      id: "iface",
      heading: "Abstract class or interface?",
      blocks: [
        {
          type: "analogy",
          text: "An abstract class is a half-built house: some rooms are finished (concrete methods), some are framed only (abstract methods). An interface, on these slides, is the building code: a list of obligations, no instance fields, only public static final constants.",
        },
        {
          type: "table",
          headers: ["", "Abstract class", "Interface (as the deck states it)"],
          rows: [
            ["Instantiate?", "No", "No"],
            ["Methods", "Mix of concrete and abstract", "All abstract, no implementation"],
            ["Fields", "Any", "Constants only"],
            ["How many?", "A class extends one", "A class may implement several"],
            ["When", "A real is-a, and you can share code", "The methods are a small role, or the class already extends something else"],
          ],
        },
        {
          type: "bullets",
          items: [
            "A class with an abstract method must be declared abstract.",
            "A concrete class must implement every interface method. An abstract class that implements an interface may leave methods for its concrete subclasses.",
            "An interface extends other interfaces. It does not implement them. That is sample Q1.4, answer (b).",
            "“All methods of an abstract class and of an interface must be implemented in the subclasses” is false (sample Q1.6 and Q1.10). Concrete methods are already implemented, and an abstract subclass may pass the work down.",
          ],
        },
      ],
    },
    {
      id: "encaps",
      heading: "Encapsulation can leak through a getter",
      blocks: [
        {
          type: "p",
          text: "Making a field private and omitting a setter does not freeze a mutable object you hand out. Sample Q1.7: Student stores a private Address and returns it from getHomeAddress. Another class can call methods on that Address and change the student’s home. The statement “other classes cannot update homeAddress” is false.",
        },
        {
          type: "analogy",
          text: "Private is the lock on the drawer. If you hand someone the object that was in the drawer, they can still rearrange what is inside it. Immutability is a different lock: the object itself refuses to change. The OOP deck does not define an immutability recipe; the leak in Q1.7 is the exam’s version of the idea.",
        },
        {
          type: "code",
          language: "java",
          caption: "The shape of sample Q1.7",
          code: `public class Student {
  private Address homeAddress;
  public Address getHomeAddress() { return this.homeAddress; }
  // no setter — the Address object can still be mutated
}`,
        },
      ],
    },
    {
      id: "exceptions",
      heading: "Checked and unchecked exceptions",
      blocks: [
        {
          type: "p",
          text: "An exception is an object for an unusual or erroneous situation. Throwable splits into Error and Exception. RuntimeException sits under Exception and is unchecked. If you ignore an exception it propagates toward main. The first matching, most specific catch runs. finally runs after try or after that catch.",
        },
        {
          type: "callout",
          text: "Sample Q1.2: OddballException extends RuntimeException. someCalculation calls a helper that throws it. You do not have to catch it, and you do not have to declare it. Answer (e), none of the above. Extending RuntimeException is legal.",
        },
      ],
    },
  ],
  junit: [
    {
      id: "words",
      heading: "Three words the deck keeps apart",
      blocks: [
        {
          type: "analogy",
          text: "A unit test is the room you are inspecting (one class or one method). A test case is one walk-through of that room with one set of inputs. A suite is the clipboard of walk-throughs.",
        },
        {
          type: "bullets",
          items: [
            "@Test marks a test case.",
            "@Before and @After run around every test. Order among tests is unspecified.",
            "@BeforeClass and @AfterClass run once and must be static.",
            "Each test gets a fresh fixture, so one test’s leftover state is not the next test’s problem.",
            "@Ignore skips a test and the report counts the skip.",
          ],
        },
      ],
    },
    {
      id: "assert",
      heading: "Assertions, and the one that is not equals",
      blocks: [
        {
          type: "table",
          headers: ["Call", "What it checks"],
          rows: [
            ["assertEquals", "equals"],
            ["assertSame", "== (same object)"],
            ["assertEquals(expected, actual, delta)", "doubles, within an epsilon"],
            ["fail()", "throws AssertionError on purpose"],
            ["@Test(expected = SomeException.class)", "fails if that exception is not thrown"],
            ["@Test(timeout = 100)", "fails if the test is still running after 100 ms"],
          ],
        },
        {
          type: "p",
          text: "The “good JUnit test” slide asks you to test one unit, keep tests independent, name them clearly, aim at one assertion, test exceptions, test methods of every visibility, and push toward 100% coverage.",
        },
      ],
    },
    {
      id: "private",
      heading: "Testing a private method",
      blocks: [
        {
          type: "p",
          text: "If public alpha calls private beta, a normal test only reaches beta through alpha. That is an indirect test. Sample Q1.1 asks how to test beta directly by changing an access modifier. The posted answer is to use no access keyword, so beta is package-private and a test in the same package can call it. Making beta public, even “just for the test,” is not the answer they want. protected is not “package private.”",
        },
        {
          type: "callout",
          text: "The JUnit deck itself does not walk through reflection or package-private tests. The exam question is the source for this recommendation.",
        },
      ],
    },
  ],
  uml: [
    {
      id: "what",
      heading: "A notation, not a process",
      blocks: [
        {
          type: "p",
          text: "UML is a drawing language. A class diagram shows responsibilities and associations. It does not show algorithms, and it is not a sequence of calls. The deck names three perspectives: conceptual, specification, and implementation.",
        },
        {
          type: "bullets",
          items: [
            "+ public, # protected, − private, ~ package, / derived.",
            "Underline means static. Italics mean abstract.",
            "«interface» sits above an interface name.",
            "Do not redraw methods the class inherits. Do not drop methods an interface requires.",
          ],
        },
        {
          type: "p",
          text: "Other diagrams the review names: use case, activity, sequence, class, package, state, deployment.",
        },
      ],
    },
    {
      id: "relations",
      heading: "The relationships, slowly",
      blocks: [
        {
          type: "analogy",
          text: "Association is “these two know each other.” Aggregation is a club: the members exist if the club disbands. Composition is a body: the organs do not survive the body. Dependency is a phone call: a change on one side can force a change on the other, and the arrow points at the one being used.",
        },
        {
          type: "table",
          headers: ["Relationship", "Deck’s distinction", "Usual mark"],
          rows: [
            ["Association", "Any logical connection", "solid line"],
            ["Directed association", "One-way", "solid line, open arrow"],
            ["Reflexive association", "A class connected to itself", "line back to the same box"],
            ["Aggregation", "Parts are not tied to the container’s lifetime", "hollow diamond on the whole"],
            ["Composition", "The part is destroyed with the container", "filled diamond on the whole"],
            ["Generalization", "Child takes on the parent’s functionality", "solid line, hollow triangle at the parent"],
            ["Realization", "A class implements an interface", "dashed line, hollow triangle"],
            ["Dependency", "A change to one may force a change to the other, not both ways", "dashed arrow"],
          ],
        },
        {
          type: "callout",
          text: "Sample Q2(b): aggregation means the child can exist independently of the parent. Composition is a whole-part relationship where the child cannot. Two points, and that is the whole answer they posted.",
        },
      ],
    },
    {
      id: "multi",
      heading: "Multiplicity and the other diagrams",
      blocks: [
        {
          type: "p",
          text: "Multiplicity is how many. The deck’s examples: 1, 0..*, 1..*, 0..1, 2..7. Read it at the end of the line nearest the class being counted.",
        },
        {
          type: "bullets",
          items: [
            "Use case: a user-visible function that achieves a goal. Actors sit outside the system.",
            "<<include>> is shared behaviour the base is incomplete without. The arrow points at the included case. The included case cannot stand alone.",
            "<<extend>> is optional. The arrow points at the base. The base stands alone and declares extension points.",
            "A sequence diagram is time down the page: lifelines, messages that are method calls, guards such as [canStart], and <<create>> / <<destroy>>.",
            "Activity diagrams: a decision has one input and many outputs; a merge has many inputs and one output. An activity final ends every flow. A flow final ends one flow.",
          ],
        },
      ],
    },
  ],
  solid: [
    {
      id: "five",
      heading: "Five sentences, and what the review maps them to",
      blocks: [
        {
          type: "p",
          text: "The review slide calls SOLID five principles meant to make object-oriented designs more understandable, flexible, and maintainable. Each letter is paired with a design idea.",
        },
        {
          type: "table",
          headers: ["Letter", "Sentence on the slide", "Mapped to"],
          rows: [
            ["S", "Never more than one reason for a class to change.", "High cohesion"],
            ["O", "Open for extension, closed for modification.", "Inheritance"],
            ["L", "Code that uses a base type must work with a derived object without knowing it.", "Abstraction"],
            ["I", "Clients should not depend on interfaces they do not use.", "Low coupling"],
            ["D", "Depend upon abstractions, not concretions.", "Inheritance / abstraction"],
          ],
        },
      ],
    },
    {
      id: "examples",
      heading: "The lecture’s bad examples, one at a time",
      blocks: [
        {
          type: "analogy",
          text: "Single responsibility is a kitchen station. If one person both stores the sales ledger and prints the report, a change to the printer rewrites the ledger class. Split SalesData from the printing strategy.",
        },
        {
          type: "bullets",
          items: [
            "Open/closed: add a new printer behaviour by a new type, not by editing IPrinter. The deck also points at Model / View / Controller.",
            "Liskov: a subtype must be substitutable. The slide’s warning is a USSalesData whose List<Integer> is not a stand-in for an ArrayList<Float>. Do not overwrite inherited behaviour so that callers of the base type break.",
            "Interface segregation: if SpecialPrintingInstructions is only for one client, do not force every printer to dummy-implement it. Split the interface.",
            "Dependency inversion: a Database interface, not a field of type MySQL. A factory supplies the concrete object (PrintFactory on the slide).",
          ],
        },
        {
          type: "callout",
          text: "Patterns and SOLID meet in the factory slides: creation code in one place (single responsibility), and a new product type without editing the client (open/closed).",
        },
      ],
    },
  ],
  creational: [
    {
      id: "frame",
      heading: "What a pattern is, before the five",
      blocks: [
        {
          type: "p",
          text: "A design pattern is a standard solution to a common problem in a context. It is not tied to one language. The Gang of Four (Gamma, Helm, Johnson, Vlissides, 1994/1995 in the decks) describe 23 patterns with four parts: name, problem, solution (a template of roles, not one design), and consequences. Creational patterns create objects for you rather than having client code call new on a concrete class.",
        },
        {
          type: "callout",
          text: "Sample Q1.8 says “all design patterns can help reduce complexity.” The posted answer is false. The factory slides themselves list a cost: more subclasses, more complicated code.",
        },
      ],
    },
    {
      id: "table",
      heading: "Intent, and when you reach for it",
      blocks: [
        {
          type: "table",
          headers: ["Pattern", "Intent in the deck’s words", "Reach for it when", "Close neighbour"],
          rows: [
            ["Singleton", "One instance, and a global access point.", "A second instance would be a bug or a waste. Logger, configuration.", "Static methods (Math). Those cannot be passed around or overridden."],
            ["Factory", "A superclass interface for creating objects; subclasses (or a parameter) change the concrete type.", "The caller must not name the concrete class. NameFactory returns FirstFirst or LastFirst.", "Abstract Factory is one level higher."],
            ["Abstract Factory", "An interface with creation methods for a family of related products; each concrete factory supplies one family.", "Windows widgets must not be mixed with Mac widgets.", "Builder builds one complex object step by step."],
            ["Builder", "Separate construction from representation so one process can build different results.", "Many optional parts, a fixed sequence of steps. Pizza: dough, then sauce, then topping.", "Factory chooses an implementation. Builder fills in parts, then build()."],
            ["Prototype", "Create objects by copying a prototypical instance.", "Building from scratch is slow or fiddly. Clone SwimData instead of re-reading the file.", "The process model also called Prototype. That one is about requirements, not clone()."],
          ],
        },
      ],
    },
    {
      id: "singleton",
      heading: "Singleton, in code",
      blocks: [
        {
          type: "code",
          language: "java",
          caption: "Eager form from the lab solution (Logger)",
          code: `final class Logger {
  private static final Logger INSTANCE = new Logger();
  private Logger() {}
  public static Logger getInstance() { return INSTANCE; }
  public void log(String message) { System.out.println("[LOG] " + message); }
}`,
        },
        {
          type: "p",
          text: "The lecture also shows a lazy form: the static field starts null, and getInstance creates it on the first call. Multi-threaded code may need that accessor synchronized. Clients of LoginService and PaymentService must see the same Logger instance.",
        },
      ],
    },
    {
      id: "factories",
      heading: "Factory and Abstract Factory",
      blocks: [
        {
          type: "analogy",
          text: "A factory is a waiter who hears “Last, First” or “First Last” and brings back the right kind of name parser. You only call getFirst and getLast. An abstract factory is the restaurant group: you ask for the Windows restaurant, and every dish that comes out (button, checkbox, menu) is from that kitchen. You never plate a Mac checkbox next to a Windows button.",
        },
        {
          type: "code",
          language: "java",
          caption: "Lab solution shape: one factory, two products",
          code: `interface GUIFactory {
  Button createButton();
  Checkbox createCheckbox();
}
class Application {
  private final Button button;
  private final Checkbox checkbox;
  Application(GUIFactory factory) {
    button = factory.createButton();
    checkbox = factory.createCheckbox();
  }
}`,
        },
        {
          type: "p",
          text: "The Java SDK deck’s factory sketch is TransportFactory.create(type) returning HttpTransport or MockTransport. Its builder sketch is HttpRequest.newBuilder().uri(...).header(...).timeout(...).GET().build().",
        },
      ],
    },
    {
      id: "clone",
      heading: "Prototype: shallow is not a new person",
      blocks: [
        {
          type: "p",
          text: "Object.clone() returns Object, so you cast. The class implements Cloneable or clone throws CloneNotSupportedException. A reference copy (p2 = p1) makes no new object. A shallow copy duplicates the outer object and shares the inner ones. A deep copy clones the nested objects too. The deck prefers shallow for primitive fields and deep when fields point at other objects.",
        },
        {
          type: "bullets",
          items: [
            "Consequences: add a kind at runtime by registering a prototype, without a new subclass.",
            "Hard parts the slides name: classes you cannot modify, nested objects that will not clone, circular references.",
            "Sample Q2(d): Builder constructs a complex object step by step. Prototype copies an existing object so your code does not depend on its class.",
          ],
        },
      ],
    },
  ],
  structural: [
    {
      id: "map",
      heading: "Seven ways to combine objects",
      blocks: [
        {
          type: "p",
          text: "Structural patterns compose classes and objects into larger structures. Class patterns lean on inheritance. Object patterns lean on composition. The deck’s one-line previews:",
        },
        {
          type: "table",
          headers: ["Pattern", "Intent", "When", "Often confused with"],
          rows: [
            ["Adapter", "Convert one interface so unrelated classes can work together.", "A client understands only one interface. Round peg, square hole. PayPal’s makePayment behind pay().", "Bridge (separate interface from implementation). Decorator and Proxy (those keep the same interface)."],
            ["Bridge", "Split interface from implementation so each can vary.", "Show a product list as a JList or a JTable without rewriting the client. Alerts vs reminders, email vs SMS.", "Adapter, which makes interfaces look like one particular class."],
            ["Composite", "Treat a single part and a group of parts the same way.", "Departments that contain departments. Equipment made of equipment.", "A plain list of children with no common operation."],
            ["Decorator", "Add behaviour by wrapping an object that has the same interface.", "Borders and scrollbars on a TextView, without 15 subclasses. Milk on coffee.", "Proxy, which controls access. Strategy, if the base class has many methods."],
            ["Facade", "One higher-level interface over a subsystem.", "startEngine() instead of talking to the injector, the starter, and the cooling controller.", "Adapter, which reconciles two interfaces rather than simplifying a subsystem."],
            ["Flyweight", "Share objects. Intrinsic state is shared; extrinsic state stays outside.", "A thousand shapes but only five colours.", "A cache of results. Flyweight shares the object itself."],
            ["Proxy", "A substitute that controls access to the real object.", "Lazy creation, a remote call, or a permission check. Copy-on-write.", "Decorator, which adds behaviour and always holds the wrappee."],
          ],
        },
      ],
    },
    {
      id: "adapter-bridge",
      heading: "Adapter and Bridge, side by side",
      blocks: [
        {
          type: "analogy",
          text: "An adapter is a travel plug. The laptop does not change; the plug makes the wall look like the socket the laptop already understands. A bridge is a lamp with a swappable bulb: the switch you touch (the abstraction) stays put while the electrical guts (the implementation) can be replaced.",
        },
        {
          type: "p",
          text: "That is the slide’s distinction, and it is sample Q2(e). Object adapter: the adapter implements the target and holds an adaptee. Class adapter: it inherits both sides, so in Java at least one side is an interface. A class adapter can override adaptee behaviour and is one object. An object adapter works for the adaptee’s subclasses and is harder to override.",
        },
        {
          type: "code",
          language: "java",
          caption: "SDK-deck adapter sketch",
          code: `interface Storage { void save(String data); }
class S3Adapter implements Storage {
  private final S3Client s3;
  public void save(String data) { s3.putObject("bucket", "key", data); }
}`,
        },
      ],
    },
    {
      id: "wrap",
      heading: "Three wrappers",
      blocks: [
        {
          type: "p",
          text: "Decorator, Proxy, and Adapter all sit in front of another object. Adapter’s interface differs from the wrapped object; compatibility is the goal. Decorator keeps the interface and adds behaviour, often in a chain (FancyBorder around a TextView), and it always stores the wrappee. Proxy controls access and may refuse an operation. A proxy is usually not chained. A remote proxy may not hold a direct reference; a lazy proxy creates the real object on the first call.",
        },
        {
          type: "p",
          text: "Facade is the other “one object in front” idea, but the point is a simpler entry to many collaborators, not a translated interface. CarEngineFacade.startEngine() turns on airflow, fuel, the starter, cooling, and the catalytic converter in one call.",
        },
      ],
    },
  ],
  behavioral: [
    {
      id: "map",
      heading: "How objects talk",
      blocks: [
        {
          type: "p",
          text: "Behavioral patterns are about communication and control flow. The behavioral deck teaches six. Interpreter, event-driven, and Chain are only named. Template Method is not in these decks.",
        },
        {
          type: "table",
          headers: ["Pattern", "Intent", "When", "Neighbour"],
          rows: [
            ["Visitor", "New operations on a structure without changing the elements. Double dispatch.", "The element types are stable and the operations keep arriving. Accounts, an AST, a computer’s parts.", "Adding a method on every element instead."],
            ["Iterator", "Walk an aggregate without exposing how it is stored.", "The same tree needs both depth-first and breadth-first.", "Handing the client your array."],
            ["State", "An object changes behaviour when its internal state changes.", "A phone that vibrates, then goes silent, using the same alert() call.", "Strategy, which swaps an algorithm the client chose. The decks do not contrast the two; the difference is who owns the change."],
            ["Observer", "One-to-many: when the subject changes, dependents update.", "A clock timer with a digital clock and an analog clock.", "A subject that knows the concrete screen classes."],
            ["Strategy", "A family of algorithms behind one interface, swappable by the client.", "Print an array plain, sorted up, or sorted down.", "Decorator, when the base class is huge: the deck says Strategy may fit better."],
            ["Command", "Wrap a request as an object and hand it to an invoker.", "A waiter who should not know how to cook. Undo, queues of requests.", "Calling the chef’s method directly from the customer."],
          ],
        },
      ],
    },
    {
      id: "visitor",
      heading: "Visitor is two single dispatches",
      blocks: [
        {
          type: "analogy",
          text: "Java picks a method from the runtime type of one object (the receiver). Visitor wants the pair. The element’s accept looks at the element’s type. Inside accept, visitor.visit(this) looks at the visitor’s type and at the argument’s compile-time type, which accept made precise by calling visit on this. Two single dispatches, one after the other: double dispatch.",
        },
        {
          type: "code",
          language: "java",
          caption: "The bank sketch: the account does not learn a new inquiry method",
          code: `interface AccountVisitor {
  void visitCheckingAccount(CheckingAccount a);
  void visitSavingsAccount(SavingsAccount a);
}
interface Account {
  void accept(AccountVisitor v);
}
class CheckingAccount implements Account {
  public void accept(AccountVisitor v) { v.visitCheckingAccount(this); }
}`,
        },
        {
          type: "p",
          text: "Sample Q6 uses the same shape on a computer: ComputerComponent (the solution sheet draws it as ComputerPart) has accept. Keyboard, Mouse, Monitor, and Computer implement it. ComputerComponentVisitor has a visit for each concrete part. ComputerDisplayVisitor implements those visits. VisitorDemo (the sheet’s VisitorPatternDemo) uses a Computer and the display visitor. The pattern identifier lab draws this diagram.",
        },
      ],
    },
    {
      id: "sdk",
      heading: "What the Java SDK deck actually shows",
      blocks: [
        {
          type: "p",
          text: "The short SDK deck is sketches of roles, not a tour of java.util. The real JDK type in the snippets is HttpRequest’s builder. The others are course sketches: TransportFactory, RetryStrategy, ConnectionListener, S3Adapter, LoggingClient, AIClient. Chain appears only as a word in the title row.",
        },
        {
          type: "bullets",
          items: [
            "Observer sketch: Client holds ConnectionListeners and, on connected(), calls onConnected on each.",
            "Strategy sketch: client.setRetryStrategy(new ExponentialBackoff()), and shouldRetry returns whether the attempt count is still under 3.",
            "Decorator sketch: LoggingClient.call logs, then next.call.",
            "The “putting them together” slide says a realistic SDK composes Builder, Facade, Decorator, Adapter, Strategy, and Observer because each pattern absorbs a different kind of change.",
          ],
        },
      ],
    },
  ],
  process: [
    {
      id: "models",
      heading: "A process model is an order of activities",
      blocks: [
        {
          type: "p",
          text: "A process is a set of activities that interact to produce a result. A process model is the sequence of those activities and their order. The deck walks code-and-fix, waterfall, prototype, spiral, and agile (XP and Scrum).",
        },
        {
          type: "table",
          headers: ["Model", "The move", "Fits when", "The deck’s warning"],
          rows: [
            ["Waterfall (Royce 1970)", "Finish one documented step before the next. Test at the end.", "Requirements are stable (the slide’s example is aviation).", "Change rates of 35–50%. No working software until late. Change is the most expensive operation."],
            ["Prototype", "Build, adjust the requirements, revise, until the picture is clear.", "Requirements are unclear and users are involved.", "Easy to fall back into code-and-fix. Hard to know how long it will last."],
            ["Spiral (Boehm 1988)", "Waterfall plus prototype, plus risk analysis. Each loop does the highest-risk sub-problem.", "Large, expensive, high-risk systems.", "Needs people who can assess risk. Heavy documentation. Costly for a small project."],
            ["Scrum", "A sprint of 2–4 weeks. The product is designed, coded, and tested inside the sprint.", "Complex products, a backlog, a team of about 5–9.", "No engineering practices are prescribed. No changes during the sprint."],
          ],
        },
        {
          type: "callout",
          text: "Sample Q2(c) asks Prototype versus Spiral in two points. The posted answer is whether risk analysis is considered. Spiral has an explicit Risk Analysis quadrant (Plan, Risk Analysis, Engineering, Customer evaluation). Prototype’s job is to clarify requirements.",
        },
      ],
    },
    {
      id: "scrum",
      heading: "Scrum’s roles, and the design question",
      blocks: [
        {
          type: "bullets",
          items: [
            "Roles: Product owner (orders the backlog, accepts or rejects), ScrumMaster (enacts the practices, removes impediments), Team (cross-functional).",
            "Ceremonies: sprint planning, daily scrum, sprint review, sprint retrospective.",
            "Artifacts: product backlog, sprint backlog, burndown.",
            "Sprint planning includes a design step: decide how to meet the sprint goal, and turn backlog items into tasks.",
            "XP does prescribe practices: pair programming, TDD, shared code, a coding standard. Agile’s value list includes working software over documentation and responding to change over following a plan.",
          ],
        },
        {
          type: "p",
          text: "Sample Q1.3 claims the Waterfall model carries out much more product design than Scrum. The posted answer is false. The process deck never counts “amount of design.” It does say Scrum designs during the sprint, and the TDD deck contrasts “big design up front” with design that evolves from feedback.",
        },
      ],
    },
    {
      id: "arch",
      heading: "Architecture is a set of early decisions",
      blocks: [
        {
          type: "p",
          text: "The deck’s definition: software architecture is a set of high-level decisions that determine the structure of the solution — the parts and their relationships. It is not a phase, and it is not a document called “high-level design.” The decisions are early and hard to unwind. Design levels on the same slides: low (code and OOP), middle (class relationships and design patterns), high (subsystems).",
        },
        {
          type: "analogy",
          text: "Kruchten’s 4+1 is five photographs of one building. Logical view: what the user can do. Development view: packages and components. Process view: performance and concurrency. Physical view: which machine. Use cases sit in the middle and tie the photos together.",
        },
        {
          type: "table",
          headers: ["Style the deck defines", "One sentence"],
          rows: [
            ["Batch sequential", "Each program runs to completion before the next starts. Payroll, tax returns. Coarse, no concurrency."],
            ["Pipes and filters", "Filters transform a stream and pass it on. Unix pipes. Filters share no state and do not know their neighbours."],
            ["Main program and subroutine", "A driver calls subroutines. Data moves as parameters."],
            ["Object-oriented", "Objects hide their representation and talk by messages."],
            ["Layered", "A layer serves only the layer above and uses only the layer below (closed). Open layers may call any layer below."],
            ["Repository / blackboard", "A central store. Databases are pull (CRUD). A blackboard pushes: the state of the data wakes solvers."],
            ["MVC", "Model holds domain data and rules. View displays it. Controller mediates. Updates use Observer. The model does not depend on the view."],
            ["REST", "Resources named by URIs, HTTP methods, stateless requests, HATEOAS: hypermedia drives the next application state."],
          ],
        },
        {
          type: "p",
          text: "Trade-offs the slides insist on: large components help performance and hurt maintainability; redundant data helps availability and complicates security; localizing safety features adds communication. “Globally optimal, not locally.” Microservices and peer-to-peer are named and not defined.",
        },
      ],
    },
  ],
  testing: [
    {
      id: "tdd",
      heading: "Red, then green, then refactor",
      blocks: [
        {
          type: "analogy",
          text: "TDD is writing the receipt before you cook. The failing test is the order. The smallest code that passes is the dish. Refactoring is plating it without changing what was ordered. The deck’s line: “Test first — make it run — make it better.”",
        },
        {
          type: "bullets",
          items: [
            "TDD is a development process that uses tests. The slide says it is not itself a testing technique.",
            "Red: a new test for a desired behaviour, and it should fail.",
            "Green: only enough code to pass. YAGNI. Not big design up front.",
            "Refactor while the tests stay green.",
            "The stated cost is time and practice. The stated payoff is design, coverage, and an up-to-date description of behaviour.",
          ],
        },
      ],
    },
    {
      id: "isp",
      heading: "The input domain is too big, so partition it",
      blocks: [
        {
          type: "p",
          text: "The input domain is every possible input. For int max(int a, int b) that is already enormous. Testing picks a finite set. Input parameters (arguments, files, globals, user input) scope the domain. A partition splits one characteristic into blocks that do not overlap and that together cover the domain.",
        },
        {
          type: "callout",
          text: "A length-1 list is sorted ascending, sorted descending, and arbitrary, all at once. That characteristic fails disjointness. Split it: “is ascending?” true or false, and “is descending?” true or false.",
        },
        {
          type: "p",
          text: "Steps on the slides: find the testable function, find every parameter, model characteristics and blocks, apply a coverage criterion, then pick concrete values from the chosen blocks.",
        },
        {
          type: "table",
          headers: ["Criterion", "Requirement", "How many tests, on the slide"],
          rows: [
            ["Each choice (ECC)", "Every block of every characteristic appears in some test.", "The number of blocks in the largest characteristic."],
            ["Pair-wise (PWC)", "Every block is combined with every block of every other characteristic.", "At least the product of the two largest characteristics."],
            ["All combinations (ACoC)", "Every combination of blocks.", "The product of the block counts."],
            ["Base choice", "Not printed on the deck. Included in the lab as the usual companion criterion: one base test, then each other block substituted alone.", "1 + sum over characteristics of (blocks − 1)."],
          ],
        },
        {
          type: "p",
          text: "triangle() on the review slides uses four blocks per side (>1, =1, =0, <0). Each-choice substitutes (2,2,2), (1,1,1), (0,0,0), (−1,−1,−1). Pair-wise is the 16-row table. All combinations would be 64. The input-space lab draws these sets.",
        },
      ],
    },
    {
      id: "auto",
      heading: "Random, search-based, and why last run’s coverage lies",
      blocks: [
        {
          type: "p",
          text: "The automation deck contrasts pure or rule-based random testing with search-based testing and with symbolic execution. EvoSuite (Fraser and Arcuri, 2010) is the named search-based tool: it generates JUnit 4 tests, and the fitness the slide describes is coverage distance, aimed at statement coverage. Randoop is not named in the lecture decks. The sample solution defines it: Randoop is random-based and feedback-driven; EvoSuite is search-based. That pair is sample Q2(a).",
        },
        {
          type: "p",
          text: "Symbolic execution tries to find inputs that satisfy the conditions along a path. The static form does not run the program. The slides name SAT/SMT solvers and the tools Java Pathfinder, PEX, and KLEE. JaCoCo (EclEmma in Eclipse) is the coverage tool on the testing slides.",
        },
        {
          type: "callout",
          text: "Sample Q3 defines the two prioritizers. Total statement coverage sorts tests by how many statements each covers, ties broken at random. Additional statement coverage repeatedly picks the test that covers the most statements not yet covered. The posted judgement: additional is better here because it covers every statement with fewer tests. Last run’s coverage can be wrong because later revisions change the code.",
        },
      ],
    },
  ],
  cfg: [
    {
      id: "blocks",
      heading: "A basic block is a straight corridor",
      blocks: [
        {
          type: "analogy",
          text: "A basic block is a corridor with no doors. If you step into the first statement, you walk every statement in the block. A branch is a door. The control-flow graph is the floor plan: nodes are blocks (or single statements), edges are the possible walks from one to the next.",
        },
        {
          type: "bullets",
          items: [
            "An if that returns has no edge from that return into the following statements.",
            "Loops need a decision node. The slides also say loops may add a dummy header that is not itself a statement.",
            "The only formula printed, under the heading “Path Coverage Measure,” is executed branches divided by total branches. The review list also names line-level, branch-level, and method-level coverage. Statement, branch, and path are not given separate prose definitions.",
          ],
        },
      ],
    },
    {
      id: "q4",
      heading: "The sample exponentiation graph",
      blocks: [
        {
          type: "p",
          text: "exp_by_squaring_iterative has eight nodes in the posted solution. Node 1 initializes z and r. Node 2 is the while test. Node 3 is the even/odd test. Node 4 is the even body, node 5 the odd body, both returning to the while. Node 6 multiplies r by x and tests n < 0. Node 7 takes the reciprocal. Node 8 returns.",
        },
        {
          type: "p",
          text: "For x = 1 and n = 2 the solution’s node path is 1-2-3-4-2-6-8. z starts at 2, takes the even arm once, drops to 1, leaves the loop, and n is not negative. The key says there are 6 branches and writes the coverage as 1/6. Counting the six decision outcomes (while true/false, even/odd, n negative or not), that path hits four. The CFG lab shows the trace either way, and the walkthrough quotes the key as printed.",
        },
        {
          type: "callout",
          text: "Part (c) of the key: a set of inputs {x = *, n > 1}, {x = *, n < 1}, {x = *, n < 0}. To hit both the even body and the odd body you need one |n| > 1 that is even and one that is odd. A negative n is what reaches node 7. n = 0 or n = 1 skips the loop.",
        },
      ],
    },
  ],
  jml: [
    {
      id: "idea",
      heading: "A contract is two-sided",
      blocks: [
        {
          type: "analogy",
          text: "A contract is a deal at the door of a method. The client’s obligation is the precondition: show up with legal arguments. The client’s benefit is the postcondition and the invariant: if you did your part, this is what you may count on. The supplier’s obligations and benefits are the swap. If the precondition is false, the method’s behaviour is undefined — the fault is the caller’s. If the precondition held and the postcondition does not, the fault is the method’s.",
        },
        {
          type: "p",
          text: "Design by Contract, on the slides, specifies behaviour, not only signatures. The bank-account sequence shows why each piece matters. Exceptions approximate the negation of a precondition. An assertion at the end of every method approximates an invariant. A wrong withdraw that adds the amount can keep balance > 0 and still be caught only by the postcondition balance == old balance − amount. Sample Q1.9 marks “any contract can be considered a requirement of the program” as true.",
        },
      ],
    },
    {
      id: "sheet",
      heading: "The formula sheet, then the lecture extras",
      blocks: [
        {
          type: "p",
          text: "The W22 paper prints a one-page JML sheet. Learn it in the cheat-sheet page until you can write it from memory. The lectures add frame conditions, exceptional postconditions, and a few modifiers. Annotations live in /*@ … @*/ or after //@.",
        },
        {
          type: "table",
          headers: ["Form", "Meaning on the slides"],
          rows: [
            ["requires", "Precondition. If it is false, behaviour is undefined."],
            ["ensures", "Postcondition on a normal return."],
            ["\\old(E)", "Value of E in the pre-state."],
            ["\\result", "What the method returned."],
            ["==>  <==  <==>  <=!=>", "Implies, implied by, iff, not-iff. ==> is short-circuit: a false left side does not evaluate the right."],
            ["\\forall T x; range; body", "Body is true for every x in the range."],
            ["\\exists", "Body is true for some x in the range."],
            ["loop_invariant", "Holds on every iteration."],
            ["invariant", "Holds at every visible call and return, including when an exception is thrown. Implicitly part of every pre and post."],
            ["decreases", "A non-negative int or long that drops on each iteration."],
            ["assignable", "The only locations the method may modify. The slides say modifies is not the keyword they use."],
            ["signals (E) formula", "If an E is thrown, formula holds."],
            ["pure", "No side effects. balance() is pure."],
            ["non_null", "Shorthand for “this reference is not null.”"],
            ["spec_public", "A private field may be named in a public specification."],
          ],
        },
        {
          type: "code",
          language: "java",
          caption: "debit, the lecture’s running example",
          code: `/*@ requires amount >= 0;
    ensures balance == \\old(balance) - amount
         && \\result == balance;
  @*/
public int debit(int amount) { /* ... */ }`,
        },
        {
          type: "p",
          text: "Specs can be strong or nearly empty. The slide shows three legal ensures for debit, from balance == \\old(balance) - amount, to balance <= \\old(balance), to true. A useful starting point on the slides: the weakest requires and invariants that rule out runtime exceptions.",
        },
      ],
    },
    {
      id: "heap",
      heading: "How to read the HeapSort contracts",
      blocks: [
        {
          type: "p",
          text: "Sample Q5 asks for contracts, not a new algorithm. The posted formulas are the ones to be able to reconstruct. A few of them use requires in front of a loop invariant; the formula sheet’s keyword for that job is the loop invariant. The workbench shows the key as printed and a cleaned annotation beside it.",
        },
        {
          type: "bullets",
          items: [
            "heapify: arr is not null. The key writes arr != null && arr.length >= 0. The question text also says the array should not be empty.",
            "i and len are inside the array. The question says less than or equal to the length. The key writes i < arr.length && i >= 0, and the same shape for len.",
            "Loop invariants: every index k from just after j through len/2 still has parent arr[(k-1)/2] greater than or equal to the left child arr[2*k+1], and the same for the right child arr[2*k+2].",
            "After sort, the array is non-increasing: for 0 <= k < j < length, arr[k] >= arr[j].",
            "The elements are the same ones as before. The key writes a contains check against \\old(arr). The intent is “permutation of the input,” not “sorted and maybe shorter.”",
          ],
        },
      ],
    },
  ],
  agents: [
    {
      id: "badge",
      heading: "Read this after the exam topics",
      blocks: [
        {
          type: "callout",
          text: "Lower exam priority. The December review slide lists OOP principles, UML, design patterns, input space, control flow, and JML. It does not list weeks 9–12. This module is here so the last month of lecture is not a blank.",
        },
        {
          type: "p",
          text: "A language model, on the opening slides, is a probability distribution over sentences. It can generate the next word, P(next | words so far), or rank two sentences. N-grams use the previous N−1 words. Unigram, bigram, and trigram are the sizes they name. Applications they list: translation, spell correction, speech recognition, summarization, question answering.",
        },
      ],
    },
    {
      id: "train",
      heading: "Pretraining, finetuning, scaling",
      blocks: [
        {
          type: "bullets",
          items: [
            "LLMs are described as pretrained on web-scale text. Filtering covers quality (boilerplate, duplication) and safety (toxicity), and the slides note that toxicity filters can misfire on dialects.",
            "Finetuning: take a pretrained model and keep training some or all parameters on new data, with the same next-word loss, when the domain was rare in pretraining.",
            "Scaling laws on the slide: loss follows a power law in model size (parameters, not counting embeddings), dataset size, and compute.",
            "The GPT table they show: GPT-2 (2019, 1.5B, WebText), GPT-3 (2020, 175B, Common Crawl and others). Later parameter counts are marked “not disclosed.” The takeaway printed: progress is also data quality, diversity, instruction tuning, alignment, and multimodal data, not only more parameters.",
          ],
        },
      ],
    },
    {
      id: "agent",
      heading: "An agent perceives and acts",
      blocks: [
        {
          type: "p",
          text: "The agent-process deck uses Russell and Norvig: an agent perceives its environment through sensors and acts through actuators. In their mapping, the environment is a repository, a site, or a workflow. Observations are messages, files, pages, screenshots, and tool results. Actions are replies, edits, shell commands, API calls, and input events. Reward is passing tests, an LLM-as-judge rubric, or a user saying it worked.",
        },
        {
          type: "analogy",
          text: "The harness is the workshop around the model. Training changes what the model tends to do. Harness engineering changes the prompts, tools, memory, and control flow around it. Capability then comes from the combination, not from the weights alone.",
        },
        {
          type: "bullets",
          items: [
            "A tool is a typed interface: a name, a description, and a JSON schema for the arguments. read_file(path) is the example.",
            "The harness parses the call, checks it, runs it, and returns the result as observation tokens. The mini-swe-agent loop is query, then execute actions, then repeat.",
            "Chain of thought: generate reasoning tokens before the answer, and those tokens become context for what follows.",
            "Six capabilities they split between harness and training: tool calling, long context, customizability, complex tasks, environment understanding, and safety.",
            "A sandbox isolates execution and limits compute, network, and files. Docker is the example they name.",
          ],
        },
      ],
    },
    {
      id: "eval",
      heading: "How the deck says to test agents",
      blocks: [
        {
          type: "p",
          text: "Benchmarks named for code models include HumanEval, MBPP, APPS, SWE-bench and its Verified and Pro variants, Defects4J, and RepoBench. Coding-agent rows include Terminal-Bench. The research slides then describe behaviour-driven tests mined from real failures: pattern, scenario template, an executable case in a real repo, a trace, then a check for the anomaly.",
        },
        {
          type: "bullets",
          items: [
            "Bug types in the pitfalls slides: functional, usability, compatibility, performance, security. Functional correctness is called the biggest challenge.",
            "Security reports they highlight: unauthorized file operations as the largest security category, and lack of transparency as the largest privacy category.",
            "Mitigations from the same study: review the generated code, use version control, protect secret files, sandbox, prefer a local model when the data should not leave.",
            "AgentGuard’s shape is a rule: WHEN this situation, DO NOT take this shortcut, UNLESS the task asked for it, INSTEAD do the real fix, APPLY AT this step. The slide’s example forbids editing a test assertion to hide a source bug.",
          ],
        },
      ],
    },
  ],
};
