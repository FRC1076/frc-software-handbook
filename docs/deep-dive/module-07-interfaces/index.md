---
sidebar_position: 7
---

# Module 07: Interfaces

## What You'll Learn

Interfaces are one of the most important concepts in modern Java and FRC programming. In this module, you'll learn:

- What interfaces are and why they're powerful
- How to define and implement interfaces
- Multiple implementations of the same interface
- Default methods in interfaces
- Why the IO pattern (used throughout FRC code) works
- Best practices for interface design

## Prerequisites

Before starting this module, you should understand:
- Classes and objects (covered in Quick Start)
- Methods and method signatures
- Basic inheritance concepts

**Recommended**: Complete [Quick Start: Inheritance & Interfaces](../../quick-start/inheritance-and-interfaces.md) first.

## Why This Matters for Robot Code

**The IO pattern** - used in every subsystem in modern FRC code - is built entirely on interfaces. Understanding interfaces is **essential** for:

- ✅ Reading and understanding subsystem code
- ✅ Implementing new subsystems
- ✅ Testing code without hardware
- ✅ Running simulations
- ✅ Swapping hardware implementations easily

**Files that use interfaces** (from 2025-Bebop):
- All IO interfaces: `ArmIO`, `IndexIO`, `IntakeIO`, `ShooterIO`, `ModuleIO`, `GyroIO`
- All IO implementations: `*IOHardware`, `*IODisabled`, `*IOSim`
- Command interfaces from WPILib
- Functional interfaces for lambdas

## In This Module

This module is comprehensive and covers interfaces from beginner to advanced:

