---
sidebar_position: 2
---

# Tour 2: IndexSubsystem

A complete walkthrough of [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) - understanding subsystem structure and command factories.

## Overview

**Complexity**: ⭐⭐ Intermediate

**File**: [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44)

**What you'll learn**:
- How subsystems extend SubsystemBase
- The IO pattern in practice
- Command factory methods
- Lambda expressions for commands
- How subsystems fit into the robot architecture

**Time**: 20 minutes

**Prerequisites**:
- Quick Start modules 1-5
- Module 07: Interfaces (or understanding of interfaces)
- Module 10: Lambdas (or basic lambda understanding)

---

## What is the Index Subsystem?

**Physical mechanism**: The index is a conveyor-like system that transfers notes from the intake to the shooter.

**What it does**:
- During intake: Runs slowly (4V) to help pull note in
- While holding: Off (note rests in position)
- During shooting: Runs (4V) to feed note into shooter flywheels

**Simple control**: Just voltage control (no PID, no position tracking).

---

## The Complete File

Here's the entire file we'll walk through (32 lines):

```java
package frc.robot.subsystems.index;

import edu.wpi.first.wpilibj2.command.Command;
import edu.wpi.first.wpilibj2.command.SubsystemBase;
import java.util.function.DoubleSupplier;
import org.littletonrobotics.junction.Logger;

/**
 * Subsystem for controlling the index mechanism
 */
public class IndexSubsystem extends SubsystemBase {
    private final IndexIO io;
    private final IndexIOInputsAutoLogged inputs = new IndexIOInputsAutoLogged();

    public IndexSubsystem(IndexIO io) {
        this.io = io;
    }

    @Override
    public void periodic() {
        io.updateInputs(inputs);
        Logger.processInputs("Index", inputs);
    }

    public void runVolts(double volts) {
        io.setVoltage(volts);
    }

    public Command runVoltsCommand(DoubleSupplier volts) {
        return run(() -> runVolts(volts.get()));
    }
}
```

**Only 32 lines!** But it demonstrates core subsystem patterns used throughout FRC.

---

## Line-by-Line Walkthrough

### Lines 1-7: Package and Imports

```java
package frc.robot.subsystems.index;

import edu.wpi.first.wpilibj2.command.Command;
import edu.wpi.first.wpilibj2.command.SubsystemBase;
import java.util.function.DoubleSupplier;
import org.littletonrobotics.junction.Logger;
```

**Breaking it down**:

`package frc.robot.subsystems.index;`
- This file is in the `index` subsystem package
- Package structure: `frc.robot.subsystems.{subsystemName}`
- Helps organize code by subsystem

`import edu.wpi.first.wpilibj2.command.Command;`
- WPILib's Command class
- Represents an action the robot can perform
- Used for command factory return type

`import edu.wpi.first.wpilibj2.command.SubsystemBase;`
- Base class for all subsystems
- Provides periodic() method and command integration
- IndexSubsystem will extend this

`import java.util.function.DoubleSupplier;`
- Java functional interface from standard library
- Provides a double value when called
- Used for command factories (dynamic values)

`import org.littletonrobotics.junction.Logger;`
- AdvantageKit logging framework
- Handles automatic telemetry recording
- Integrates with the IO pattern

---

### Lines 9-11: Class Documentation and Declaration

```java
/**
 * Subsystem for controlling the index mechanism
 */
public class IndexSubsystem extends SubsystemBase {
```

**What's happening**:

`/** ... */`
- Javadoc comment
- Describes the subsystem's purpose
- Shows in IDE autocomplete

`public class IndexSubsystem`
- Public class named IndexSubsystem
- Can be used anywhere in the codebase
- Follows naming convention: `MechanismSubsystem` (e.g., IndexSubsystem, ArmSubsystem)

`extends SubsystemBase`
- **Inheritance** - IndexSubsystem IS-A SubsystemBase
- Gets all SubsystemBase methods and functionality
- Most importantly: automatic periodic() calling and command integration

**Why extend SubsystemBase?**
- Robot code automatically calls periodic() every 20ms
- Commands can require() this subsystem
- Integrates with CommandScheduler
- Provides command factory helper methods (run(), runOnce(), etc.)

---

### Lines 12-13: Private Fields

```java
    private final IndexIO io;
    private final IndexIOInputsAutoLogged inputs = new IndexIOInputsAutoLogged();
```

**Breaking it down**:

