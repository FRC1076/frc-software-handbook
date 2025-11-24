---
sidebar_position: 7
---

# 6. Reading Robot Code

You've learned all the core Java concepts! Now let's put them into practice by reading actual robot code files. We'll start simple and gradually increase complexity.

## Walkthrough 1: Simple File (ArmIODisabled.java)

Let's start with one of the simplest files in the codebase.

```java title="ArmIODisabled.java" showLineNumbers
package frc.robot.subsystems.arm;

public class ArmIODisabled implements ArmIO {

    double setpoint = 0;

    @Override
    public void setPosition(double position) {
        setpoint = position;
    }

    @Override
    public void setVoltage(double voltage) {}

    @Override
    public void updateInputs(ArmIOInputs inputs) {}
}
```

### Line-by-Line Breakdown

| Line | Code | What It Means |
|------|------|---------------|
| 1 | `package frc.robot.subsystems.arm;` | This file lives in the arm subsystem package |
| 3 | `public class ArmIODisabled` | Declare a public class named ArmIODisabled |
| 3 | `implements ArmIO` | This class fulfills the ArmIO interface contract |
| 5 | `double setpoint = 0;` | Instance variable to store target position |
| 7-9 | `@Override public void setPosition(...)` | Implements the required setPosition method |
| 8 | `setpoint = position;` | Update the setpoint variable |
| 11-12 | `public void setVoltage(...)` | Empty implementation (does nothing) |
| 14-15 | `public void updateInputs(...)` | Empty implementation (does nothing) |

### What You Now Understand

Looking at this file, you can identify:
- ✅ **Package organization** - `frc.robot.subsystems.arm`
- ✅ **Interface implementation** - `implements ArmIO`
- ✅ **Instance variable** - `double setpoint`
- ✅ **Method override** - `@Override` annotations
- ✅ **Method parameters** - `position`, `voltage`, `inputs`
- ✅ **Variable assignment** - `setpoint = position`

:::tip Why Is It "Disabled"?
This is the "disabled" implementation used when the robot doesn't have an arm, or when testing without hardware. It just stores values but doesn't actually control motors. Perfect for testing code logic!
:::

## Walkthrough 2: Slightly More Complex (IndexSubsystem.java)

Now let's look at a complete subsystem:

```java title="IndexSubsystem.java (simplified)" showLineNumbers
package frc.robot.subsystems.index;

import edu.wpi.first.wpilibj2.command.Command;
import edu.wpi.first.wpilibj2.command.SubsystemBase;

public class IndexSubsystem extends SubsystemBase {
    private final IndexIO io;

    public IndexSubsystem(IndexIO io) {
        this.io = io;
    }

    public Command runVolts(double volts) {
        return this.run(() -> io.setVoltage(volts));
    }

    public Command stop() {
        return this.runOnce(() -> io.setVoltage(0.0));
    }

    @Override
    public void periodic() {
        io.updateInputs(inputs);
    }
}
```

### Breaking It Down

Let's identify the Java concepts:

**Line 1**: Package declaration
```java
package frc.robot.subsystems.index;
```
- File is in the `index` subsystem package

**Lines 3-4**: Import statements
```java
import edu.wpi.first.wpilibj2.command.Command;
import edu.wpi.first.wpilibj2.command.SubsystemBase;
```
- Bringing in classes from WPILib (the FRC framework)

**Line 6**: Class declaration with inheritance
```java
public class IndexSubsystem extends SubsystemBase {
```
- Public class named `IndexSubsystem`
- Inherits from `SubsystemBase` (gets all subsystem functionality)

**Line 7**: Private instance variable
```java
private final IndexIO io;
```
- `private` - only this class can access it
- `final` - can't be changed after construction
- `IndexIO` - interface type (could be any implementation!)

**Lines 9-11**: Constructor
```java
public IndexSubsystem(IndexIO io) {
    this.io = io;
}
```
- Receives an `IndexIO` implementation
- Stores it in the instance variable using `this.io`

