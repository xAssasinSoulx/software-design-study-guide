export type Walkthrough = {
  id: string;
  title: string;
  points: string;
  prompt: string;
  official: string;
  marking: string;
  variant: {
    prompt: string;
    model: string;
  };
};

export const WALKTHROUGH: Walkthrough[] = [
  {
    id: "q1",
    title: "Question 1 — ten multiple-choice items",
    points: "10 points, 1 each",
    prompt:
      "The paper gives ten short claims: testing a private helper, an unchecked exception, Waterfall versus Scrum design, interfaces, a package-private field, abstract methods, a leaked Address, patterns and complexity, contracts as requirements, and the abstract-method claim again.",
    official:
      "d, e, b, b, b, b, b, b, a, b. In words: package-private beta; none of the exception obligations; the “much more design in Waterfall” claim is false; an interface can extend interfaces; the package-private field does not compile across packages; abstract and interface methods need not all be reimplemented; returning a mutable Address leaks; not every pattern reduces complexity; a contract counts as a requirement; the repeated abstract-method claim is false again.",
    marking: "One point each. Q6 and Q10 are the same statement.",
    variant: {
      prompt:
        "Fresh variant. class Secret { private int code; int hint; protected int clue; } class Agent extends Secret, in another package, writes this.hint = 1 and this.clue = 2 and this.code = 3. Which of the three assignments compile, and why?",
      model:
        "this.code does not compile: private stops at Secret. this.hint does not compile: no modifier is package-private, and Agent is in another package. this.clue compiles: protected is visible to a subclass in another package. This is the same access table as Q1.1 and Q1.5.",
    },
  },
  {
    id: "q2",
    title: "Question 2 — five comparisons",
    points: "10 points, 2 each",
    prompt:
      "(a) Randoop versus EvoSuite. (b) Aggregation versus composition. (c) Prototype model versus Spiral model. (d) Builder versus Prototype. (e) Adapter versus Bridge.",
    official:
      "(a) Randoop is random and feedback-driven. EvoSuite is search-based. (b) Aggregation: the child can exist without the parent. Composition: the child cannot. (c) Whether risk analysis is considered. (d) Builder constructs a complex object step by step. Prototype copies an existing object without depending on its class. (e) Adapter lets incompatible interfaces collaborate. Bridge splits abstraction from implementation.",
    marking: "Two points per part. Short and exact beats a paragraph that misses the distinction.",
    variant: {
      prompt:
        "Fresh variant, same shape. In four or five sentences, distinguish Factory from Abstract Factory, and Decorator from Proxy.",
      model:
        "Factory returns one product and hides which concrete class it picked. Abstract Factory returns a factory for a whole family, so a Windows button is not paired with a Mac checkbox. Decorator keeps the wrapped object’s interface and adds behaviour, and it always holds the wrappee, often in a chain. Proxy controls access, is usually not chained, and might not hold a direct reference.",
    },
  },
  {
    id: "q3",
    title: "Question 3 — test prioritization",
    points: "20 points: 6 + 6 + 4 + 4",
    prompt:
      "A 12-statement by 8-test coverage matrix. (a) Total statement coverage order. (b) At least 20 additional-statement-coverage orders. (c) Which strategy is better here, and why? (d) Why might coverage from the last regression run be wrong?",
    official:
      "(a) TC2|TC3, TC5|TC6, TC1|TC4, TC7|TC8. Any order inside a tie. Counts are 5, 4, 3, 2. (b) The key lists families such as TC2, TC6, TC7, TC5 || TC8, then any order of the three tests that add nothing, and several families that start TC3, TC5, … or TC3, TC2, …. (c) Additional is better: it covers every statement with fewer tests. (d) Later revisions change the code, so the old coverage is inaccurate.",
    marking:
      "Part (b): −2 for a wrong order, −2 if you do not reach 20 orders. The “||” in the key means those tests tie at that position, or add no new statements and may be permuted.",
    variant: {
      prompt:
        "Fresh variant. Tests A, B, and C cover statements {1,2,3}, {1,2}, and {3,4}. Give one total order and one additional order. Which reaches full coverage sooner?",
      model:
        "Totals: A covers 3, B covers 2, C covers 2, so A then B|C. Additional: A first (3 new). Then C adds statement 4, while B adds nothing, so A, C, B. Additional covers all four statements by the second test. Total might run B second and still be missing statement 4.",
    },
  },
  {
    id: "q4",
    title: "Question 4 — control-flow graph",
    points: "20 points: 10 + 5 + 5",
    prompt:
      "Draw the minimal 8-node basic-block CFG of exp_by_squaring_iterative. Give the branch coverage of {x = 1, n = 2}, with working. Give a set of inputs that covers every line.",
    official:
      "Nodes: (1) z = abs(n), r = 1. (2) while z > 1. (3) if z % 2 == 0. (4) even body, back to 2. (5) odd body, back to 2. (6) r = r * x and the n < 0 test. (7) r = 1/r. (8) return. The path for n = 2 is 1-2-3-4-2-6-8. The key says there are 6 branches and the coverage is 1/6. Inputs: {x anything, n > 1}, {x anything, n < 1}, {x anything, n < 0}.",
    marking:
      "Structure must match. The notes deduct 6 if the while is wrong, 5 if the first if/else is wrong, 4 if the second if is wrong. Counting the six decision outcomes, the n = 2 path takes four (while true, even, while false, n ≥ 0). The key as written says 1/6. Use 4/6 for decision-outcome coverage and show the path; flag the conflicting key rather than treating 1/6 as the computed result.",
    variant: {
      prompt:
        "Fresh variant. For the same graph, which nodes does {x = 2, n = −3} visit, and which of the six decision outcomes does it take?",
      model:
        "z starts at 3. The while is true, 3 is odd, so the odd body runs: r becomes 2, x becomes 4, z becomes 1. The while is then false. r becomes 8, and n is negative, so r becomes 1/8. Nodes: 1, 2, 3, 5, 2, 6, 7, 8. Outcomes: while true, odd, while false, n < 0. Even and n ≥ 0 are missed.",
    },
  },
  {
    id: "q5",
    title: "Question 5 — HeapSort contracts",
    points: "20 points: 2 + 2 + 4 + 4 + 4 + 4",
    prompt:
      "Write JML for heapify and sort: non-null array, i and len in range, two loop invariants (parent versus left child, parent versus right child), sort produces non-increasing order, and the elements are the same elements as before.",
    official:
      "a) requires arr != null && arr.length >= 0. b) requires i < arr.length && i >= 0, and the same shape for len. c) loop_invariant \\forall int k; j < k <= len/2; arr[(k-1)/2] >= arr[2*k+1]. d) the same with arr[2*k+2]. e) ensures \\forall int k, j; 0 <= k < j < arr.length; arr[k] >= arr[j]. f) ensures the elements of arr occur in \\old(arr). The key writes requires in front of the loop invariants; the formula sheet’s keyword is the loop invariant.",
    marking:
      "The question text says the array should not be empty, and that i and len are less than or equal to the length. The key as printed uses length >= 0 and a strict <. Reproduce the key’s formulas, and if you tighten “empty” to length > 0, say you are following the question wording.",
    variant: {
      prompt:
        "Fresh variant. Specify int max(int[] a): the array is non-null and non-empty, the result equals some element, and no element is greater.",
      model:
        "requires a != null && a.length > 0; ensures (\\exists int i; 0 <= i && i < a.length; a[i] == \\result); ensures (\\forall int i; 0 <= i && i < a.length; a[i] <= \\result);",
    },
  },
  {
    id: "q6",
    title: "Question 6 — Visitor class diagram",
    points: "20 points: 10 + 6 + 4",
    prompt:
      "Draw the UML for a Visitor over ComputerComponent, with Keyboard, Mouse, Monitor, and Computer, a ComputerComponentVisitor, a ComputerDisplayVisitor, and a VisitorDemo that uses Computer and the display visitor.",
    official:
      "Part 1: «interface» ComputerPart (the question’s name is ComputerComponent) with accept, and four realizing classes each with accept. Computer also holds a ComputerPart array. Part 2: «interface» ComputerPartVisitor with visit(Computer), visit(Mouse), visit(Keyboard), visit(Monitor), realized by ComputerPartDisplayVisitor with the same four visits. Part 3: VisitorPatternDemo depends on the display visitor and on the element side.",
    marking:
      "Part 1 (10): −3 if any of the four realization arrows is missing, −2 if the element type is not marked «interface», −5 if accept is missing on any of the five types. Part 2 (6): −1 if the visitor realization is missing, −5 if visit is missing on either type. Part 3 (4): −4 if the demo is not tied to the other two classes. The question text and the solution sheet use different type names for the same roles.",
    variant: {
      prompt:
        "Fresh variant. Sketch the participants for the lecture’s account visitor: a new inquiry must be added without editing CheckingAccount or SavingsAccount. Name the methods, not a full diagram.",
      model:
        "Account has accept(AccountVisitor). CheckingAccount.accept calls visitCheckingAccount(this). SavingsAccount does the same with its visit. AccountVisitor declares both visits. AccountInquiryVisitor implements them and stores the text it will display. Main creates the accounts and one visitor and calls accept. A second operation is a second visitor class, not a new method on Account.",
    },
  },
];