`private final IndexIO io;`
- **Private**: Only this class can access
- **final**: Reference can't be reassigned (set once in constructor)
- **IndexIO**: Interface type (not concrete class!)
- **io**: Short, descriptive name
- This is the **Hardware-IO Pattern** - subsystem talks to interface, not hardware

`private final IndexIOInputsAutoLogged inputs = ...`
- Stores sensor data from hardware
- **AutoLogged**: Generated by AdvantageKit (from @AutoLog annotation)
- Created once, reused every periodic cycle
- Contains fields like: appliedVolts, currentAmps, etc.

**Key insight**: These are the ONLY two fields. Simple subsystems are simple!

---

### Lines 15-17: Constructor

```java
    public IndexSubsystem(IndexIO io) {
        this.io = io;
    }
```

**What's happening**:

`public IndexSubsystem(IndexIO io)`
- Constructor takes IndexIO interface
- **Dependency injection** - caller provides implementation
- RobotContainer will pass either IndexIOHardware or IndexIODisabled

`this.io = io;`
- Stores the IO implementation in the field
- `this.io` = field, `io` = parameter
- Now subsystem can call io.updateInputs(), io.setVoltage(), etc.

**No super() call?**
- SubsystemBase constructor takes no parameters
- Java automatically calls super() if you don't
- Equivalent to writing: `super();` as first line

**Example usage** (from RobotContainer.java):
```java
// Real robot
IndexSubsystem index = new IndexSubsystem(new IndexIOHardware());

// Testing/simulation
IndexSubsystem index = new IndexSubsystem(new IndexIODisabled());
```

**Key insight**: Same subsystem code works with different hardware!

---

### Lines 19-22: periodic() Method

```java
    @Override
    public void periodic() {
        io.updateInputs(inputs);
        Logger.processInputs("Index", inputs);
    }
```

**Breaking it down**:

`@Override`
- Annotation indicating we're overriding a method from SubsystemBase
- Compiler checks that we're actually overriding (catches typos)
- Good practice to always use

`public void periodic()`
- Called automatically every 20ms (50 times per second)
- Runs during teleop, auto, and disabled modes
- Perfect for updating sensors and logging

`io.updateInputs(inputs);`
- **Step 1**: Ask hardware to update sensor readings
- io (interface) calls the implementation (Hardware or Disabled)
- inputs object filled with current data

`Logger.processInputs("Index", inputs);`
- **Step 2**: Send sensor data to AdvantageKit logger
- "Index" is the logging key (shows as "Index/..." in logs)
- Automatically logs all fields in inputs
- Enables replay and telemetry

**The pattern**:
```
Every 20ms:
1. Read sensors (io.updateInputs)
2. Log data (Logger.processInputs)
3. (Optional) Control logic would go here
```

**Why separate update and logging?**
- Update gets fresh data from hardware
- Logging records it for analysis
- If logging fails, control can continue

---

### Lines 24-26: runVolts() Method

```java
    public void runVolts(double volts) {
        io.setVoltage(volts);
    }
```

**What's happening**:

`public void runVolts(double volts)`
- Public method - can be called from commands, superstructure, etc.
- Takes voltage as parameter (typically -12.0 to +12.0)
- Descriptive name: "run [at] volts"

`io.setVoltage(volts);`
- Passes voltage command to hardware layer
- IO implementation will apply voltage to motor
- Simple pass-through - no logic

**Why not call io.setVoltage() directly?**
- Provides consistent interface for users
- Can add logging if needed later
- Can add safety limits
- Subsystem is the public API

**Example usage**:
```java
// In Superstructure or Command:
index.runVolts(4.0);   // Run at 4 volts
index.runVolts(0.0);   // Stop
index.runVolts(-4.0);  // Reverse (if needed)
```

---

### Lines 28-30: runVoltsCommand() Factory Method

```java
    public Command runVoltsCommand(DoubleSupplier volts) {
        return run(() -> runVolts(volts.get()));
    }
```

**This is the most interesting part!** Let's break it down carefully.

`public Command runVoltsCommand(DoubleSupplier volts)`
- Returns a **Command** (action robot can perform)
- Takes **DoubleSupplier** (provides double value)
- Name convention: `actionCommand` (e.g., `runVoltsCommand`, `stopCommand`)
- This is a **command factory** - creates commands on demand

`return run(...)`
- `run()` is a method from SubsystemBase
- Creates a command that runs continuously
- Requires this subsystem (prevents conflicts)

