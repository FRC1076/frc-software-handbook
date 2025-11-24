---
sidebar_position: 10
---

# Module 10: Lambda Expressions

## What You'll Learn

Lambda expressions are a powerful feature in Java that lets you write concise, functional-style code. In this module, you'll learn:

- What lambda expressions are and why they're useful
- Lambda syntax variations (`() ->`, `x ->`, `(x, y) ->`)
- Functional interfaces (Supplier, Consumer, BooleanSupplier, DoubleSupplier)
- Method references (the `::` operator)
- How lambdas are used extensively in command-based robot code
- Closures and captured variables

## Prerequisites

- Methods and method signatures
- Interfaces (strongly recommended: complete Module 07)
- Basic understanding of passing methods as arguments

## Why This Matters for Robot Code

**Lambda expressions are everywhere in modern FRC command-based code:**

- **Command factories**: `return run(() -> io.setVoltage(12.0))`
- **Suppliers**: `() -> controller.getLeftY()` for controller axes
- **Triggers**: Button bindings use BooleanSupplier lambdas
- **Inline commands**: Creating commands without separate classes

**Files that use lambdas** (from 2025-Bebop):
- `RobotContainer.java` - Controller bindings, command creation
- `IndexSubsystem.java`, `IntakeSubsystem.java` - Command factories
- `SignalUtils.java` - Wrapper lambdas for sensor values
- Throughout all subsystem files

## Estimated Time

- **Read-through**: 45 minutes
- **With exercises**: 60 minutes

---

## The Problem: Passing Behavior

Before lambdas, if you wanted to pass behavior (code) to a method, you had to create a whole class:

```java
// Old way - create an interface
public interface VoltageCommand {
    void execute();
}

// Create a class implementing it
public class RunIntakeCommand implements VoltageCommand {
    private IntakeIO io;

    public RunIntakeCommand(IntakeIO io) {
        this.io = io;
    }

    @Override
    public void execute() {
        io.setVoltage(12.0);
    }
}

// Use it
VoltageCommand command = new RunIntakeCommand(intakeIO);
command.execute();
```

**That's a lot of code just to run one line: `io.setVoltage(12.0)`!**

## The Solution: Lambda Expressions

Lambdas let you write that same behavior in one line:

```java
// New way - lambda expression
VoltageCommand command = () -> io.setVoltage(12.0);
command.execute();
```

Much cleaner! The `() ->` syntax creates a small anonymous function right where you need it.

---

## Lambda Syntax Basics

### No Parameters

```java
// Lambda with no parameters
() -> System.out.println("Hello!")

// What this means:
// - () = takes no parameters
// - -> = arrow (separates parameters from body)
// - System.out.println("Hello!") = the code to run
```

### One Parameter

```java
// Lambda with one parameter
x -> x * 2

// What this means:
// - x = parameter (parentheses optional for single parameter)
// - -> = arrow
// - x * 2 = the code to run (returns x * 2)
```

### Multiple Parameters

```java
// Lambda with multiple parameters
(x, y) -> x + y

// What this means:
// - (x, y) = two parameters (parentheses required)
// - -> = arrow
// - x + y = the code to run (returns sum)
```

### Multiple Statements

```java
// Lambda with multiple statements (needs braces and explicit return)
(x, y) -> {
    int sum = x + y;
    System.out.println("Sum: " + sum);
    return sum;
}
```

---

## Functional Interfaces

A **functional interface** is an interface with exactly one abstract method. Lambdas implement these interfaces.

### Common Built-in Functional Interfaces

| Interface | Method | Lambda Example | Use Case |
|-----------|--------|----------------|----------|
| `Runnable` | `void run()` | `() -> doSomething()` | Execute code with no input/output |
| `Supplier<T>` | `T get()` | `() -> getValue()` | Get/supply a value |
| `Consumer<T>` | `void accept(T)` | `x -> process(x)` | Consume/process a value |
| `BooleanSupplier` | `boolean getAsBoolean()` | `() -> isReady()` | Supply a boolean value |
| `DoubleSupplier` | `double getAsDouble()` | `() -> getSpeed()` | Supply a double value |