1. [What Are Interfaces?](#what-are-interfaces) - The basics
2. [Defining Interfaces](#defining-interfaces) - How to create an interface
3. [Implementing Interfaces](#implementing-interfaces) - How to fulfill the contract
4. [Multiple Implementations](#multiple-implementations) - The power of interfaces
5. [Default Methods](#default-methods) - Interfaces with behavior
6. [The IO Pattern](#the-io-pattern) - How FRC code uses interfaces
7. [Interface Design](#interface-design) - Best practices
8. [Examples from Robot Code](#examples-from-robot-code) - Real-world usage
9. [Practice Exercises](#practice-exercises) - Optional hands-on practice

---

## What Are Interfaces?

An **interface** is a contract that defines what methods a class must provide, without specifying how they work.

Think of it like a job description:
- A job posting says "You must be able to type, answer phones, and file documents"
- It doesn't say HOW you'll do these things
- Different people might do them differently, but they all must be able to do them

### Interface vs Class

| Class | Interface |
|-------|-----------|
| Blueprint for objects | Contract for behavior |
| Contains implementation | No implementation (usually) |
| Can have instance variables | Only constants |
| Use `extends` to inherit | Use `implements` to fulfill |
| Can only extend one class | Can implement multiple interfaces |

### Why Use Interfaces?

Interfaces provide several benefits:

1. **Abstraction** - Define WHAT without specifying HOW
2. **Flexibility** - Multiple implementations of the same contract
3. **Testability** - Easy to create test implementations
4. **Decoupling** - Code depends on the interface, not specific implementations

---

## Defining Interfaces

### Basic Syntax

```java
public interface InterfaceName {
    // Method signatures (no implementation)
    returnType methodName(parameters);

    // More methods...
}
```

### Real Example from Robot Code

```java title="IndexIO.java (simplified)" showLineNumbers
package frc.robot.subsystems.index;

public interface IndexIO {
    // Just signatures - no implementation!
    void setVoltage(double voltage);

    void stop();

    void updateInputs(IndexIOInputs inputs);
}
```

**Key points**:
- **Line 3**: `interface` keyword (not `class`)
- **Lines 5, 7, 9**: Method signatures only (no `{ }` bodies)
- All methods are implicitly `public abstract`
- No instance variables (though constants are allowed)

### Interfaces Can Have Inner Classes

A common pattern in AdvantageKit logging:

```java title="ArmIO.java (excerpt)" showLineNumbers
public interface ArmIO {
    // Inner class to hold data
    public static class ArmIOInputs {
        public double position = 0.0;
        public double velocity = 0.0;
        public double voltage = 0.0;
    }

    // Methods that use the inner class
    void updateInputs(ArmIOInputs inputs);
}
```

This keeps related data structures close to the interface that uses them.

---

## Implementing Interfaces

To use an interface, a class must **implement** it by providing code for all methods.

### Basic Syntax

```java
public class ClassName implements InterfaceName {
    @Override
    public returnType methodName(parameters) {
        // Your implementation here
    }

    // Must implement ALL methods from the interface
}
```

### Real Example

```java title="IndexIOHardware.java (simplified)" showLineNumbers
package frc.robot.subsystems.index;

import com.ctre.phoenix6.hardware.TalonFX;

public class IndexIOHardware implements IndexIO {
    private final TalonFX motor;

    public IndexIOHardware() {
        motor = new TalonFX(10);  // Motor on CAN ID 10
    }

    @Override
    public void setVoltage(double voltage) {
        motor.setVoltage(voltage);  // Actual implementation
    }

    @Override
    public void stop() {
        motor.stopMotor();  // Actual implementation
    }

    @Override
    public void updateInputs(IndexIOInputs inputs) {
        inputs.voltage = motor.getMotorVoltage().getValue();
    }
}
```

**Key points**:
- **Line 5**: `implements IndexIO` means this class fulfills the contract
- **Lines 12, 17, 22**: `@Override` marks each implemented method
- All three methods from `IndexIO` are implemented
- Each method has actual code (implementation)

:::warning Must Implement All Methods
If you forget to implement even one method from the interface, Java will give you a compilation error. The contract must be fulfilled completely!
:::

---

## Multiple Implementations

The power of interfaces is that multiple classes can implement the same interface in different ways.

### Example: Three Implementations of IndexIO

**Implementation 1: Real Hardware**
```java
public class IndexIOHardware implements IndexIO {
    @Override
    public void setVoltage(double voltage) {
        motor.setVoltage(voltage);  // Control actual motor
    }
}
```

**Implementation 2: Disabled (Testing)**
```java
public class IndexIODisabled implements IndexIO {
    @Override
    public void setVoltage(double voltage) {
        // Do nothing - safe for testing without hardware
    }
}
```

**Implementation 3: Simulation**
```java
public class IndexIOSim implements IndexIO {
    private double simulatedVoltage = 0.0;

    @Override
    public void setVoltage(double voltage) {
        simulatedVoltage = voltage;  // Simulate motor behavior
    }
}
```

### Using Different Implementations

```java
// Choose implementation when creating subsystem:

// On real robot:
IndexSubsystem index = new IndexSubsystem(new IndexIOHardware());

// For testing:
IndexSubsystem index = new IndexSubsystem(new IndexIODisabled());

// In simulation:
IndexSubsystem index = new IndexSubsystem(new IndexIOSim());

// The subsystem code works the same with ALL THREE!
```

:::info This Is Polymorphism
**Polymorphism** = "many forms". One interface type (`IndexIO`) can have many different implementations. The subsystem doesn't know or care which implementation it has - it just calls the interface methods!
:::

---

## Default Methods

Modern Java allows interfaces to have **default methods** - methods with a default implementation.

### Syntax

```java
public interface MyInterface {
    // Abstract method (must be implemented)
    void requiredMethod();

    // Default method (can be overridden but doesn't have to be)
    default void optionalMethod() {
        System.out.println("Default implementation");
    }
}
```

### Real Example from Robot Code

```java title="ModuleIO.java (excerpt)" showLineNumbers
public interface ModuleIO {
    // Required method
    void setDriveVoltage(double voltage);

    // Default methods - implementations can override or use default
    default void setDriveBrakeMode(boolean enabled) {}

    default void setTurnBrakeMode(boolean enabled) {}
}
```

Classes implementing `ModuleIO` can choose to:
- Override these methods if they need custom behavior
- Use the default (do nothing) if brake mode control isn't needed

:::tip Why Default Methods?
Default methods let you add new methods to an interface without breaking existing implementations. They're also useful for optional functionality that not all implementations need.
:::

---

## The IO Pattern

Now let's see how all this comes together in the **IO pattern** used throughout FRC code.

### The Pattern Structure

```
Interface (Contract)
    ├── Hardware Implementation (real robot)
    ├── Disabled Implementation (testing)
    └── Sim Implementation (simulation)
              ↑
              │
         Subsystem uses interface type
```

### Step-by-Step: Arm Example

**Step 1: Define the interface**
```java title="ArmIO.java"
public interface ArmIO {
    void setPosition(double position);
    void setVoltage(double voltage);
    void updateInputs(ArmIOInputs inputs);
}
```

**Step 2: Create hardware implementation**
```java title="ArmIOHardware.java"
public class ArmIOHardware implements ArmIO {
    private TalonFX motor = new TalonFX(15);

    @Override
    public void setPosition(double position) {
        motor.setControl(positionRequest.withPosition(position));
    }

    @Override
    public void setVoltage(double voltage) {
        motor.setVoltage(voltage);
    }

    @Override
    public void updateInputs(ArmIOInputs inputs) {
        inputs.position = motor.getPosition().getValue();
        inputs.velocity = motor.getVelocity().getValue();
    }
}
```

**Step 3: Create disabled implementation**
```java title="ArmIODisabled.java"
public class ArmIODisabled implements ArmIO {
    @Override
    public void setPosition(double position) {}  // Do nothing

    @Override
    public void setVoltage(double voltage) {}  // Do nothing

    @Override
    public void updateInputs(ArmIOInputs inputs) {}  // Do nothing
}
```

**Step 4: Subsystem uses interface**
```java title="ArmSubsystem.java"
public class ArmSubsystem extends SubsystemBase {
    private final ArmIO io;  // Interface type!

    public ArmSubsystem(ArmIO io) {
        this.io = io;  // Could be ANY implementation
    }

    public void setTargetAngle(double angle) {
        io.setPosition(angle);  // Works with any implementation!
    }

    @Override
    public void periodic() {
        io.updateInputs(inputs);  // Works with any implementation!
    }
}
```

**Step 5: Wire it up**
```java title="RobotContainer.java"
public class RobotContainer {
    // Choose implementation based on robot mode:
    private final ArmSubsystem arm = new ArmSubsystem(
        switch (Constants.currentMode) {
            case REAL -> new ArmIOHardware();
            case SIM -> new ArmIOSim();
            case REPLAY -> new ArmIODisabled();
        }
    );
}
```

### Why This Pattern Is Brilliant

1. **Subsystem code is simple** - It just calls interface methods
2. **Hardware details are isolated** - All motor control code is in `*IOHardware`
3. **Testing is easy** - Use `*IODisabled` to test subsystem logic without hardware
4. **Simulation works** - Use `*IOSim` for realistic simulation
5. **Multiple programmers** - One person can work on subsystem logic, another on hardware

:::success This Is Professional Software Engineering
The IO pattern demonstrates **dependency inversion** - a key principle of good software design. High-level code (subsystems) depends on abstractions (interfaces), not concrete implementations!
:::

---

## Interface Design

### Best Practices

**DO:**
- ✅ Keep interfaces focused (single responsibility)
- ✅ Use descriptive method names
- ✅ Group related methods in one interface
- ✅ Document what each method should do

**DON'T:**
- ❌ Put too many methods in one interface
- ❌ Put implementation logic in interfaces (except default methods)
- ❌ Make interfaces too specific to one implementation

### Good Interface Example

```java
public interface DriveIO {
    // Focused on drive-related operations
    void setVelocity(double leftVelocity, double rightVelocity);
    void updateInputs(DriveIOInputs inputs);
    void setBrakeMode(boolean enabled);
}
```

### Bad Interface Example

```java
public interface BadRobotIO {
    // Too many unrelated methods!
    void setArmVoltage(double voltage);
    void setDriveSpeed(double speed);
    void intakeGamePiece();
    void shootAtTarget();
    void deployClimber();
    // This should be split into multiple interfaces!
}
```

---

## Examples from Robot Code

Let's look at complete real examples from the 2025-Bebop codebase.

### Example 1: Simple IO Interface

**[IntakeIO.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIO.java)**

```java
public interface IntakeIO {
    public static class IntakeIOInputs {
        public double velocity = 0.0;
        public double voltage = 0.0;
        public double current = 0.0;
    }

    default void updateInputs(IntakeIOInputs inputs) {}

    default void setVoltage(double voltage) {}

    default void stop() {}
}
```

Simple and focused - just three methods related to intake control.

### Example 2: Complex IO Interface

**[ModuleIO.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIO.java)**

```java
public interface ModuleIO {
    public static class ModuleIOInputs {
        public double drivePositionRotations = 0.0;
        public double driveVelocityRPS = 0.0;
        public double driveVoltage = 0.0;
        public double driveCurrent = 0.0;

        public double turnAbsolutePosition = 0.0;
        public double turnPosition = 0.0;
        public double turnVelocityRPS = 0.0;
        public double turnVoltage = 0.0;
        public double turnCurrent = 0.0;
    }

    default void updateInputs(ModuleIOInputs inputs) {}

    default void setDriveVoltage(double voltage) {}

    default void setTurnVoltage(double voltage) {}

    default void setDriveBrakeMode(boolean enabled) {}

    default void setTurnBrakeMode(boolean enabled) {}
}
```

More complex - controls both drive and turn motors for a swerve module.

### Example 3: Complete Implementation

**[IntakeIOHardware.java (excerpt)](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java)**

```java
public class IntakeIOHardware implements IntakeIO {
    private final TalonFX motor;
    private final VoltageOut voltageRequest = new VoltageOut(0);

    public IntakeIOHardware() {
        motor = new TalonFX(8);
        // Motor configuration...
    }

    @Override
    public void updateInputs(IntakeIOInputs inputs) {
        inputs.velocity = motor.getVelocity().getValue();
        inputs.voltage = motor.getMotorVoltage().getValue();
        inputs.current = motor.getStatorCurrent().getValue();
    }

    @Override
    public void setVoltage(double voltage) {
        motor.setControl(voltageRequest.withOutput(voltage));
    }

    @Override
    public void stop() {
        motor.stopMotor();
    }
}
```

Implements all methods from `IntakeIO` with real hardware control.

---

## Practice Exercises

<details>
<summary>Exercise 1: Define a Simple Interface (Easy)</summary>

Create an interface called `LightIO` for controlling an LED light with these methods:
- `turnOn()` - Turn the light on
- `turnOff()` - Turn the light off
- `setBrightness(double brightness)` - Set brightness (0.0 to 1.0)

**Starter Code**:
```java
// TODO: Define the LightIO interface here
```

**Solution**:
```java
public interface LightIO {
    void turnOn();

    void turnOff();

    void setBrightness(double brightness);
}
```

</details>

<details>
<summary>Exercise 2: Implement an Interface (Medium)</summary>

Implement the `LightIO` interface with a class called `LightIOHardware` that:
- Stores the current brightness in an instance variable
- Prints messages when methods are called (simulating hardware control)

**Starter Code**:
```java
public class LightIOHardware implements LightIO {
    // TODO: Add instance variables

    // TODO: Implement methods
}
```

**Solution**:
```java
public class LightIOHardware implements LightIO {
    private double brightness = 0.0;
    private boolean isOn = false;

    @Override
    public void turnOn() {
        isOn = true;
        System.out.println("Light turned ON");
    }

    @Override
    public void turnOff() {
        isOn = false;
        System.out.println("Light turned OFF");
    }

    @Override
    public void setBrightness(double brightness) {
        this.brightness = brightness;
        System.out.println("Brightness set to: " + brightness);
    }
}
```

</details>

<details>
<summary>Exercise 3: Multiple Implementations (Challenging)</summary>

Create a disabled implementation (`LightIODisabled`) that does nothing, and modify `LightIOHardware` to only change brightness when the light is on.

**Solution**:
```java
public class LightIODisabled implements LightIO {
    @Override
    public void turnOn() {}

    @Override
    public void turnOff() {}

    @Override
    public void setBrightness(double brightness) {}
}

public class LightIOHardware implements LightIO {
    private double brightness = 0.0;
    private boolean isOn = false;

    @Override
    public void turnOn() {
        isOn = true;
        System.out.println("Light turned ON at brightness: " + brightness);
    }

    @Override
    public void turnOff() {
        isOn = false;
        System.out.println("Light turned OFF");
    }

    @Override
    public void setBrightness(double brightness) {
        this.brightness = brightness;
        if (isOn) {
            System.out.println("Brightness changed to: " + brightness);
        }
    }
}
```

</details>

---

## Key Takeaways

You now understand interfaces deeply:

- ✅ Interfaces define a contract (WHAT, not HOW)
- ✅ Classes implement interfaces by providing code for all methods
- ✅ Multiple classes can implement the same interface differently
- ✅ Interfaces enable the IO pattern used throughout FRC code
- ✅ The IO pattern allows testing without hardware and easy simulation
- ✅ This is professional software engineering in action!

## What's Next?

Now that you understand interfaces, you can:

1. **Read subsystem code** - You'll understand why subsystems use `*IO` interfaces
2. **Create new subsystems** - Follow the IO pattern for your own mechanisms
3. **Write better tests** - Create disabled implementations for testing
4. **Explore [Module 11: Generics](../module-11-generics/)** - See how interfaces work with type parameters
5. **Check out Module 15: Design Patterns** (coming soon) - Learn more architectural patterns

---

:::tip You Mastered Interfaces!
Interfaces are one of the hardest concepts in Java, but also one of the most powerful. You now understand the core pattern that makes modern FRC code flexible and testable. Great job!
:::