`() -> runVolts(volts.get())`
- **Lambda expression** (anonymous function)
- `()` - no parameters
- `->` - lambda arrow ("goes to")
- `runVolts(volts.get())` - code to execute

**How it works**:

**Step 1**: Command created
```java
Command cmd = index.runVoltsCommand(() -> 4.0);
// volts supplier will provide 4.0 when called
```

**Step 2**: Command scheduled
```java
cmd.schedule();
// CommandScheduler adds to active commands
```

**Step 3**: Command executes (every 20ms)
```java
// Scheduler calls the lambda:
() -> runVolts(volts.get())

// Which expands to:
volts.get()        // Returns 4.0
runVolts(4.0)      // Calls method with 4.0
io.setVoltage(4.0) // Sends to hardware
```

**Step 4**: Command continues until interrupted
```java
// Runs every cycle until:
// - Another command requires Index subsystem
// - Robot disabled
// - Command canceled
```

**Why DoubleSupplier instead of double?**

**Bad** (static value):
```java
public Command runVoltsCommand(double volts) {
    return run(() -> runVolts(volts));  // volts fixed at creation time
}

// Usage:
double speed = 4.0;
Command cmd = index.runVoltsCommand(speed);

speed = 8.0;  // Change variable
cmd.schedule();  // Still runs at 4.0! (captured at creation)
```

**Good** (dynamic value):
```java
public Command runVoltsCommand(DoubleSupplier volts) {
    return run(() -> runVolts(volts.get()));  // volts.get() called each cycle
}

// Usage:
double[] speed = {4.0};  // Array to allow lambda modification
Command cmd = index.runVoltsCommand(() -> speed[0]);

speed[0] = 8.0;  // Change value
// Command now runs at 8.0! (reads current value)
```

**Real usage example**:
```java
// In RobotContainer button binding:
controller.a().whileTrue(
    index.runVoltsCommand(() -> 4.0)  // Lambda that returns 4.0
);

// More dynamic example:
controller.rightTrigger().whileTrue(
    index.runVoltsCommand(() -> controller.getRightTriggerAxis() * 12.0)
    // Voltage proportional to trigger pull (0-12V)
);
```

---

## Putting It All Together

Let's see how IndexSubsystem is used in the complete robot code.

### 1. Creation (RobotContainer.java)

```java
public class RobotContainer {
    private final IndexSubsystem index;

    public RobotContainer() {
        // Choose IO implementation based on mode
        if (Constants.currentMode == Mode.REAL) {
            index = new IndexSubsystem(new IndexIOHardware());
        } else {
            index = new IndexSubsystem(new IndexIODisabled());
        }
    }
}
```

### 2. Usage in Superstructure

```java
public class Superstructure extends SubsystemBase {
    private final IndexSubsystem index;

    public void applyState(MechanismState state) {
        // During intake or shooting, run index
        index.runVolts(state.indexVolts);
    }
}
```

**State values**:
- `INTAKE.indexVolts = 4.0` (help pull note in)
- `SUBWOOFER.indexVolts = 0.0` (off, note resting)
- `SHOOT_SUBWOOFER.indexVolts = 4.0` (feed to shooter)
- `HOME.indexVolts = 0.0` (off)

### 3. Command Binding Example

```java
// Manual control (if needed)
controller.x().whileTrue(
    index.runVoltsCommand(() -> 4.0)
);

controller.y().whileTrue(
    index.runVoltsCommand(() -> -4.0)  // Reverse
);
```

### 4. Periodic Execution

```
Every 20ms:
  Robot.periodic()
    → CommandScheduler.run()
      → index.periodic()
        → io.updateInputs(inputs)     // Read sensors
        → Logger.processInputs(...)   // Log data
      → Active commands execute
        → Lambda runs: runVolts(volts.get())
        → io.setVoltage(volts)        // Command hardware
```

---

## Key Concepts Demonstrated

### 1. Inheritance

```java
public class IndexSubsystem extends SubsystemBase
```

- IndexSubsystem **is-a** SubsystemBase
- Gets periodic() lifecycle
- Gets command factory methods (run(), runOnce())
- Integrates with CommandScheduler

### 2. The IO Pattern

```java
private final IndexIO io;  // Interface, not concrete class

public IndexSubsystem(IndexIO io) {
    this.io = io;  // Dependency injection
}
```

- Subsystem uses interface
- Actual hardware chosen at runtime
- Enables testing, simulation, replay