**Lines 13-15**: Method returning a Command
```java
public Command runVolts(double volts) {
    return this.run(() -> io.setVoltage(volts));
}
```
- Public method named `runVolts`
- Takes a `double` parameter
- Returns a `Command` object
- Uses `this.run()` (inherited from SubsystemBase)
- The `() -> ...` is a lambda expression (more in Deep Dive modules)

**Lines 21-24**: Overridden periodic method
```java
@Override
public void periodic() {
    io.updateInputs(inputs);
}
```
- Overrides the `periodic()` method from `SubsystemBase`
- Called every 20ms by the robot framework
- Updates sensor inputs

### What You Now Understand

- ✅ **Inheritance** - `extends SubsystemBase`
- ✅ **Private fields** - `private final IndexIO io`
- ✅ **Constructors with parameters** - `public IndexSubsystem(IndexIO io)`
- ✅ **The `this` keyword** - `this.io = io`
- ✅ **Method chaining** - `this.run(...).withTimeout(...)`
- ✅ **Lambda expressions** (preview) - `() -> io.setVoltage(volts)`

## Walkthrough 3: The IO Pattern

This is the key architectural pattern used throughout the robot code. Let's see how all the pieces fit together!

### Step 1: The Interface (Contract)

```java title="ArmIO.java (simplified)" showLineNumbers
package frc.robot.subsystems.arm;

public interface ArmIO {
    // Inner class for logging data
    public static class ArmIOInputs {
        public double position = 0.0;
        public double velocity = 0.0;
        public double voltage = 0.0;
    }

    // Required methods
    default void updateInputs(ArmIOInputs inputs) {}

    default void setPosition(double position) {}

    default void setVoltage(double voltage) {}
}
```

**What This Defines**:
- An inner class `ArmIOInputs` to hold sensor data
- Three methods that any ArmIO implementation must provide
- `default` keyword means implementations can optionally override these

### Step 2: Real Hardware Implementation

```java title="ArmIOHardware.java (simplified)" showLineNumbers
package frc.robot.subsystems.arm;

public class ArmIOHardware implements ArmIO {
    private final TalonFX motor;
    private final ArmIOInputs inputs = new ArmIOInputs();

    public ArmIOHardware() {
        motor = new TalonFX(15);  // Motor on CAN ID 15
        // Configure motor settings...
    }

    @Override
    public void updateInputs(ArmIOInputs inputs) {
        inputs.position = motor.getPosition().getValue();
        inputs.velocity = motor.getVelocity().getValue();
        inputs.voltage = motor.getMotorVoltage().getValue();
    }

    @Override
    public void setPosition(double position) {
        motor.setControl(positionRequest.withPosition(position));
    }

    @Override
    public void setVoltage(double voltage) {
        motor.setVoltage(voltage);
    }
}
```

**What This Does**:
- Creates a real TalonFX motor object
- Implements all ArmIO methods
- `updateInputs()` reads from actual hardware
- `setPosition()` and `setVoltage()` control actual hardware

### Step 3: Disabled Implementation

```java title="ArmIODisabled.java" showLineNumbers
package frc.robot.subsystems.arm;

public class ArmIODisabled implements ArmIO {
    double setpoint = 0;

    @Override
    public void setPosition(double position) {
        setpoint = position;  // Just store it, don't do anything
    }

    @Override
    public void setVoltage(double voltage) {}  // Do nothing

    @Override
    public void updateInputs(ArmIOInputs inputs) {}  // Do nothing
}
```

**What This Does**:
- Implements the same interface
- But doesn't actually control hardware
- Perfect for testing without a robot!

### Step 4: The Subsystem (Uses Any Implementation)

```java title="ArmSubsystem.java (very simplified)" showLineNumbers
package frc.robot.subsystems.arm;

public class ArmSubsystem extends SubsystemBase {
    private final ArmIO io;  // Could be Hardware or Disabled!
    private final ArmIOInputs inputs = new ArmIOInputs();

    public ArmSubsystem(ArmIO io) {
        this.io = io;  // Store whichever implementation we receive
    }

    public void setTargetPosition(double position) {
        io.setPosition(position);  // Works with any implementation!
    }

    @Override
    public void periodic() {
        io.updateInputs(inputs);  // Updates sensor data
    }
}
```

