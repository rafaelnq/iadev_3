All source code must be written in English.

Use naming conventions consistently:
- camelCase for methods, functions, and variables.
- PascalCase for classes and interfaces.
- kebab-case for files and directories.
Example (TypeScript):
```
class UserService {}
function createSession() {}
const sessionToken = "...";
// file: user-service.ts
```

Avoid abbreviations; also avoid overly long names (> 30 characters).
```
// Good
const totalAmount;
// Avoid
const ttlAmt; // abbreviation
const totalAmountIncludingAllAppliedDiscountsAndFees; // too long
```

Declare constants for magic numbers to improve readability.
```
const MAX_RETRIES = 3;
for (let i = 0; i < MAX_RETRIES; i++) { /* ... */ }
```

Methods and functions must perform a clear, well-defined action. Names should start with a verb, not a noun.
```
// Good
function calculateTotal() {}
// Avoid
function total() {}
```

Prefer passing no more than 3 parameters; use an object when needed.
```
// Good
function createOrder({ customerId, items, currency }: CreateOrderInput) {}
// Avoid
function createOrder(customerId, items, currency, couponCode) {}
```

Avoid side effects. In general, a function should either mutate state or query state; never allow queries to have side effects.
```
// Query without side effects
function getUser(id: string): User { /* no writes */ }
// Mutation
function updateUserEmail(id: string, email: string): void { /* writes */ }
```

Do not nest more than two levels of if/else; prefer early returns.
```
function authorize(user: User) {
	if (!user) return false;
	if (!user.active) return false;
	return user.role === "admin";
}
```

Do not use flag parameters to switch behavior. Extract specialized functions instead.
```
// Avoid
function sendNotification(message: string, isEmail: boolean) {}
// Prefer
function sendEmail(message: string) {}
function sendSms(message: string) {}
```

Avoid long methods (> 50 lines).
```
// Split into smaller helpers when growing large
```

Avoid long classes (> 300 lines).
```
// Extract responsibilities into smaller classes/modules
```

Invert dependencies for external resources in use cases and interface adapters (Dependency Inversion Principle).
```
interface EmailSender { send(to: string, body: string): Promise<void>; }
class SmtpEmailSender implements EmailSender { /* ... */ }
class NotifyUserUseCase {
	constructor(private readonly email: EmailSender) {}
}
```

Avoid blank lines inside methods and functions.
```
function sum(a: number, b: number) {
	return a + b;
}
```

Avoid comments whenever possible; prefer clear names and small functions.
```
// Prefer self-explanatory code over comments
```

Never declare more than one variable on the same line.
```
// Good
let x = 1;
let y = 2;
// Avoid
let a = 1, b = 2;
```

Declare variables as close as possible to where they are used.
```
for (const item of items) {
	const price = item.price;
	// use price immediately
}
```

Prefer composition over inheritance whenever possible.
```
// Prefer composing behaviors
class Logger { log(msg: string) {} }
class AuditService {
	constructor(private readonly logger: Logger) {}
}
```