### 3. Encapsulation

```java
private final IndexIO io;           // Private - hidden
private final IndexIOInputsAutoLogged inputs;  // Private - hidden

public void runVolts(double volts)  // Public - exposed API
```

- Internal details hidden
- Clean public interface
- Users don't need to know about IO pattern

### 4. Lambda Expressions

```java
return run(() -> runVolts(volts.get()));
```

- Creates anonymous function
- Captures variables from context
- Enables flexible command creation

### 5. Command Factories

```java
public Command runVoltsCommand(DoubleSupplier volts)
```

- Methods that return Commands
- Enables declarative robot programming
- Button bindings become simple

### 6. Functional Interfaces

```java
DoubleSupplier volts  // Interface with one method: getAsDouble()
```

- Works with lambdas
- Enables dynamic values
- Standard Java pattern

---

## Comparison: Simple vs Complex Subsystems

### IndexSubsystem (Simple)

**Control**: Voltage only
**State**: None (stateless)
**Methods**:
- runVolts(double)
- runVoltsCommand(DoubleSupplier)

**Use case**: On/off mechanisms (conveyors, intakes)

### ArmSubsystem (Complex)

**Control**: ProfiledPID + Feedforward
**State**: Goal angle, PID state
**Methods**:
- setGoal(double)
- getPosition()
- atGoal()
- holdPosition()
- Commands for each position

**Use case**: Precise positioning mechanisms

**Common patterns**:
- Both extend SubsystemBase
- Both use IO pattern
- Both have periodic() for sensors/logging
- Both provide command factories

---

## Practice: Adding a Method

Let's add a method to check if the index is running.

### Task

Add a method `isRunning()` that returns true if voltage is non-zero.

### Hints

1. You'll need to check inputs (from sensors)
2. Voltage might be slightly above zero due to noise
3. Return type should be boolean

### Solution

```java
public boolean isRunning() {
    return Math.abs(inputs.appliedVolts) > 0.1;  // Threshold for noise
}
```

**Usage**:
```java
if (index.isRunning()) {
    System.out.println("Index is active");
}
```

**Why check inputs, not commanded voltage?**
- inputs.appliedVolts is actual sensor reading
- Confirms motor is actually running
- Detects disconnections or failures

---

## Practice: Creating a Command Factory

### Task

Add a command factory that runs the index at a fixed 4 volts.

### Hints

1. Method should return Command
2. Use run() from SubsystemBase
3. Lambda should call runVolts(4.0)

### Solution

```java
public Command runCommand() {
    return run(() -> runVolts(4.0));
}
```

**Usage**:
```java
// In RobotContainer:
controller.a().whileTrue(index.runCommand());
```

**Why this is useful**:
- Shorter than `runVoltsCommand(() -> 4.0)`
- Self-documenting (4V is standard speed)
- Consistent across uses

---

## Common Patterns in Robot Code

### Pattern 1: Simple Voltage Control

**When to use**:
- Mechanisms that are on/off (no positioning)
- Conveyors, intakes, indexers

**Implementation**:
```java
public void runVolts(double volts) {
    io.setVoltage(volts);
}

public Command runVoltsCommand(DoubleSupplier volts) {
    return run(() -> runVolts(volts.get()));
}
```

**Examples**: Index, Intake subsystems

### Pattern 2: Velocity Control

**When to use**:
- Mechanisms with target speed
- Flywheels, drive wheels

**Implementation**:
```java
public void runVelocity(double speedRadPerSec) {
    io.setVelocity(speedRadPerSec);
}

public Command runVelocityCommand(DoubleSupplier speed) {
    return run(() -> runVelocity(speed.get()));
}
```

**Examples**: Shooter subsystem

### Pattern 3: Position Control

**When to use**:
- Mechanisms with target positions
- Arms, elevators, turrets

**Implementation**:
```java
private double goalPosition = 0.0;

public void setGoal(double position) {
    goalPosition = position;
}

@Override
public void periodic() {
    io.updateInputs(inputs);
    Logger.processInputs("Subsystem", inputs);

    // Control to goal
    double output = pid.calculate(inputs.position, goalPosition);
    io.setVoltage(output);
}
```

**Examples**: Arm subsystem

---

## Debugging IndexSubsystem

### Issue: Index not running

**Check 1**: Is voltage being commanded?
```java
// Add to periodic():
Logger.recordOutput("Index/CommandedVolts", /* voltage value */);
```

