If you strip away frameworks, **TypeScript OOP basics** are really about modeling behavior and constraints cleanly using classes + types. Here’s a tight, interview-ready walkthrough with practical patterns.

---

# 1. Classes & Constructors

```ts
class User {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hi, I'm ${this.name}`;
  }
}

const user = new User("Mo", 30);
user.greet();
```

👉 Shortcut (very common in real code):

```ts
class User {
  constructor(
    public name: string,
    public age: number
  ) {}
}
```

---

# 2. Access Modifiers (VERY important in interviews)

```ts
class BankAccount {
  public owner: string;
  private balance: number;
  protected accountType: string;

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
    this.accountType = "checking";
  }

  deposit(amount: number) {
    this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}
```

### Summary:

* `public` → accessible everywhere
* `private` → only inside class
* `protected` → class + subclasses

---

# 3. Encapsulation

Hide internal state, expose controlled methods.

```ts
class Counter {
  private count = 0;

  increment() {
    this.count++;
  }

  get value() {
    return this.count;
  }
}
```

👉 You prevent invalid mutations like:

```ts
counter.count = -100 // ❌ not allowed
```

---

# 4. Inheritance

```ts
class Animal {
  constructor(public name: string) {}

  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks`);
  }
}

const dog = new Dog("Rex");
dog.speak(); // Rex barks
```

---

# 5. Method Overriding + `super`

```ts
class Employee {
  constructor(public name: string) {}

  getRole() {
    return "Employee";
  }
}

class Manager extends Employee {
  getRole() {
    return `Manager (${super.getRole()})`;
  }
}
```

---

# 6. Abstract Classes

Use when you want a base class but **force subclasses to implement behavior**.

```ts
abstract class Payment {
  constructor(protected amount: number) {}

  abstract pay(): void;
}

class CreditCardPayment extends Payment {
  pay() {
    console.log(`Paid $${this.amount} via card`);
  }
}
```

👉 You **cannot** do:

```ts
new Payment(100) // ❌
```

---

# 7. Interfaces (core to TS OOP)

Think: **contracts**, not implementations.

```ts
interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string) {
    console.log(message);
  }
}
```

👉 Multiple interfaces:

```ts
interface Serializable {
  serialize(): string;
}

class User implements Logger, Serializable {
  log(msg: string) {
    console.log(msg);
  }

  serialize() {
    return JSON.stringify(this);
  }
}
```

---

# 8. Composition (VERY important > inheritance in real systems)

Instead of extending, **inject dependencies**.

```ts
class Engine {
  start() {
    console.log("Engine started");
  }
}

class Car {
  constructor(private engine: Engine) {}

  drive() {
    this.engine.start();
    console.log("Driving...");
  }
}
```

👉 This is how you build:

* testable services
* clean architecture
* DI-friendly code (NestJS, etc.)

---

# 9. Static Properties & Methods

```ts
class MathUtils {
  static add(a: number, b: number) {
    return a + b;
  }
}

MathUtils.add(2, 3);
```

---

# 10. Getters & Setters

```ts
class Temperature {
  private _celsius = 0;

  get celsius() {
    return this._celsius;
  }

  set celsius(value: number) {
    if (value < -273) throw new Error("Too cold");
    this._celsius = value;
  }
}
```

---

# 11. Readonly

```ts
class Config {
  constructor(public readonly apiUrl: string) {}
}
```

👉 Cannot change after initialization.

---

# 12. Parameter Properties (TS-specific power feature)

```ts
class Order {
  constructor(
    public id: string,
    private amount: number
  ) {}
}
```

---

# How this maps to real backend/frontend systems (what interviewers want)

### Typical structure:

```txt
Controller → Service → Repository
```

### Example:

```ts
class UserService {
  constructor(private repo: UserRepository) {}

  async createUser(name: string) {
    return this.repo.save({ id: crypto.randomUUID(), name });
  }
}
```

👉 This uses:

* encapsulation
* interfaces
* composition
* dependency injection

---

# What actually matters in interviews

Focus on these 5:

1. **Encapsulation**
2. **Interfaces (contracts)**
3. **Composition over inheritance**
4. **Dependency injection**
5. **Abstraction (abstract classes)**

---

# Quick mental model

* **Class** → blueprint
* **Interface** → contract
* **Inheritance** → reuse (use sparingly)
* **Composition** → real-world architecture
* **Encapsulation** → safety + control

---

If you want, I can walk through a **full LLD example (banking system / parking lot / rate limiter)** using these concepts — that’s usually the next step for interviews.