### Real Robot Code Examples

#### Runnable - Execute Code

```java title="IndexSubsystem.java" showLineNumbers
public Command runVolts(double volts) {
    return this.run(() -> io.setVoltage(volts));
    //              ──────┬────────────────────
    //                    └─ Lambda implementing Runnable
}
```

The lambda `() -> io.setVoltage(volts)` means:
- Takes no parameters `()`
- Executes `io.setVoltage(volts)` when called
- Returns void (Runnable)

#### Supplier - Get a Value

```java title="SignalUtils.java (simplified)" showLineNumbers
public static DoubleSupplier getDoubleSupplier(DoubleSupplier input) {
    return () -> input.getAsDouble();
    //     ────┬──────────────────────
    //         └─ Lambda returning a double
}
```

#### BooleanSupplier - Get Boolean

```java title="RobotContainer.java (simplified)" showLineNumbers
// Controller button as BooleanSupplier
BooleanSupplier aButton = () -> controller.a().getAsBoolean();

// Use in trigger
new Trigger(aButton).onTrue(shootCommand());
```

The lambda `() -> controller.a().getAsBoolean()` gets called repeatedly to check if button A is pressed.

#### DoubleSupplier - Controller Axes

```java title="RobotContainer.java" showLineNumbers
// Drive command with controller axes
driveSubsystem.setDefaultCommand(
    new DriveClosedLoopTeleop(
        driveSubsystem,
        () -> -controller.getLeftY(),   // Forward/back axis
        () -> -controller.getLeftX(),   // Left/right axis
        () -> -controller.getRightX()   // Rotation axis
    )
);
```

Each lambda gets the current joystick value when the command runs.

---

## Lambdas in Robot Code

### Pattern 1: Inline Commands

Instead of creating a separate command class:

```java
// Old way - separate command class file
public class RunIntakeCommand extends Command {
    private final IntakeSubsystem intake;

    public RunIntakeCommand(IntakeSubsystem intake) {
        this.intake = intake;
    }

    @Override
    public void execute() {
        intake.setVoltage(12.0);
    }
}

// Use it
Command command = new RunIntakeCommand(intake);
```

Just use a lambda:

```java
// New way - inline lambda
Command command = intake.run(() -> intake.setVoltage(12.0));
```

### Pattern 2: Command Factories

```java title="IntakeSubsystem.java" showLineNumbers
public Command runVolts(double volts) {
    return run(() -> io.setVoltage(volts));
}

public Command stop() {
    return runOnce(() -> io.setVoltage(0.0));
}
```

Usage:
```java
// In RobotContainer
controller.a().onTrue(intake.runVolts(12.0));
controller.b().onTrue(intake.stop());
```

### Pattern 3: Triggers with Button Suppliers

```java title="RobotContainer.java" showLineNumbers
// Create triggers from controller buttons
new Trigger(() -> controller.a().getAsBoolean())
    .onTrue(shootCommand());

new Trigger(() -> controller.b().getAsBoolean())
    .whileTrue(intakeCommand());

// Modern way (controller methods return Trigger)
controller.a().onTrue(shootCommand());
controller.b().whileTrue(intakeCommand());
```

### Pattern 4: Passing Controller Axes

```java
// Each axis is a DoubleSupplier lambda
new DriveCommand(
    drive,
    () -> controller.getLeftY(),   // Get Y whenever command runs
    () -> controller.getLeftX(),   // Get X whenever command runs
    () -> controller.getRightX()   // Get rotation whenever command runs
);
```

Why lambdas? The command calls these suppliers in every loop (50x per second) to get fresh joystick values!

---

## Method References

**Method references** are a shorthand for simple lambdas that just call a method.

### Syntax: `::`

| Lambda | Method Reference | Meaning |
|--------|------------------|---------|
| `x -> someMethod(x)` | `this::someMethod` | Call instance method |
| `() -> SomeClass.method()` | `SomeClass::method` | Call static method |
| `x -> new Thing(x)` | `Thing::new` | Create new object |

### Real Examples