**Check 2**: Is hardware receiving voltage?
```java
// Check inputs.appliedVolts in AdvantageScope
// Should match commanded voltage
```

**Check 3**: Is motor controller configured?
```java
// In IndexIOHardware, check:
// - CAN ID correct?
// - Motor inverted if needed?
// - Current limits set?
```

### Issue: Command not working

**Check 1**: Is command scheduled?
```java
// In AdvantageScope, check "Commands" table
// Should see IndexSubsystem.run(...)
```

**Check 2**: Is another command using the subsystem?
```java
// Commands require subsystems
// Only one command per subsystem at a time
```

**Check 3**: Is lambda correct?
```java
// Common mistake:
index.runVoltsCommand(4.0)  // ❌ Wrong! Needs supplier

// Correct:
index.runVoltsCommand(() -> 4.0)  // ✅
```

---

## Key Takeaways

### What You Learned

1. **Subsystem Structure**
   - extends SubsystemBase
   - Uses IO pattern
   - periodic() for sensors and logging

2. **Command Factories**
   - Methods returning Command
   - Use run() from SubsystemBase
   - Lambda expressions for logic

3. **DoubleSupplier Pattern**
   - Provides dynamic values
   - Works with lambdas
   - Enables flexible commands

4. **IO Pattern Benefits**
   - Hardware abstraction
   - Testing without robot
   - Simulation and replay

5. **Subsystem Simplicity**
   - Index has only 32 lines
   - Clear, focused responsibility
   - Easy to understand and maintain

### Design Principles

**Keep subsystems simple**:
- One mechanism per subsystem
- Minimal public API
- Clear method names

**Use command factories**:
- Return Command objects
- Accept Suppliers for dynamic values
- Enable declarative programming

**Follow IO pattern**:
- Subsystem uses interface
- Hardware chosen at runtime
- Enables testing and flexibility

---

## What's Next?

You've completed Tour 2! You now understand:
- ✅ How subsystems extend SubsystemBase
- ✅ The IO pattern in practice
- ✅ Command factory methods
- ✅ Lambda expressions for commands
- ✅ DoubleSupplier pattern

**Next steps**:

**Tour 3**: [Understanding the IO Pattern](./tour-03-io-pattern.md) - Deep dive into IntakeIO, IntakeIOHardware, and IntakeIODisabled

**Tour 4**: RobotContainer (Coming Soon) - See how all subsystems are created and wired together

**Related learning**:
- [Module 07: Interfaces](../deep-dive/module-07-interfaces/) - Understanding the IO interface pattern
- [Module 10: Lambdas](../deep-dive/module-10-lambdas/) - Mastering lambda expressions
- [Hardware-IO Pattern](../robot-deep-dive/hardware-io-pattern.md) - Complete architectural explanation

---

## Practice Exercises

### Exercise 1: Add Stop Command

Create a command factory that stops the index.

<details>
<summary>Solution</summary>

```java
public Command stopCommand() {
    return runOnce(() -> runVolts(0.0));
}
```

**Why runOnce instead of run?**
- runOnce() runs once and finishes
- run() runs continuously
- Stopping is a one-time action
</details>

### Exercise 2: Add Reverse Command

Create a command factory that runs the index in reverse at -4 volts.

<details>
<summary>Solution</summary>

```java
public Command reverseCommand() {
    return run(() -> runVolts(-4.0));
}
```

**Usage**:
```java
controller.b().whileTrue(index.reverseCommand());
```
</details>

### Exercise 3: Add Toggle Command

Create a command that toggles between running and stopped.

<details>
<summary>Hint</summary>

You'll need:
1. A boolean field to track state
2. A runOnce command that flips the state
3. Update runVolts call in periodic based on state
</details>

<details>
<summary>Solution</summary>

```java
private boolean running = false;

public Command toggleCommand() {
    return runOnce(() -> running = !running);
}

@Override
public void periodic() {
    io.updateInputs(inputs);
    Logger.processInputs("Index", inputs);

    if (running) {
        io.setVoltage(4.0);
    } else {
        io.setVoltage(0.0);
    }
}
```

**Better approach**: Use built-in toggle:
```java
controller.a().toggleOnTrue(index.runCommand());
```
</details>

---

:::success Congratulations!
You've completed Tour 2 and understand how subsystems work in FRC robot code. You're ready to explore more complex subsystems and the IO pattern!
:::