**Why This Is Powerful**:
- Subsystem doesn't know or care which IO implementation it has
- Works the same with hardware, disabled, or simulation!
- Same code runs on the robot and in tests

### Step 5: Putting It Together

```java title="RobotContainer.java (how it's used)"
public class RobotContainer {
    // On real robot:
    private final ArmSubsystem arm = new ArmSubsystem(new ArmIOHardware());

    // For testing:
    // private final ArmSubsystem arm = new ArmSubsystem(new ArmIODisabled());
}
```

**The Flow**:
1. `RobotContainer` creates an `ArmIOHardware` object
2. Passes it to `ArmSubsystem` constructor
3. `ArmSubsystem` stores it in the `io` variable (type: `ArmIO`)
4. When subsystem calls `io.setPosition(45.0)`, it actually calls `ArmIOHardware.setPosition(45.0)`
5. The motor moves to 45 degrees!

:::info This Pattern Everywhere
Every subsystem uses this pattern:
- `IndexSubsystem` uses `IndexIO` / `IndexIOHardware` / `IndexIODisabled`
- `IntakeSubsystem` uses `IntakeIO` / `IntakeIOHardware` / `IntakeIODisabled`
- `ShooterSubsystem` uses `ShooterIO` / `ShooterIOHardware` / `ShooterIODisabled`
- `DriveSubsystem` uses `ModuleIO` / `ModuleIOHardware` / `GyroIO` / etc.

Now you understand the core architecture!
:::

## Common Patterns Quick Reference

Here are patterns you'll see constantly in robot code:

### Constructor Pattern
```java
public ClassName(Parameter param) {
    this.field = param;
}
```

### Getter Pattern
```java
public Type getValue() {
    return value;
}
```

### Setter Pattern
```java
public void setValue(Type value) {
    this.value = value;
}
```

### Override Pattern
```java
@Override
public void methodName() {
    // Implementation
}
```

### Static Utility Pattern
```java
public static Type helperMethod(params) {
    // Calculation or utility
    return result;
}
```

### Interface Implementation Pattern
```java
public class Implementation implements Interface {
    @Override
    public void requiredMethod() {
        // Must implement all interface methods
    }
}
```

## Practice: Explore On Your Own

Now it's your turn! Open these files in VS Code and see how much you understand:

### Easy
- `IntakeIODisabled.java` - Same pattern as ArmIODisabled
- `ShooterIODisabled.java` - Another disabled implementation

### Medium
- `IntakeSubsystem.java` - Similar to IndexSubsystem
- `ShooterSubsystem.java` - Subsystem with multiple motors

### Challenging
- `Robot.java` - Main robot class that orchestrates everything
- `RobotContainer.java` - Creates all subsystems and binds controls

:::tip Reading Strategy
1. Start with the class declaration - what does it extend/implement?
2. Look at instance variables - what data does it store?
3. Find the constructor - how is it initialized?
4. Read method signatures - what can it do?
5. Don't worry about understanding every detail - focus on structure!
:::

## Key Takeaways

You can now read robot code!

- ✅ Recognize **package declarations** and **imports**
- ✅ Understand **class declarations** with extends/implements
- ✅ Identify **instance variables** and their types
- ✅ Follow **constructors** and initialization
- ✅ Read **method signatures** and understand what they do
- ✅ Understand the **IO pattern** and why it's used
- ✅ Recognize common **patterns** throughout the codebase

:::success Congratulations!
You've completed the core learning! You can now open any file in the 2025-Bebop repository and understand what's happening at a Java syntax level. That's a huge accomplishment!
:::

## What's Next?

In the final section, **[What's Next](./whats-next.md)**, we'll discuss:
- What you can do now
- Where to go from here
- Recommended Deep Dive modules for deeper learning
- Next steps in your FRC programming journey!
