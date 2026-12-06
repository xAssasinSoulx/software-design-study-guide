export type UmlBox = {
  id: string;
  name: string;
  stereotype?: string;
  x: number;
  y: number;
  w: number;
  attrs?: string[];
  methods: string[];
};

export type UmlEdge = {
  from: string;
  to: string;
  kind: "realization" | "generalization" | "association" | "composition" | "aggregation" | "dependency";
  label?: string;
};

export type Scenario = {
  id: string;
  title: string;
  story: string;
  options: string[];
  answer: string;
  why: string;
  boxes: UmlBox[];
  edges: UmlEdge[];
};

const box = (
  id: string,
  name: string,
  x: number,
  y: number,
  methods: string[],
  extra?: Partial<UmlBox>,
): UmlBox => ({ id, name, x, y, w: extra?.w ?? 150, methods, ...extra });

export const SCENARIOS: Scenario[] = [
  {
    id: "logger",
    title: "One logger",
    story:
      "LoginService and PaymentService must write to the same log. Clients must not call new Logger(). The lab solution keeps a private constructor and a static getInstance.",
    options: ["Singleton", "Prototype", "Observer", "Facade"],
    answer: "Singleton",
    why: "One instance and a global access point. The solution is eager: a static final INSTANCE.",
    boxes: [
      box("logger", "Logger", 280, 40, ["+ getInstance(): Logger", "+ log(message)"], {
        attrs: ["− INSTANCE"],
      }),
      box("login", "LoginService", 80, 220, ["+ login(name)"]),
      box("pay", "PaymentService", 420, 220, ["+ processPayment(amount)"]),
    ],
    edges: [
      { from: "login", to: "logger", kind: "dependency", label: "getInstance" },
      { from: "pay", to: "logger", kind: "dependency", label: "getInstance" },
    ],
  },
  {
    id: "notify",
    title: "Email, SMS, or push",
    story:
      "The client asks for a channel by name and only calls send. It must not construct EmailNotification, SMSNotification, or PushNotification. FAX is rejected.",
    options: ["Factory", "Composite", "State", "Bridge"],
    answer: "Factory",
    why: "NotificationFactory.createNotification decides the concrete class. The client depends on the Notification interface.",
    boxes: [
      box("n", "«interface»\nNotification", 300, 30, ["+ send(message)"], { stereotype: "interface", w: 170 }),
      box("e", "EmailNotification", 40, 200, ["+ send(message)"]),
      box("s", "SMSNotification", 230, 200, ["+ send(message)"]),
      box("p", "PushNotification", 430, 200, ["+ send(message)"]),
      box("f", "NotificationFactory", 250, 360, ["+ createNotification(type)"]),
    ],
    edges: [
      { from: "e", to: "n", kind: "realization" },
      { from: "s", to: "n", kind: "realization" },
      { from: "p", to: "n", kind: "realization" },
      { from: "f", to: "n", kind: "dependency", label: "creates" },
    ],
  },
  {
    id: "gui",
    title: "Windows widgets stay together",
    story:
      "Application must render a button and a checkbox from the same family. Switching to Mac must not leave a Windows checkbox behind. Adding Linux should not edit Application.",
    options: ["Abstract Factory", "Singleton", "Adapter", "Command"],
    answer: "Abstract Factory",
    why: "GUIFactory is one level above a single product factory. WindowsFactory and MacFactory each return a matching pair.",
    boxes: [
      box("gf", "«interface»\nGUIFactory", 300, 20, ["+ createButton()", "+ createCheckbox()"], { w: 170 }),
      box("wf", "WindowsFactory", 80, 180, ["+ createButton()", "+ createCheckbox()"]),
      box("mf", "MacFactory", 480, 180, ["+ createButton()", "+ createCheckbox()"]),
      box("app", "Application", 300, 340, ["+ render()"], { w: 160 }),
    ],
    edges: [
      { from: "wf", to: "gf", kind: "realization" },
      { from: "mf", to: "gf", kind: "realization" },
      { from: "app", to: "gf", kind: "dependency" },
    ],
  },
  {
    id: "pizza",
    title: "The same steps, two pizzas",
    story:
      "A waiter runs the same sequence — dough, sauce, topping — and a Hawaiian builder and a spicy builder fill in different parts. The client does not call the setters itself.",
    options: ["Builder", "Factory", "Prototype", "Template Method"],
    answer: "Builder",
    why: "Director (Waiter) plus ConcreteBuilder plus Product. The SDK cousin is HttpRequest.newBuilder()…build(). Template Method is not taught in the behavioural deck.",
    boxes: [
      box("b", "PizzaBuilder", 300, 20, ["+ buildDough()", "+ buildSauce()", "+ buildTopping()", "+ getPizza()"], { w: 180 }),
      box("h", "HawaiianPizzaBuilder", 40, 190, ["+ buildDough()", "+ buildSauce()", "+ buildTopping()"]),
      box("s", "SpicyPizzaBuilder", 420, 190, ["+ buildDough()", "+ buildSauce()", "+ buildTopping()"]),
      box("w", "Waiter", 300, 360, ["+ constructPizza()", "+ getPizza()"]),
    ],
    edges: [
      { from: "h", to: "b", kind: "generalization" },
      { from: "s", to: "b", kind: "generalization" },
      { from: "w", to: "b", kind: "association", label: "director" },
    ],
  },
  {
    id: "swim",
    title: "A second sort without a second query",
    story:
      "SwimData is expensive to build from a file. The client needs the same swimmers sorted by name and, separately, by time. A new instance would repeat the file read.",
    options: ["Prototype", "Singleton", "Flyweight", "Observer"],
    answer: "Prototype",
    why: "Copy the prototypical SwimData and sort the copy. clone returns Object. Nested mutable fields need a deep copy if they must not be shared.",
    boxes: [
      box("sd", "SwimData", 280, 40, ["+ clone(): Object", "+ sortByName()", "+ sortByTime()"], { attrs: ["swimmers"] }),
      box("client", "Client", 280, 230, ["sx = sdata.clone()"]),
    ],
    edges: [{ from: "client", to: "sd", kind: "dependency", label: "clone" }],
  },
  {
    id: "paypal",
    title: "A checkout that only knows pay()",
    story:
      "ShoppingCart calls PaymentProcessor.pay. CreditCardPayment already implements it. PayPalService is a third-party class with makePayment, and you cannot change it.",
    options: ["Adapter", "Bridge", "Facade", "Strategy"],
    answer: "Adapter",
    why: "PayPalAdapter is the object adapter: target PaymentProcessor, adaptee PayPalService. This is the lab-test adapter story. Bridge would be two hierarchies you own and expect to vary.",
    boxes: [
      box("t", "«interface»\nPaymentProcessor", 280, 20, ["+ pay(amount)"], { w: 190 }),
      box("cc", "CreditCardPayment", 40, 190, ["+ pay(amount)"]),
      box("ad", "PayPalAdapter", 280, 190, ["+ pay(amount)"], { attrs: ["− paypal"] }),
      box("pp", "PayPalService", 520, 190, ["+ makePayment(amount)"]),
      box("cart", "ShoppingCart", 280, 360, ["+ checkout()"]),
    ],
    edges: [
      { from: "cc", to: "t", kind: "realization" },
      { from: "ad", to: "t", kind: "realization" },
      { from: "ad", to: "pp", kind: "association", label: "adaptee" },
      { from: "cart", to: "t", kind: "dependency", label: "client" },
    ],
  },
  {
    id: "visitor",
    title: "A computer, four parts, one new operation",
    story:
      "Sample Q6. Keyboard, Mouse, Monitor, and Computer already exist. You must add a display operation without editing those classes every time a new operation appears. Computer holds the other parts.",
    options: ["Visitor", "Composite", "Iterator", "Decorator"],
    answer: "Visitor",
    why: "The question’s names are ComputerComponent and ComputerComponentVisitor. The solution sheet draws ComputerPart, ComputerPartVisitor, ComputerPartDisplayVisitor, and VisitorPatternDemo. accept on every element, visit for each concrete element, and the demo depending on both sides.",
    boxes: [
      box("part", "«interface»\nComputerPart", 250, 8, ["+ accept(v)"], { w: 180 }),
      box("comp", "Computer", 20, 170, ["+ accept(v)"], { attrs: ["parts: ComputerPart[*]"], w: 160 }),
      box("key", "Keyboard", 190, 170, ["+ accept(v)"], { w: 130 }),
      box("mouse", "Mouse", 330, 170, ["+ accept(v)"], { w: 120 }),
      box("mon", "Monitor", 460, 170, ["+ accept(v)"], { w: 130 }),
      box("vis", "«interface»\nComputerPartVisitor", 200, 330, ["+ visit(Computer)", "+ visit(Keyboard)", "+ visit(Mouse)", "+ visit(Monitor)"], { w: 200 }),
      box("disp", "ComputerPartDisplayVisitor", 430, 330, ["+ visit(Computer)", "+ visit(Keyboard)", "+ visit(Mouse)", "+ visit(Monitor)"], { w: 230 }),
      box("demo", "VisitorPatternDemo", 20, 360, ["+ main()"], { w: 160 }),
    ],
    edges: [
      { from: "comp", to: "part", kind: "realization" },
      { from: "key", to: "part", kind: "realization" },
      { from: "mouse", to: "part", kind: "realization" },
      { from: "mon", to: "part", kind: "realization" },
      { from: "comp", to: "part", kind: "composition", label: "parts" },
      { from: "disp", to: "vis", kind: "realization" },
      { from: "demo", to: "disp", kind: "dependency" },
      { from: "demo", to: "comp", kind: "dependency" },
    ],
  },
  {
    id: "clock",
    title: "Two clocks, one timer",
    story:
      "A ClockTimer ticks. A digital clock and an analog clock must redraw, and neither clock should know the other exists. A new display must not edit the timer.",
    options: ["Observer", "Strategy", "Mediator", "Visitor"],
    answer: "Observer",
    why: "Subject attach/notify, Observer update. Mediator is not taught in the behavioural deck. The SDK sketch of the same idea is ConnectionListener.",
    boxes: [
      box("sub", "Subject", 300, 16, ["+ attach(o)", "+ notify()"], { w: 150 }),
      box("timer", "ClockTimer", 300, 160, ["+ tick()"], { w: 150 }),
      box("obs", "«interface»\nObserver", 80, 160, ["+ update(subject)"], { w: 160 }),
      box("dig", "DigitalClock", 40, 320, ["+ update(subject)"]),
      box("ana", "AnalogClock", 220, 320, ["+ update(subject)"]),
    ],
    edges: [
      { from: "timer", to: "sub", kind: "generalization" },
      { from: "dig", to: "obs", kind: "realization" },
      { from: "ana", to: "obs", kind: "realization" },
      { from: "sub", to: "obs", kind: "association", label: "1..*" },
    ],
  },
];
