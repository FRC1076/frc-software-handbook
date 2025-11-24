---
sidebar_position: 6
---

# 5. Inheritance & Interfaces

Now we're getting to the powerful features that make robot code flexible and organized! **Inheritance** and **interfaces** are everywhere in FRC code. Let's see why!

## Inheritance: The `extends` Keyword

**Inheritance** lets one class inherit (get) all the features of another class. It's like saying "this class is a specialized version of that class."

### Basic Syntax

```java
public class ChildClass extends ParentClass {
    // ChildClass inherits all methods and fields from ParentClass
}
```

### Real Robot Example

```java title="Robot.java (line 35)" showLineNumbers {35}
public class Robot extends LoggedRobot {
    // ...
}
```

This means:
- `Robot` is our class
- `LoggedRobot` is the parent class (from WPILib)
- Our `Robot` class inherits all the methods and fields from `LoggedRobot`

:::info Why Inheritance?
Instead of writing all the robot lifecycle methods from scratch, we inherit them from `LoggedRobot`. Then we can override specific methods to customize the behavior!
:::

### Another Example

```java title="ExampleSubsystem.java" showLineNumbers {5}
public class ExampleSubsystem extends SubsystemBase {
    // Inherits all SubsystemBase functionality
}
```

Every subsystem in robot code extends `SubsystemBase`:
- `ArmSubsystem extends SubsystemBase`
- `IndexSubsystem extends SubsystemBase`
- `IntakeSubsystem extends SubsystemBase`

They all inherit common subsystem behavior!

### Inheritance Terminology

```java
public class Robot extends LoggedRobot {
    // ...
}
```

- `LoggedRobot` = **parent class** / **superclass** / **base class**
- `Robot` = **child class** / **subclass** / **derived class**
- Robot **is-a** LoggedRobot (inheritance represents an "is-a" relationship)

## Method Overriding

When you inherit from a class, you can **override** (replace) its methods with your own implementation.

### The `@Override` Annotation

```java title="Robot.java (simplified)" showLineNumbers
public class Robot extends LoggedRobot {

    @Override  // ← Annotation that marks an overridden method
    public void robotInit() {
        // Our custom initialization code
    }

    @Override
    public void autonomousInit() {
        // Our custom autonomous initialization
    }
}
```

Breaking this down:
- `@Override` tells Java "this method replaces the parent's method"
- `robotInit()` is defined in `LoggedRobot`, but we provide our own version
- When `robotInit()` is called, our version runs instead of the parent's

:::tip Why Use @Override?
The `@Override` annotation is optional but recommended. It helps catch typos - if you misspell the method name, Java will give you an error instead of silently creating a new method!
:::

### Overriding in IO Implementations

```java title="ArmIODisabled.java (simplified)" showLineNumbers {4}
public class ArmIODisabled implements ArmIO {
    double setpoint = 0;

    @Override
    public void setPosition(double position) {
        setpoint = position;  // Our implementation
    }
}
```

We'll see more about this when we discuss interfaces next!

## Interfaces: The `implements` Keyword

An **interface** is a contract - it defines what methods a class must provide, without specifying how they work.

Think of it like a job description: "If you want to be an ArmIO, you must have these methods."

### Interface Syntax

```java title="ArmIO.java (simplified)" showLineNumbers
public interface ArmIO {
    // Just the method signatures - no implementation!
    void setPosition(double position);

    void setVoltage(double voltage);

    void updateInputs();
}
```

Interfaces specify:
- ✅ Method names
- ✅ Parameters
- ✅ Return types
- ❌ NO implementation (no code inside the methods)

### Implementing an Interface

To use an interface, a class must **implement** it:

```java title="ArmIOHardware.java (simplified)" showLineNumbers {1}
public class ArmIOHardware implements ArmIO {

    @Override
    public void setPosition(double position) {
        // Actual implementation for real hardware
        motor.setPosition(position);
    }

    @Override
    public void setVoltage(double voltage) {
        // Actual implementation for real hardware
        motor.setVoltage(voltage);
    }

    @Override
    public void updateInputs() {
        // Actual implementation for real hardware
        inputs.position = motor.getPosition();
    }
}
```

When you implement an interface:
- You MUST provide implementations for all methods
- Use `@Override` to mark each implemented method
- Now your class fulfills the contract!

## Why Robot Code Uses This Pattern

Here's where it gets really cool. Robot code uses interfaces to allow **multiple implementations** of the same thing:

### The IO Pattern

