import type { ComparePair } from "../types";

export const COMPARES: ComparePair[] = [
  {
    id: "agg-comp",
    left: "Aggregation",
    right: "Composition",
    module: "uml",
    source: "W22 sample Q2(b); review slides on relationships",
    prompt: "What is the difference between an aggregation and a composition?",
    modelAnswer:
      "Aggregation is a whole-part relationship in which the child can exist independently of the parent. Composition is a whole-part relationship in which the child cannot exist independently of the parent: when the container is destroyed, the contained objects are destroyed.",
    keyPoints: [
      "Both are whole-part associations.",
      "The lifecycle is the difference the review slide isolates.",
      "Hollow diamond for aggregation, filled diamond for composition, drawn on the whole.",
    ],
  },
  {
    id: "builder-proto",
    left: "Builder",
    right: "Prototype",
    module: "creational",
    source: "W22 sample Q2(d)",
    prompt: "What is the difference between the Builder pattern and the Prototype pattern?",
    modelAnswer:
      "Builder is a creational pattern that constructs a complex object step by step, separating the construction process from the representation. Prototype is a creational pattern that creates a new object by copying an existing prototypical instance, so the client does not depend on the concrete class.",
    keyPoints: [
      "Builder: Director runs steps on a Builder; the product is assembled.",
      "Prototype: clone, then modify the copy.",
      "Do not confuse this Prototype with the Prototype process model.",
    ],
  },
  {
    id: "adapter-bridge",
    left: "Adapter",
    right: "Bridge",
    module: "structural",
    source: "W22 sample Q2(e); structural deck",
    prompt: "What is the difference between the Adapter pattern and the Bridge pattern?",
    modelAnswer:
      "Adapter lets objects with incompatible interfaces collaborate: it converts one interface into the one the client already expects. Bridge splits a class into two hierarchies, an abstraction and an implementation, so each can vary without forcing the client to change.",
    keyPoints: [
      "Both involve an object that sits between a client and another type.",
      "Adapter’s goal is compatibility with an existing interface.",
      "Bridge’s goal is independent change of interface and implementation.",
    ],
  },
  {
    id: "randoop-evo",
    left: "Randoop",
    right: "EvoSuite",
    module: "testing",
    source: "W22 sample Q2(a); EvoSuite is also on the automation slides",
    prompt: "What is the difference between Randoop and EvoSuite for test generation?",
    modelAnswer:
      "Randoop is a random, feedback-driven test generator. EvoSuite is a search-based test generator. On the automation slides, EvoSuite (Fraser and Arcuri, 2010) emits JUnit 4 tests and uses coverage distance as its fitness, aimed at statement coverage.",
    keyPoints: [
      "The two-point sample answer is random/feedback-driven versus search-based.",
      "Randoop is not named in the lecture decks. The definition comes from the sample solution.",
      "Search here means optimizing a coverage fitness, not symbolic execution.",
    ],
  },
  {
    id: "proto-spiral",
    left: "Prototype model",
    right: "Spiral model",
    module: "process",
    source: "W22 sample Q2(c); process deck",
    prompt: "What is the difference between the Prototype model and the Spiral model?",
    modelAnswer:
      "The posted answer is whether risk analysis is considered. The Prototype model builds and revises a prototype until requirements are clear. The Spiral model combines waterfall and prototyping and adds explicit risk analysis: each iteration solves the highest-risk sub-problem. Its quadrants are Plan, Risk Analysis, Engineering, and Customer evaluation.",
    keyPoints: [
      "Lead with risk analysis. That is what the key awards.",
      "Prototype’s listed benefit is reducing the risk of wrong requirements, not a risk-management phase.",
      "Spiral is the model the slides call risk-driven (Boehm).",
    ],
  },
  {
    id: "iface-abs",
    left: "Interface",
    right: "Abstract class",
    module: "oop",
    source: "OOP deck; sample Q1.4 and Q1.6",
    prompt: "What is the difference between a Java interface and an abstract class, as this course draws it?",
    modelAnswer:
      "An abstract class can mix concrete and abstract methods, can have fields, and cannot be instantiated. A class extends only one of them. An interface, on these slides, has only abstract methods and constants, no instance fields and no implementation. A class may implement several interfaces, and an interface extends other interfaces rather than implementing them.",
    keyPoints: [
      "Use an abstract class for a real is-a that can share code.",
      "Use an interface when the role is small or the class already has a superclass.",
      "Not every method has to be reimplemented in every subclass. Concrete methods and abstract subclasses are the exceptions. Q1.6 is false.",
    ],
  },
  {
    id: "strategy-state",
    left: "Strategy",
    right: "State",
    module: "behavioral",
    source: "Behavioral deck. The slides do not print this contrast; it is the natural pair of their two intents.",
    prompt: "What is the difference between Strategy and State?",
    modelAnswer:
      "Strategy puts a family of algorithms behind one interface so the client can swap them, independently of the context. The array printer swaps plain, ascending, and descending. State lets an object change its behaviour when its own internal state changes. The phone’s alert() keeps the same call while Vibration is replaced by Silent. In Strategy the client chooses the algorithm. In State the context’s current state object decides, and transitions replace that object.",
    keyPoints: [
      "Same shape: a context holding a polymorphic helper.",
      "The intent differs. Strategy is a chosen algorithm. State is behaviour that follows internal mode.",
      "The decks teach both and do not print this comparison. Say that if you are asked where it comes from.",
    ],
  },
  {
    id: "dec-proxy",
    left: "Decorator",
    right: "Proxy",
    module: "structural",
    source: "Structural deck",
    prompt: "What is the difference between Decorator and Proxy?",
    modelAnswer:
      "Both wrap another object. A decorator has the same interface as the object it wraps, forwards the call, and adds behaviour. Decorators are often chained, and a decorator always holds the wrappee. A proxy controls access. It may refuse an operation, it is usually not chained, and it may not hold a direct reference: a remote proxy does not, and a lazy proxy creates the real object on first use.",
    keyPoints: [
      "Adapter is the third wrapper, and its interface differs.",
      "Decorator’s example is borders and scrollbars, or milk on coffee.",
      "Proxy kinds named: remote, virtual, protection.",
    ],
  },
  {
    id: "factory-af",
    left: "Factory",
    right: "Abstract Factory",
    module: "creational",
    source: "Creational deck",
    prompt: "What is the difference between Factory and Abstract Factory?",
    modelAnswer:
      "A factory creation method returns a product (NameFactory returns a Namer). Abstract Factory exposes creation methods for several related product types. A WindowsFactory produces a Windows button and a Windows checkbox through shared product interfaces. Selecting the concrete factory is a separate setup step; Abstract Factory need not return other factories.",
    keyPoints: [
      "The point of the family is to avoid mixing products from different families.",
      "Builder is the other neighbour: one complex object, step by step, rather than a family.",
      "The lab Application depends on GUIFactory, not on WindowsButton.",
    ],
  },
  {
    id: "total-add",
    left: "Total statement coverage",
    right: "Additional statement coverage",
    module: "testing",
    source: "W22 sample Q3",
    prompt: "What is the difference between total and additional statement-coverage prioritization?",
    modelAnswer:
      "Total statement coverage sorts the tests by how many statements each one covers, largest first. Ties may be broken either way. Additional statement coverage repeatedly chooses the test that covers the most statements that are not yet covered. On the sample, additional is the better order because every statement is covered with fewer tests. Coverage taken from the previous revision can be stale, because the code may have changed.",
    keyPoints: [
      "Total ignores what earlier tests in the order already covered.",
      "Additional’s tie rule is the same: pick either test when the new-statement counts match.",
      "The sample totals are 5, 4, 3, and 2, in pairs.",
    ],
  },
  {
    id: "ecc-pwc",
    left: "Each-choice",
    right: "Pair-wise",
    module: "testing",
    source: "Input-space deck and the review slides",
    prompt: "What is the difference between each-choice coverage and pair-wise coverage?",
    modelAnswer:
      "Each-choice requires that every block of every characteristic appear in at least one test. The number of tests is the number of blocks in the largest characteristic. Pair-wise requires that each of those blocks be combined with a block from every other characteristic. The number of tests is at least the product of the two largest characteristics. For triangle(), each-choice is 4 tests and the printed pair-wise table has 16. All-combinations would be 64.",
    keyPoints: [
      "Each-choice is cheap and can miss interactions.",
      "Pair-wise is the interaction criterion the slides actually define.",
      "Blocks must still be disjoint and complete before either criterion is applied.",
    ],
  },
  {
    id: "water-scrum",
    left: "Waterfall",
    right: "Scrum",
    module: "process",
    source: "Process deck; sample Q1.3",
    prompt: "How do Waterfall and Scrum differ in the way design and testing happen?",
    modelAnswer:
      "Waterfall finishes one documented step before the next and tests at the end. There is no working software until late, and change is the expensive operation. Scrum does not prescribe engineering practices. Inside a sprint of two to four weeks the product is designed, coded, and tested, and a working increment comes out. Sprint planning includes deciding how to meet the goal. The sample claim that Waterfall does much more product design is marked false.",
    keyPoints: [
      "Scrum roles: product owner, ScrumMaster, team of about 5–9.",
      "No changes during the sprint.",
      "XP, not Scrum, is the one that prescribes TDD and pair programming.",
    ],
  },
  {
    id: "shallow-deep",
    left: "Shallow copy",
    right: "Deep copy",
    module: "creational",
    source: "Prototype slides",
    prompt: "What is the difference between a shallow copy and a deep copy?",
    modelAnswer:
      "A reference assignment creates no new object. A shallow copy duplicates the outer object and shares the objects it points at. The default clone is shallow, so a change to a nested object shows up on both sides. A deep copy clones those nested objects too, so the copy is independent. The slides prefer shallow copies for primitive fields and deep copies when fields reference other objects.",
    keyPoints: [
      "clone returns Object and needs a cast.",
      "The class must implement Cloneable.",
      "The character-template lab asks you to show a shallow copy that corrupts another character’s inventory.",
    ],
  },
  {
    id: "class-object-adapter",
    left: "Class adapter",
    right: "Object adapter",
    module: "structural",
    source: "Structural deck",
    prompt: "What is the difference between a class adapter and an object adapter?",
    modelAnswer:
      "A class adapter inherits the target and the adaptee. Java has no multiple class inheritance, so at least one side is an interface. There is one object, and the adapter can override adaptee behaviour. An object adapter implements the target and holds an adaptee. One adapter then works for the adaptee’s subclasses. Overriding adaptee behaviour is harder: you subclass the adaptee and point the adapter at that subclass.",
    keyPoints: [
      "RoundToSquarePegAdapter is the object-adapter sketch.",
      "PegAdapter, implementing both peg interfaces, is the two-way class-adapter sketch.",
      "The client depends on the target, not on the adaptee.",
    ],
  },
  {
    id: "pre-post",
    left: "Precondition",
    right: "Postcondition",
    module: "jml",
    source: "DbC and JML decks; the exam formula sheet",
    prompt: "What is the difference between a precondition and a postcondition?",
    modelAnswer:
      "A precondition (requires) is the caller’s obligation. If it is false, the method’s behaviour is undefined. A postcondition (ensures) is what the caller may rely on when the method returns normally, provided the precondition held. The client’s benefit is the postcondition. The supplier’s benefit is the precondition. An invariant is included in both, and it must also hold if an exception is thrown.",
    keyPoints: [
      "\\old refers to the pre-state inside a postcondition.",
      "\\result is the returned value.",
      "A wrong withdraw can preserve balance > 0 and still break the postcondition.",
    ],
  },
  {
    id: "stmt-branch",
    left: "Statement coverage",
    right: "Branch coverage",
    module: "cfg",
    source: "Testing slides; sample Q4",
    prompt: "What is the difference between covering statements and covering branches?",
    modelAnswer:
      "Statement coverage asks which nodes ran. Branch coverage asks which decision outcomes ran. The only formula the testing slides print, under the title Path Coverage, is executed branches divided by total branches. On the sample exponentiation graph there are six decision outcomes. The path for n = 2 visits nodes 1, 2, 3, 4, 2, 6, and 8, which is four of those six outcomes. The posted key writes 1/6.",
    keyPoints: [
      "A basic block has no internal branch.",
      "One test can revisit a decision, the way the while is both true and then false for n = 2.",
      "Line coverage, condition coverage, and method coverage are named and not separately defined.",
    ],
  },
  {
    id: "facade-adapter",
    left: "Facade",
    right: "Adapter",
    module: "structural",
    source: "Java SDK deck’s “common confusions”",
    prompt: "What is the difference between Facade and Adapter?",
    modelAnswer:
      "A facade offers one higher-level entry to a subsystem so the client does not orchestrate every part. CarEngineFacade.startEngine is the example. An adapter makes two incompatible interfaces work together. The structural deck asks this question and does not answer it. The SDK deck does: facade simplifies, adapter reconciles.",
    keyPoints: [
      "Facade may leave low-level operations reachable.",
      "Adapter’s interface is the one the client already speaks.",
      "AIClient.chat is the SDK facade sketch. S3Adapter is the adapter sketch.",
    ],
  },
  {
    id: "overload-override",
    left: "Overloading",
    right: "Overriding",
    module: "oop",
    source: "OOP deck",
    prompt: "What is the difference between overloading and overriding?",
    modelAnswer:
      "Overloading uses the same name with different parameter lists; inherited methods can participate. The compiler picks. Overriding replaces an inherited method that has the same signature. The runtime type of the receiver picks. A final method can be overloaded in spirit by other signatures, but it cannot be overridden.",
    keyPoints: [
      "Polymorphism on the slides is “program in the general,” which is overriding.",
      "Inheritance is transitive and single for classes.",
      "Do not redraw overridden methods as if they were overloads on a class diagram.",
    ],
  },
];
