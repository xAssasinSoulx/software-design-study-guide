import type { Flashcard, ModuleId } from "../types";

function c(id: string, module: ModuleId, front: string, back: string): Flashcard {
  return { id, module, front, back };
}

export const FLASHCARDS: Flashcard[] = [
  c("f-oop-1", "oop", "What is a class, in the OOP deck’s picture?", "A blueprint describing fields and methods; an object is an instance. With javac, a public top-level class uses a matching file name. Object is the root of the class hierarchy."),
  c("f-oop-2", "oop", "public, protected, package, private", "Everywhere. Class, package, and subclasses. Class and package only. The declaring class only."),
  c("f-oop-3", "oop", "Overload versus override", "Overload: same name, different parameter lists (including inherited methods), chosen by the compiler. Override: same signature, replaces the inherited method, chosen at runtime."),
  c("f-oop-4", "oop", "When does the deck want an interface?", "The methods are a small role, the class must extend something else, or none of the methods can be implemented. No instance fields, only constants."),
  c("f-oop-5", "oop", "Why is the Student home-address claim false?", "getHomeAddress returns the Address. A caller can mutate that object even though the field is private and has no setter."),
  c("f-oop-6", "oop", "OddballException extends RuntimeException. Must the caller catch it?", "No. It is unchecked. Extending RuntimeException is legal. Sample answer: none of the above."),
  c("f-oop-7", "oop", "What is wrong with one characteristic “list order” whose blocks are sorted, reversed, and arbitrary?", "A length-1 list sits in all three. Blocks must be disjoint. Split the properties."),
  c("f-oop-8", "oop", "List<Animal> versus List<? extends Animal>", "List<Animal> can hold a giraffe and a zebra. The wildcard is one unknown subtype, not a mix you can write both into."),

  c("f-ju-1", "junit", "Unit test, test case, suite", "A class or method. One method plus one input set. A collection of cases."),
  c("f-ju-2", "junit", "@Before versus @BeforeClass", "Before every test. Once per class, and the method must be static."),
  c("f-ju-3", "junit", "assertEquals versus assertSame", "equals versus ==. Doubles need a delta."),
  c("f-ju-4", "junit", "How does the sample say to test private beta directly?", "Remove the modifier so beta is package-private. Do not leave it public, and do not call protected “package-private.”"),
  c("f-ju-5", "junit", "@Test(expected = E.class)", "The test fails if E is not thrown."),
  c("f-ju-6", "junit", "One rule from the good-test slide", "One unit, independent tests, clear names, about one assertion, test exceptions, every visibility, push coverage."),

  c("f-uml-1", "uml", "Aggregation versus composition", "Aggregation: the part can outlive the whole (hollow diamond). Composition: the part dies with the whole (filled diamond)."),
  c("f-uml-2", "uml", "Generalization versus realization", "Generalization is extends, solid line, hollow triangle on the parent. Realization is implements, dashed line, hollow triangle."),
  c("f-uml-3", "uml", "Dependency", "A change to one may force a change to the other, not both ways. Dashed arrow."),
  c("f-uml-4", "uml", "+ # − ~ and italics", "public, protected, private, package. Italics mean abstract. Underline means static."),
  c("f-uml-5", "uml", "include versus extend", "include: shared and required, arrow to the included case. extend: optional, arrow to the base, which names extension points."),
  c("f-uml-6", "uml", "What does a sequence diagram show?", "Time-ordered messages on lifelines. Guards such as [canStart]. create and destroy."),

  c("f-so-1", "solid", "S, and the review’s mapping", "One reason to change. High cohesion."),
  c("f-so-2", "solid", "O, and the review’s mapping", "Open for extension, closed for modification. Inheritance."),
  c("f-so-3", "solid", "L, and the review’s mapping", "A derived object must work where the base type was expected. Abstraction."),
  c("f-so-4", "solid", "I and D", "Do not force unused methods. Low coupling. Depend on abstractions, not concretions. A factory supplies the concrete object."),

  c("f-cr-1", "creational", "Singleton", "At most one instance and a global access point. Private constructor. Eager Logger, or lazy getInstance."),
  c("f-cr-2", "creational", "Factory versus Abstract Factory", "A factory creation method returns a product. Abstract Factory exposes creation methods for a related family of products; a concrete factory supplies one family, such as Windows widgets. It need not return factories."),
  c("f-cr-3", "creational", "Builder versus Prototype (sample Q2d)", "Builder constructs a complex object step by step. Prototype copies an existing object so the client does not depend on its class."),
  c("f-cr-4", "creational", "Builder’s four roles", "Builder, ConcreteBuilder, Director, Product. The director runs the steps. HttpRequest.newBuilder()…build() is the SDK sketch."),
  c("f-cr-5", "creational", "Shallow versus deep copy", "Shallow copies the outer object and shares the inners. Deep clones the nested objects. p2 = p1 is only a second name."),
  c("f-cr-6", "creational", "Why is “all patterns reduce complexity” false?", "The key says false. Factory’s own slide lists more subclasses and more complicated code."),

  c("f-st-1", "structural", "Adapter versus Bridge (sample Q2e)", "Adapter makes incompatible interfaces collaborate. Bridge splits abstraction from implementation so each can change."),
  c("f-st-2", "structural", "Object adapter versus class adapter", "Object adapter holds the adaptee and works for its subclasses. Class adapter inherits both sides, one object, and can override the adaptee."),
  c("f-st-3", "structural", "Composite", "One interface for a leaf and for a group. Department.hasBudget sums its children."),
  c("f-st-4", "structural", "Decorator versus Proxy versus Adapter", "Decorator keeps the interface and adds behaviour, usually chained, always holding the wrappee. Proxy controls access and may not hold a direct reference. Adapter’s interface differs."),
  c("f-st-5", "structural", "Facade", "One higher-level entry to a subsystem. CarEngineFacade.startEngine. It need not hide every low-level call."),
  c("f-st-6", "structural", "Flyweight", "Share the intrinsic state. The client passes extrinsic state. Five colours, a thousand drawings."),

  c("f-be-1", "behavioral", "Visitor in one sentence", "New operations without editing the elements. accept then visit(this) is double dispatch."),
  c("f-be-2", "behavioral", "Sample Q6 names", "ComputerComponent.accept. Keyboard, Mouse, Monitor, Computer. ComputerComponentVisitor. ComputerDisplayVisitor. VisitorDemo. The key draws ComputerPart."),
  c("f-be-3", "behavioral", "Iterator", "Walk a collection without seeing its representation. Depth-first and breadth-first over one tree."),
  c("f-be-4", "behavioral", "State versus the phone", "alert() delegates to the current state object. setState swaps vibration for silent."),
  c("f-be-5", "behavioral", "Observer collaboration", "SetState, Notify, Update, GetState. Clocks do not know each other."),
  c("f-be-6", "behavioral", "Strategy and Command", "Strategy: a family of algorithms behind one interface, swapped by the client. Command: the request is an object. Waiter invokes, chef receives."),

  c("f-pr-1", "process", "Prototype model versus Spiral", "Prototype clarifies unclear requirements by revising a prototype. Spiral adds explicit risk analysis and does the riskiest sub-problem each loop."),
  c("f-pr-2", "process", "Waterfall", "Linear, every step documented, test at the end. Royce 1970. Stable requirements. Change is expensive."),
  c("f-pr-3", "process", "Scrum’s sprint", "2–4 weeks. Designed, coded, and tested inside the sprint. No engineering practices prescribed. No changes mid-sprint. Team of about 5–9."),
  c("f-pr-4", "process", "Closed layer", "A layer serves only the layer above and uses only the next layer below. Open layers may call any layer below."),
  c("f-pr-5", "process", "Pipes and filters versus batch", "Filters transform a stream incrementally and do not share state. Batch programs run to completion, one after another."),
  c("f-pr-6", "process", "MVC", "Model: domain data and rules. View: display. Controller: mediate. Updates use Observer. The model does not depend on the view."),
  c("f-pr-7", "process", "REST in one line", "Resources, URIs, HTTP, stateless requests, hypermedia drives the next state."),

  c("f-te-1", "testing", "Red, green, refactor", "A failing test first. The least code that passes. Clean up while the tests stay green."),
  c("f-te-2", "testing", "Each choice, pair-wise, all combinations", "Every block appears. Every pair of blocks from different characteristics appears. Every combination. Counts: max blocks, at least the product of the two largest, the full product."),
  c("f-te-3", "testing", "triangle() each-choice values", "(2,2,2), (1,1,1), (0,0,0), (−1,−1,−1). Four blocks: >1, =1, =0, <0."),
  c("f-te-4", "testing", "Randoop versus EvoSuite", "Randoop: random, feedback-driven. EvoSuite: search-based, JUnit 4, coverage distance. The Randoop sentence is from the sample key."),
  c("f-te-5", "testing", "Total versus additional statement coverage", "Total sorts by how many statements a test covers. Additional picks the test that covers the most statements not yet covered."),
  c("f-te-6", "testing", "Why can old coverage be wrong?", "A later revision changes the code, so last run’s matrix no longer matches."),
  c("f-te-7", "testing", "Sample Q3 total order", "TC2|TC3, then TC5|TC6, then TC1|TC4, then TC7|TC8. Counts 5, 4, 3, 2."),

  c("f-cf-1", "cfg", "Basic block", "If the first statement runs, every statement in the block runs. No branch inside."),
  c("f-cf-2", "cfg", "The printed coverage formula", "Executed branches over total branches. The slide titles it path coverage."),
  c("f-cf-3", "cfg", "Eight nodes of exp_by_squaring", "1 init, 2 while, 3 even test, 4 even body, 5 odd body, 6 multiply and sign test, 7 reciprocal, 8 return."),
  c("f-cf-4", "cfg", "Path for x=1, n=2", "1-2-3-4-2-6-8. The key writes coverage 1/6. Four of the six decision outcomes are actually taken."),
  c("f-cf-5", "cfg", "Inputs that reach every line", "Some n > 1, some n < 1, some n < 0. Even and odd |n| > 1 split the two loop bodies."),
  c("f-cf-6", "cfg", "printSum’s three tests", "3+9 red, −5+−8 blue, −5+5 falls through because the sum is 0."),

  c("f-jm-1", "jml", "requires and ensures", "Precondition: otherwise behaviour is undefined. Postcondition: must hold on a normal return."),
  c("f-jm-2", "jml", "\\old and \\result", "Value in the pre-state. The value returned."),
  c("f-jm-3", "jml", "The four logical operators on the formula sheet", "==> implies, <== is implied by, <==> iff, <=!=> exclusive. ==> does not evaluate the right side when the left is false."),
  c("f-jm-4", "jml", "\\forall form", "\\forall T x; range; body. Body is boolean. \\exists is the same shape."),
  c("f-jm-5", "jml", "invariant versus loop_invariant", "Class invariant: every visible call and return, including exceptions, and it is part of every contract. Loop invariant: true on each iteration."),
  c("f-jm-6", "jml", "assignable", "The frame: the only locations the method may change. The slides do not use modifies."),
  c("f-jm-7", "jml", "HeapSort sort is sorted how?", "Non-increasing: for k < j, arr[k] >= arr[j]. The elements are the ones that were already there."),
  c("f-jm-8", "jml", "Why an invariant can miss a bad withdraw", "Adding the amount can keep balance positive. The postcondition balance == old balance − amount is what fails."),

  c("f-ag-1", "agents", "Is this module on the review list?", "No. The review lists OOP, UML, patterns, input space, control flow, and JML. Lower exam priority."),
  c("f-ag-2", "agents", "Language model", "A probability distribution over sentences. N-grams use the previous n−1 words."),
  c("f-ag-3", "agents", "Agent (Russell and Norvig)", "Perceives through sensors, acts through actuators. Here: a repo, tool results, edits and shell commands, tests as reward."),
  c("f-ag-4", "agents", "Tool versus harness", "A tool is a name, a description, and a JSON schema. The harness checks the call, runs it, and returns observations. Training changes the model. The harness changes the system around it."),
  c("f-ag-5", "agents", "AgentGuard’s shortcut", "Do not edit the test assertion to hide a source bug, unless the task asked for a test fix. Fix the implementation and rerun."),
  c("f-ag-6", "agents", "Largest security category they print", "Unauthorized file operations. The largest privacy category is lack of transparency."),
];

export function cardsFor(module: ModuleId | "all"): Flashcard[] {
  if (module === "all") return FLASHCARDS;
  return FLASHCARDS.filter((c) => c.module === module);
}