```java
// The interface (contract)
public interface ArmIO {
    void setPosition(double position);
}

// Real hardware implementation
public class ArmIOHardware implements ArmIO {
    @Override
    public void setPosition(double position) {
        // Actually controls the motor
        motor.setPosition(position);
    }
}

// Disabled implementation (for testing without robot)
public class ArmIODisabled implements ArmIO {
    @Override
    public void setPosition(double position) {
        // Does nothing - just stores the value
        setpoint = position;
    }
}

// Simulation implementation (for simulation)
public class ArmIOSim implements ArmIO {
    @Override
    public void setPosition(double position) {
        // Simulates arm movement
        simulatedPosition = position;
    }
}
```

### Why This Is Awesome

Now the subsystem can work with ANY implementation:

```java title="ArmSubsystem.java (simplified)" showLineNumbers
public class ArmSubsystem {
    private final ArmIO io;  // Just knows it's an ArmIO

    public ArmSubsystem(ArmIO io) {
        this.io = io;  // Could be Hardware, Disabled, or Sim!
    }

    public void setTargetPosition(double position) {
        io.setPosition(position);  // Works with any implementation!
    }
}
```

When creating the subsystem, we choose which implementation:

```java
// On the real robot:
ArmSubsystem arm = new ArmSubsystem(new ArmIOHardware());

// For testing without a robot:
ArmSubsystem arm = new ArmSubsystem(new ArmIODisabled());

// In simulation:
ArmSubsystem arm = new ArmSubsystem(new ArmIOSim());
```

**Same subsystem code works with all three!** This is called **polymorphism** - one interface, many implementations.

:::info Why The IO Pattern Matters
This pattern lets you:
- 🧪 Test code without a robot
- 🖥️ Run simulations
- 🔧 Swap hardware implementations easily
- 👥 Have different programmers work on subsystem logic vs hardware details
:::

## Inheritance vs Interfaces

| Inheritance (`extends`) | Interfaces (`implements`) |
|-------------------------|---------------------------|
| "Is-a" relationship | "Can-do" relationship |
| One parent only | Can implement multiple interfaces |
| Inherits implementation | Must provide implementation |
| Example: Robot extends LoggedRobot | Example: ArmIOHardware implements ArmIO |

## Real Code Walkthrough

Let's trace through how this works in the robot:

```java title="Step-by-step trace"
// 1. Define the interface (contract)
public interface IndexIO {
    void setVoltage(double voltage);
}

// 2. Create a hardware implementation
public class IndexIOHardware implements IndexIO {
    @Override
    public void setVoltage(double voltage) {
        motor.setVoltage(voltage);  // Actual hardware control
    }
}

// 3. Subsystem uses the interface type
public class IndexSubsystem {
    private final IndexIO io;

    public IndexSubsystem(IndexIO io) {
        this.io = io;  // Store whichever implementation we receive
    }

    public Command runVolts(double volts) {
        return run(() -> io.setVoltage(volts));  // Call the interface method
    }
}

// 4. Create the subsystem with a specific implementation
IndexSubsystem index = new IndexSubsystem(new IndexIOHardware());

// 5. Use the subsystem - it works regardless of which IO implementation!
index.runVolts(12.0);
```

## Practice: Reading Real Code

Open [ArmIO.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIO.java) and [ArmIODisabled.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java) side-by-side.

Try to answer:

1. Is `ArmIO` an interface or a class?
2. What methods does `ArmIO` define?
3. Does `ArmIODisabled` implement or extend `ArmIO`?
4. Does `ArmIODisabled` provide implementations for all methods?

<details>
<summary>Answers</summary>

1. Interface (declared with `interface` keyword)
2. Several methods including `setPosition()`, `setVoltage()`, and `updateInputs()`
3. Implements (uses `implements` keyword)
4. Yes - every method from ArmIO is implemented with `@Override`

</details>

## Key Takeaways

You now understand the core patterns of robot code:

- ✅ **Inheritance** (`extends`) - one class inherits from another
- ✅ **Interfaces** (`implements`) - a contract defining required methods
- ✅ **`@Override`** - marks methods that replace parent/interface methods
- ✅ **IO Pattern** - interfaces allow multiple implementations (hardware, disabled, sim)
- ✅ **Polymorphism** - subsystems work with any IO implementation
- ✅ This pattern enables testing without a robot!

:::tip You Understand Robot Architecture!
The IO pattern is used in EVERY subsystem in the 2025-Bebop code:
- ArmIO / ArmIOHardware / ArmIODisabled
- IndexIO / IndexIOHardware / IndexIODisabled
- IntakeIO / IntakeIOHardware / IntakeIODisabled
- ShooterIO / ShooterIOHardware / ShooterIODisabled
- DriveIO / ModuleIO / GyroIO
You now understand why!
:::

## What's Next?

You've learned all the core Java concepts! Now let's put it all together by **[Reading Robot Code](./reading-robot-code.md)** - guided walkthroughs of real files from simple to complex!