```java
// Lambda that calls a method
() -> io.stop()

// Method reference (shorter!)
io::stop
```

```java
// Lambda with parameter
x -> Math.abs(x)

// Method reference
Math::abs
```

```java
// Lambda creating object
x -> new BeamBreak(x)

// Method reference (constructor reference)
BeamBreak::new
```

### From Robot Code

```java title="Main.java" showLineNumbers
public static void main(String[] args) {
    RobotBase.startRobot(Robot::new);
    //                   ──────┬─────
    //                         └─ Method reference to Robot constructor
}
```

This is equivalent to:
```java
RobotBase.startRobot(() -> new Robot());
```

---

## Closures: Capturing Variables

Lambdas can "capture" (access) variables from their surrounding scope:

```java
public Command runVolts(double volts) {
    // Lambda captures 'volts' variable
    return run(() -> io.setVoltage(volts));
    //         ──────────────┬──────────────
    //                       └─ 'volts' is captured from parameter
}
```

### Rules for Captured Variables

Variables must be **effectively final** (not modified after creation):

```java
// Works - volts is not modified
public Command runVolts(double volts) {
    return run(() -> io.setVoltage(volts));  // OK!
}

// Doesn't work - volts is modified
public Command runVolts(double volts) {
    volts = volts * 2;  // Modifies volts
    return run(() -> io.setVoltage(volts));  // ERROR! volts not effectively final
}
```

### Real Example: Capturing Instance Variables

```java title="IndexSubsystem.java"
public class IndexSubsystem extends SubsystemBase {
    private final IndexIO io;  // Instance variable

    public Command runVolts(double volts) {
        // Lambda captures both 'this.io' and 'volts'
        return run(() -> io.setVoltage(volts));
    }
}
```

The lambda "remembers" both the `io` instance variable and the `volts` parameter!

---

## Creating Your Own Functional Interfaces

You can create custom functional interfaces:

```java
@FunctionalInterface
public interface VoltageCommand {
    void setVoltage(double voltage);
}

// Use with lambda
VoltageCommand command = v -> io.setVoltage(v);
command.setVoltage(12.0);
```

:::info @FunctionalInterface Annotation
This annotation marks an interface as functional (one abstract method). The compiler will error if you add a second method. It's optional but recommended for clarity.
:::

### Real Example from Robot Code

```java title="TriConsumer.java" showLineNumbers
@FunctionalInterface
public interface TriConsumer<A, B, C> {
    void accept(A a, B b, C c);
}

// Use with lambda
TriConsumer<Double, Double, Double> setXYZ =
    (x, y, z) -> System.out.println(x + ", " + y + ", " + z);

setXYZ.accept(1.0, 2.0, 3.0);  // Prints: 1.0, 2.0, 3.0
```

---

## Advanced: Lambdas with Commands

### RunEnd Pattern

```java
public Command intake() {
    return startEnd(
        () -> io.setVoltage(12.0),   // Start: run intake
        () -> io.setVoltage(0.0)     // End: stop intake
    );
}
```

### RunOnce Pattern

```java
public Command resetPosition() {
    return runOnce(() -> io.setPosition(0.0));
}
```

### Run Pattern (Continuous)

```java
public Command followJoystick(DoubleSupplier speed) {
    return run(() -> io.setVoltage(speed.getAsDouble()));
}
```

### WaitUntil with Supplier

```java
public Command waitForGamePiece() {
    return Commands.waitUntil(() -> hasGamePiece());
}
```

---

## Common Lambda Patterns in FRC

### Pattern 1: Toggle Boolean

```java
private boolean extended = false;

public Command toggle() {
    return runOnce(() -> extended = !extended)
        .andThen(runOnce(() -> io.setExtended(extended)));
}
```

### Pattern 2: Conditional Command

```java
public Command smartIntake() {
    return Commands.either(
        stopCommand(),              // If has piece
        intakeCommand(),            // If no piece
        () -> hasGamePiece()        // Condition (BooleanSupplier)
    );
}
```

### Pattern 3: Multiple Suppliers

