Here’s a solid **TypeScript OOP banking system LLD** example.

It uses:

* classes
* interfaces
* encapsulation
* repository pattern
* service layer
* domain validation
* transactions

```ts
type AccountType = "checking" | "savings";
type TransactionType = "deposit" | "withdrawal" | "transfer";

class Transaction {
  constructor(
    public readonly id: string,
    public readonly type: TransactionType,
    public readonly amount: number,
    public readonly fromAccountId?: string,
    public readonly toAccountId?: string,
    public readonly createdAt: Date = new Date()
  ) {}
}
```

## Account entity

```ts
class BankAccount {
  private balance: number;

  constructor(
    public readonly id: string,
    public readonly ownerId: string,
    public readonly type: AccountType,
    initialBalance: number = 0
  ) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative");
    }

    this.balance = initialBalance;
  }

  getBalance(): number {
    return this.balance;
  }

  deposit(amount: number): void {
    this.validateAmount(amount);
    this.balance += amount;
  }

  withdraw(amount: number): void {
    this.validateAmount(amount);

    if (amount > this.balance) {
      throw new Error("Insufficient funds");
    }

    this.balance -= amount;
  }

  private validateAmount(amount: number): void {
    if (amount <= 0) {
      throw new Error("Amount must be greater than 0");
    }
  }
}
```

## Repository interface

```ts
interface AccountRepository {
  findById(id: string): BankAccount | null;
  save(account: BankAccount): void;
}
```

## In-memory repository

```ts
class InMemoryAccountRepository implements AccountRepository {
  private accounts = new Map<string, BankAccount>();

  findById(id: string): BankAccount | null {
    return this.accounts.get(id) ?? null;
  }

  save(account: BankAccount): void {
    this.accounts.set(account.id, account);
  }
}
```

## Transaction repository

```ts
interface TransactionRepository {
  save(transaction: Transaction): void;
  findAll(): Transaction[];
}

class InMemoryTransactionRepository implements TransactionRepository {
  private transactions: Transaction[] = [];

  save(transaction: Transaction): void {
    this.transactions.push(transaction);
  }

  findAll(): Transaction[] {
    return [...this.transactions];
  }
}
```

## Banking service

```ts
class BankingService {
  constructor(
    private readonly accountRepo: AccountRepository,
    private readonly transactionRepo: TransactionRepository
  ) {}

  createAccount(
    ownerId: string,
    type: AccountType,
    initialBalance: number = 0
  ): BankAccount {
    const account = new BankAccount(
      crypto.randomUUID(),
      ownerId,
      type,
      initialBalance
    );

    this.accountRepo.save(account);

    return account;
  }

  deposit(accountId: string, amount: number): void {
    const account = this.getAccountOrThrow(accountId);

    account.deposit(amount);
    this.accountRepo.save(account);

    this.transactionRepo.save(
      new Transaction(
        crypto.randomUUID(),
        "deposit",
        amount,
        undefined,
        accountId
      )
    );
  }

  withdraw(accountId: string, amount: number): void {
    const account = this.getAccountOrThrow(accountId);

    account.withdraw(amount);
    this.accountRepo.save(account);

    this.transactionRepo.save(
      new Transaction(
        crypto.randomUUID(),
        "withdrawal",
        amount,
        accountId
      )
    );
  }

  transfer(fromAccountId: string, toAccountId: string, amount: number): void {
    const fromAccount = this.getAccountOrThrow(fromAccountId);
    const toAccount = this.getAccountOrThrow(toAccountId);

    fromAccount.withdraw(amount);
    toAccount.deposit(amount);

    this.accountRepo.save(fromAccount);
    this.accountRepo.save(toAccount);

    this.transactionRepo.save(
      new Transaction(
        crypto.randomUUID(),
        "transfer",
        amount,
        fromAccountId,
        toAccountId
      )
    );
  }

  getBalance(accountId: string): number {
    return this.getAccountOrThrow(accountId).getBalance();
  }

  getTransactions(): Transaction[] {
    return this.transactionRepo.findAll();
  }

  private getAccountOrThrow(accountId: string): BankAccount {
    const account = this.accountRepo.findById(accountId);

    if (!account) {
      throw new Error("Account not found");
    }

    return account;
  }
}
```

## Usage

```ts
const accountRepo = new InMemoryAccountRepository();
const transactionRepo = new InMemoryTransactionRepository();

const bankingService = new BankingService(accountRepo, transactionRepo);

const checking = bankingService.createAccount("user-1", "checking", 500);
const savings = bankingService.createAccount("user-1", "savings", 1000);

bankingService.deposit(checking.id, 200);
bankingService.withdraw(savings.id, 100);
bankingService.transfer(checking.id, savings.id, 300);

console.log(bankingService.getBalance(checking.id)); // 400
console.log(bankingService.getBalance(savings.id));  // 1200

console.log(bankingService.getTransactions());
```

## Interview talking points

The key design choices:

```txt
BankAccount owns balance rules.
BankingService coordinates use cases.
Repository hides storage.
Transaction records audit history.
Balance is private to prevent invalid mutation.
```

Main OOP concepts used:

```txt
Encapsulation   → private balance
Abstraction     → repository interfaces
Composition     → service receives repositories
Single Responsibility → account handles money rules, service handles workflows
```
