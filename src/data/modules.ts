import type { ModuleInfo } from "../types";

export const MODULES: ModuleInfo[] = [
  {
    id: "oop",
    title: "OOP design principles",
    short: "OOP",
    examWeight: "core",
    blurb: "Abstraction, encapsulation, inheritance, polymorphism, interfaces, and access.",
  },
  {
    id: "junit",
    title: "JUnit and unit testing",
    short: "JUnit",
    examWeight: "supporting",
    blurb: "Fixtures, assertions, exceptions, and what “test beta directly” actually means.",
  },
  {
    id: "uml",
    title: "UML",
    short: "UML",
    examWeight: "core",
    blurb: "Class relationships, multiplicity, and sequence diagrams.",
  },
  {
    id: "solid",
    title: "SOLID",
    short: "SOLID",
    examWeight: "core",
    blurb: "Five principles the review slides tie to cohesion, inheritance, and coupling.",
  },
  {
    id: "creational",
    title: "Creational patterns",
    short: "Creational",
    examWeight: "core",
    blurb: "Singleton, Factory, Abstract Factory, Builder, Prototype.",
  },
  {
    id: "structural",
    title: "Structural patterns",
    short: "Structural",
    examWeight: "core",
    blurb: "Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.",
  },
  {
    id: "behavioral",
    title: "Behavioral patterns",
    short: "Behavioral",
    examWeight: "core",
    blurb: "Visitor, Iterator, State, Observer, Strategy, Command.",
  },
  {
    id: "process",
    title: "Process and architecture",
    short: "Process",
    examWeight: "supporting",
    blurb: "Waterfall, Prototype, Spiral, Scrum, and the architecture styles from the deck.",
  },
  {
    id: "testing",
    title: "Testing design",
    short: "Testing",
    examWeight: "core",
    blurb: "TDD, input space, EvoSuite, and total vs additional coverage.",
  },
  {
    id: "cfg",
    title: "Control-flow graphs",
    short: "CFG",
    examWeight: "core",
    blurb: "Basic blocks, branches, and choosing inputs that walk the graph.",
  },
  {
    id: "jml",
    title: "Design by Contract and JML",
    short: "JML",
    examWeight: "core",
    blurb: "requires, ensures, old, result, quantifiers, invariants.",
  },
  {
    id: "agents",
    title: "SE in the era of LLMs and agents",
    short: "Agents",
    examWeight: "lower",
    blurb: "Weeks 9–12. Not on the review-slide topic list.",
  },
];

export function moduleById(id: string): ModuleInfo | undefined {
  return MODULES.find((m) => m.id === id);
}