```java
public Command driveWithJoysticks(
    DoubleSupplier forward,
    DoubleSupplier strafe,
    DoubleSupplier rotation
) {
    return run(() -> {
        drive.setVelocity(
            forward.getAsDouble(),
            strafe.getAsDouble(),
            rotation.getAsDouble()
        );
    });
}
```

### Pattern 4: Deadline with Timeout

```java
public Command intakeWithTimeout(double seconds) {
    return intake()
        .until(() -> hasGamePiece())  // Stop if we get piece
        .withTimeout(seconds);         // Or timeout
}
```

---

## Practice Exercises

<details>
<summary>Exercise 1: Simple Lambda (Easy)</summary>

Write a lambda that takes no parameters and prints "Hello World".

**Solution**:
```java
Runnable hello = () -> System.out.println("Hello World");
hello.run();  // Prints: Hello World
```

</details>

<details>
<summary>Exercise 2: Math Lambda (Medium)</summary>

Write a lambda that takes two doubles and returns their sum. Use the `DoubleFunction` interface.

**Solution**:
```java
// Using built-in functional interface
DoubleBinaryOperator add = (x, y) -> x + y;
double result = add.applyAsDouble(5.0, 3.0);  // 8.0
```

</details>

<details>
<summary>Exercise 3: Command Factory (Challenging)</summary>

Create a command factory method that takes a voltage as a parameter and returns a command that sets that voltage using a lambda.

**Solution**:
```java
public class MotorSubsystem extends SubsystemBase {
    private final MotorIO io;

    public Command runVolts(double volts) {
        return run(() -> io.setVoltage(volts));
    }

    public Command stop() {
        return runOnce(() -> io.setVoltage(0.0));
    }
}
```

</details>

<details>
<summary>Exercise 4: Method Reference (Advanced)</summary>

Convert this lambda to a method reference:
```java
DoubleSupplier speed = () -> motor.getVelocity();
```

**Solution**:
```java
DoubleSupplier speed = motor::getVelocity;
```

</details>

---

## Debugging Lambdas

### Print to Understand

```java
// Add prints to see when lambda runs
public Command runVolts(double volts) {
    return run(() -> {
        System.out.println("Setting voltage: " + volts);
        io.setVoltage(volts);
    });
}
```

### Common Mistakes

**Mistake 1: Forgetting Arrow**
```java
// Wrong - missing arrow
Runnable bad = () System.out.println("Hi");

// Right
Runnable good = () -> System.out.println("Hi");
```

**Mistake 2: Wrong Number of Parameters**
```java
// Wrong - lambda expects two parameters
DoubleSupplier bad = (x, y) -> x + y;  // ERROR!

// Right - DoubleSupplier has no parameters
DoubleSupplier good = () -> getValue();
```

**Mistake 3: Modifying Captured Variable**
```java
// Wrong - can't modify captured variable
double speed = 10.0;
Runnable bad = () -> speed = 20.0;  // ERROR!

// Right - use instance variable instead
private double speed = 10.0;
Runnable good = () -> speed = 20.0;  // OK!
```

---

## Key Takeaways

You now understand lambda expressions:

- ✅ **Lambdas** are concise ways to implement functional interfaces
- ✅ **Syntax**: `(parameters) -> expression` or `(parameters) -> { statements }`
- ✅ **Functional interfaces** have one abstract method (Runnable, Supplier, etc.)
- ✅ **Method references** (`::`) are shorthand for simple lambdas
- ✅ **Closures** capture variables from surrounding scope
- ✅ **Robot code** uses lambdas extensively for commands and triggers

## What's Next?

Now that you understand lambdas, you can:

1. **Read command code** - Understand command factories in subsystems
2. **Write inline commands** - Create commands without separate classes
3. **Use controller inputs** - Pass joystick axes as suppliers
4. **Explore streams** (Module 12 - coming soon) - Functional data processing
5. **Review robot code** - Look at `RobotContainer.java` and subsystem files with new understanding

---

:::tip Lambdas Everywhere!
Once you understand lambdas, you'll see them everywhere in modern Java code - not just FRC! They're one of the most important features added to Java in recent years.
:::
