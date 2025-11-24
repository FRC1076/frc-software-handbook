---
sidebar_position: 3
---

# Tour 3: Understanding the IO Pattern

A complete walkthrough of the Hardware-IO Pattern using the Intake subsystem as an example.

## Overview

**Complexity**: ⭐⭐⭐ Advanced

**Files**:
- [`IntakeIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIO.java#L9-L24) - Interface
- [`IntakeIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIODisabled.java#L7-L19) - Disabled implementation
- [`IntakeIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java#L16-L42) - Hardware implementation

**What you'll learn**:
- Why the IO pattern exists
- How to define an IO interface
- Implementing for real hardware
- Creating disabled/sim implementations
- Inner classes for input data
- The @AutoLog annotation

**Time**: 30 minutes

**Prerequisites**:
- Module 07: Interfaces
- Tour 1: BeamBreak
- Tour 2: IndexSubsystem

---

## The Problem We're Solving

### Without IO Pattern

```java
public class IntakeSubsystem extends SubsystemBase {
    // Hardware directly in subsystem ❌
    private final CANSparkMax motor = new CANSparkMax(5, MotorType.kBrushless);

    public void runVolts(double volts) {
        motor.setVoltage(volts);  // Directly calling hardware
    }

    @Override
    public void periodic() {
        double current = motor.getOutputCurrent();  // Reading hardware
        SmartDashboard.putNumber("Intake/Current", current);
    }
}
```

**Problems**:
1. **Can't test without robot** - Need real hardware to run any code
2. **Can't simulate** - No way to test logic in simulator
3. **Can't replay** - Can't reproduce bugs from match logs
4. **Hardware is fixed** - Want to swap from SparkMax to TalonFX? Must edit subsystem
5. **Logging is manual** - Easy to forget to log important data

### With IO Pattern

```java
public class IntakeSubsystem extends SubsystemBase {
    private final IntakeIO io;  // Interface ✅
    private final IntakeIOInputsAutoLogged inputs = new IntakeIOInputsAutoLogged();

    public IntakeSubsystem(IntakeIO io) {
        this.io = io;  // Dependency injection
    }

    public void runVolts(double volts) {
        io.setVoltage(volts);  // Through interface
    }

    @Override
    public void periodic() {
        io.updateInputs(inputs);  // Read through interface
        Logger.processInputs("Intake", inputs);  // Auto-logging
    }
}
```

**Benefits**:
1. ✅ Test with `IntakeIODisabled` (no hardware needed)
2. ✅ Simulate with `IntakeIOSim` (physics model)
3. ✅ Replay from logs (AdvantageKit)
4. ✅ Swap hardware by changing implementation
5. ✅ Automatic logging of all sensor data

---

## Part 1: The Interface - IntakeIO.java

### Complete File

```java
package frc.robot.subsystems.intake;

import org.littletonrobotics.junction.AutoLog;

/**
 * IO interface for the intake subsystem
 */
public interface IntakeIO {
    @AutoLog
    public static class IntakeIOInputs {
        public double velocityRadPerSec = 0.0;
        public double appliedVolts = 0.0;
        public double currentAmps = 0.0;
        public double tempCelsius = 0.0;
    }

    /** Updates the set of loggable inputs. */
    public default void updateInputs(IntakeIOInputs inputs) {}

    /** Run intake at voltage */
    public default void setVoltage(double volts) {}
}
```

**Only 24 lines!** Let's understand every part.

---

### Package and Imports

```java
package frc.robot.subsystems.intake;

import org.littletonrobotics.junction.AutoLog;
```

`package frc.robot.subsystems.intake;`
- Interface lives with its subsystem
- All intake files in same package

`import org.littletonrobotics.junction.AutoLog;`
- AdvantageKit annotation
- Generates logging code automatically
- Critical for replay functionality

---

### Interface Declaration

```java
/**
 * IO interface for the intake subsystem
 */
public interface IntakeIO {
```

`public interface IntakeIO`
- **Interface**, not class
- Contract that implementations must follow
- Naming convention: `SubsystemIO` (e.g., IntakeIO, ArmIO)

**Why interface?**
- Multiple implementations (Hardware, Disabled, Sim)
- Subsystem uses interface, not concrete type
- Enables polymorphism

---

### Inner Class: IntakeIOInputs

```java
    @AutoLog
    public static class IntakeIOInputs {
        public double velocityRadPerSec = 0.0;
        public double appliedVolts = 0.0;
        public double currentAmps = 0.0;
        public double tempCelsius = 0.0;
    }
```

**Breaking it down**:

`@AutoLog`
- AdvantageKit annotation
- Generates `IntakeIOInputsAutoLogged` class
- Adds logging methods automatically
- Enables log replay

`public static class IntakeIOInputs`
- **Inner class** - defined inside interface
- **static** - can be used without IntakeIO instance
- **public** - accessible everywhere
- Contains all sensor data

**Fields**:
```java
public double velocityRadPerSec = 0.0;  // Wheel speed
public double appliedVolts = 0.0;        // Voltage to motor
public double currentAmps = 0.0;         // Motor current
public double tempCelsius = 0.0;         // Motor temperature
```

**All public** - This is a data class (no encapsulation needed)
**All initialized** - Default values if hardware doesn't update

**Why separate inputs class?**
- Groups related data
- Easy to pass around
- AdvantageKit can auto-log entire object
- Clear boundary between inputs (read) and outputs (write)

---

### The @AutoLog Magic

What AdvantageKit generates from `@AutoLog`:

```java
// Generated class (simplified)
public class IntakeIOInputsAutoLogged extends IntakeIOInputs {
    // Logging methods
    public void toLog(LogTable table) {
        table.put("velocityRadPerSec", velocityRadPerSec);
        table.put("appliedVolts", appliedVolts);
        table.put("currentAmps", currentAmps);
        table.put("tempCelsius", tempCelsius);
    }

    // Replay methods
    public void fromLog(LogTable table) {
        velocityRadPerSec = table.get("velocityRadPerSec", 0.0);
        appliedVolts = table.get("appliedVolts", 0.0);
        currentAmps = table.get("currentAmps", 0.0);
        tempCelsius = table.get("tempCelsius", 0.0);
    }
}
```

**You get for free**:
- Logging to file
- Reading from file (replay)
- NetworkTables publishing
- All fields handled automatically

---

### Method: updateInputs

```java
    /** Updates the set of loggable inputs. */
    public default void updateInputs(IntakeIOInputs inputs) {}
```

`public default void updateInputs(IntakeIOInputs inputs)`
- **default** - provides empty implementation
- Implementations can override
- If they don't, does nothing (safe for Disabled)

**Purpose**: Fill inputs object with current sensor data

**Called by**: Subsystem in periodic()

**Implemented by**: Hardware class (reads real sensors)

**Example implementation**:
```java
@Override
public void updateInputs(IntakeIOInputs inputs) {
    inputs.velocityRadPerSec = encoder.getVelocity();
    inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
    inputs.currentAmps = motor.getOutputCurrent();
    inputs.tempCelsius = motor.getMotorTemperature();
}
```

---

### Method: setVoltage

```java
    /** Run intake at voltage */
    public default void setVoltage(double volts) {}
```

`public default void setVoltage(double volts)`
- **default** - empty implementation
- Implementations override to command hardware
- If not overridden, does nothing

**Purpose**: Command motor to run at specified voltage

**Called by**: Subsystem's runVolts() method

**Implemented by**: Hardware class (sends voltage to motor)

**Example implementation**:
```java
@Override
public void setVoltage(double volts) {
    motor.setVoltage(volts);
}
```

---

## Part 2: Disabled Implementation - IntakeIODisabled.java

### Complete File

```java
package frc.robot.subsystems.intake;

/**
 * Disabled IO implementation for intake subsystem.
 * Used for testing and when hardware is not available.
 */
public class IntakeIODisabled implements IntakeIO {
    // Intentionally empty - uses default methods from interface
}
```

**Only 9 lines!** The simplest implementation possible.

---

### Why This Exists

**Use cases**:
1. **Unit testing** on laptop (no hardware)
2. **Simulation** when hardware model not needed
3. **Practice robot** missing this subsystem
4. **Development** before hardware is built

**What it does**:
- `updateInputs()` - Does nothing (inputs stay at default 0)
- `setVoltage()` - Does nothing (no motor to command)

**Result**: Subsystem runs without errors, just doesn't control real hardware.

---

### Example Usage

```java
// In RobotContainer during testing:
IntakeSubsystem intake = new IntakeSubsystem(new IntakeIODisabled());

// Subsystem methods work:
intake.runVolts(12.0);  // Calls setVoltage(), which does nothing

// Periodic works:
intake.periodic();
// - updateInputs() does nothing
// - Logger logs zeros
// - No errors!
```

---

## Part 3: Hardware Implementation - IntakeIOHardware.java

### Complete File

```java
package frc.robot.subsystems.intake;

import com.revrobotics.CANSparkMax;
import com.revrobotics.CANSparkMaxLowLevel.MotorType;
import com.revrobotics.RelativeEncoder;

/**
 * Hardware IO implementation for intake subsystem using REV SparkMax.
 */
public class IntakeIOHardware implements IntakeIO {
    private final CANSparkMax motor;
    private final RelativeEncoder encoder;

    private static final int MOTOR_ID = 5;

    public IntakeIOHardware() {
        motor = new CANSparkMax(MOTOR_ID, MotorType.kBrushless);
        encoder = motor.getEncoder();

        // Configure motor
        motor.restoreFactoryDefaults();
        motor.setSmartCurrentLimit(40);
        motor.enableVoltageCompensation(12.0);
        motor.burnFlash();
    }

    @Override
    public void updateInputs(IntakeIOInputs inputs) {
        inputs.velocityRadPerSec = encoder.getVelocity() * 2.0 * Math.PI / 60.0;
        inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
        inputs.currentAmps = motor.getOutputCurrent();
        inputs.tempCelsius = motor.getMotorTemperature();
    }

    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);
    }
}
```

**This is where real hardware lives!**

---

### Imports

```java
import com.revrobotics.CANSparkMax;
import com.revrobotics.CANSparkMaxLowLevel.MotorType;
import com.revrobotics.RelativeEncoder;
```

**Hardware-specific imports**:
- `CANSparkMax` - REV motor controller
- `MotorType` - Brushless vs brushed
- `RelativeEncoder` - Built-in encoder

**Only in IOHardware!** Subsystem never imports these.

---

### Fields

```java
    private final CANSparkMax motor;
    private final RelativeEncoder encoder;

    private static final int MOTOR_ID = 5;
```

`private final CANSparkMax motor;`
- Actual motor controller object
- Private - only this class needs it
- final - set once in constructor

`private final RelativeEncoder encoder;`
- Encoder from motor controller
- Reads wheel velocity

`private static final int MOTOR_ID = 5;`
- CAN ID for this motor
- static final = constant
- Easy to change if hardware changes

---

### Constructor

```java
    public IntakeIOHardware() {
        motor = new CANSparkMax(MOTOR_ID, MotorType.kBrushless);
        encoder = motor.getEncoder();

        // Configure motor
        motor.restoreFactoryDefaults();
        motor.setSmartCurrentLimit(40);
        motor.enableVoltageCompensation(12.0);
        motor.burnFlash();
    }
```

**What's happening**:

`motor = new CANSparkMax(MOTOR_ID, MotorType.kBrushless);`
- Create motor controller object
- CAN ID = 5
- NEO motor (brushless)

`encoder = motor.getEncoder();`
- Get built-in encoder
- Tracks motor rotation

`motor.restoreFactoryDefaults();`
- Clear any previous configuration
- Start fresh
- Good practice

`motor.setSmartCurrentLimit(40);`
- Limit current to 40 amps
- Prevents motor from burning out
- Hardware protection

`motor.enableVoltageCompensation(12.0);`
- Compensate for battery voltage drop
- Motors get consistent behavior
- As battery drains from 12.5V to 11V, adjust commands

`motor.burnFlash();`
- Save configuration to motor controller
- Survives power cycles
- Only needed once, but safe to call repeatedly

---

### updateInputs Implementation

```java
    @Override
    public void updateInputs(IntakeIOInputs inputs) {
        inputs.velocityRadPerSec = encoder.getVelocity() * 2.0 * Math.PI / 60.0;
        inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
        inputs.currentAmps = motor.getOutputCurrent();
        inputs.tempCelsius = motor.getMotorTemperature();
    }
```

**Reading each sensor**:

`inputs.velocityRadPerSec = encoder.getVelocity() * 2.0 * Math.PI / 60.0;`
- `encoder.getVelocity()` returns RPM (revolutions per minute)
- Convert to rad/s: `RPM * (2π rad/rev) / (60 sec/min)`
- Standard unit for robot code

`inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();`
- `getAppliedOutput()` returns duty cycle (-1.0 to +1.0)
- `getBusVoltage()` returns battery voltage
- Multiply for actual volts: `dutyCycle * batteryVolts`

`inputs.currentAmps = motor.getOutputCurrent();`
- Direct reading from motor controller
- Current draw in amps

`inputs.tempCelsius = motor.getMotorTemperature();`
- Motor temperature in Celsius
- Used for monitoring/warning

**Called every 20ms by subsystem**

---

### setVoltage Implementation

```java
    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);
    }
```

**Simple pass-through**:
- Takes voltage command from subsystem
- Sends to motor controller
- Motor controller handles the rest

**Example flow**:
```
Subsystem: runVolts(12.0)
    ↓
IntakeIO: setVoltage(12.0)
    ↓
Hardware: motor.setVoltage(12.0)
    ↓
Motor spins at full speed
```

---

## How They Work Together

### 1. Creation (RobotContainer)

```java
private final IntakeSubsystem intake;

public RobotContainer() {
    switch (Constants.currentMode) {
        case REAL:
            intake = new IntakeSubsystem(new IntakeIOHardware());
            break;
        case SIM:
            intake = new IntakeSubsystem(new IntakeIOSim());
            break;
        default:
            intake = new IntakeSubsystem(new IntakeIODisabled());
            break;
    }
}
```

**One subsystem, multiple implementations!**

---

### 2. Runtime Flow

**Every 20ms**:

```
IntakeSubsystem.periodic()
    ↓
io.updateInputs(inputs)
    ↓
┌─────────────────────────────────────┐
│ If IntakeIOHardware:                │
│   - Read motor controller sensors   │
│   - Fill inputs with real data      │
│                                     │
│ If IntakeIODisabled:                │
│   - Do nothing                      │
│   - inputs stay at defaults (0)    │
└─────────────────────────────────────┘
    ↓
Logger.processInputs("Intake", inputs)
    ↓
All fields automatically logged
```

**When commanded**:

```
Subsystem.runVolts(12.0)
    ↓
io.setVoltage(12.0)
    ↓
┌─────────────────────────────────────┐
│ If IntakeIOHardware:                │
│   - motor.setVoltage(12.0)          │
│   - Real motor spins                │
│                                     │
│ If IntakeIODisabled:                │
│   - Do nothing                      │
│   - No hardware to command          │
└─────────────────────────────────────┘
```

---

## Adding a New Sensor

Let's add a color sensor to detect note color.

### Step 1: Update Interface

```java
// IntakeIO.java
@AutoLog
public static class IntakeIOInputs {
    public double velocityRadPerSec = 0.0;
    public double appliedVolts = 0.0;
    public double currentAmps = 0.0;
    public double tempCelsius = 0.0;
    public boolean hasNote = false;  // ← Add this
}
```

### Step 2: Update Hardware

```java
// IntakeIOHardware.java
public class IntakeIOHardware implements IntakeIO {
    private final CANSparkMax motor;
    private final RelativeEncoder encoder;
    private final ColorSensor colorSensor;  // ← Add this

    public IntakeIOHardware() {
        motor = new CANSparkMax(5, MotorType.kBrushless);
        encoder = motor.getEncoder();
        colorSensor = new ColorSensor(I2C.Port.kOnboard);  // ← Add this

        // ... existing config ...
    }

    @Override
    public void updateInputs(IntakeIOInputs inputs) {
        inputs.velocityRadPerSec = encoder.getVelocity() * 2.0 * Math.PI / 60.0;
        inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
        inputs.currentAmps = motor.getOutputCurrent();
        inputs.tempCelsius = motor.getMotorTemperature();
        inputs.hasNote = colorSensor.getProximity() > 100;  // ← Add this
    }

    // ... rest unchanged ...
}
```

### Step 3: Disabled Doesn't Change

```java
// IntakeIODisabled.java
public class IntakeIODisabled implements IntakeIO {
    // Still empty! Uses defaults (hasNote = false)
}
```

### Step 4: Use in Subsystem

```java
// IntakeSubsystem.java
public boolean hasNote() {
    return inputs.hasNote;
}
```

**That's it!** Sensor added with:
- ✅ Automatic logging (from @AutoLog)
- ✅ Works in all modes (defaults to false in Disabled)
- ✅ Subsystem unchanged (except new method)

---

## Design Patterns Demonstrated

### 1. Interface Segregation

```java
public interface IntakeIO {
    void updateInputs(IntakeIOInputs inputs);  // Read
    void setVoltage(double volts);             // Write
}
```

- Small, focused interface
- Only methods needed
- Easy to implement

### 2. Dependency Injection

```java
public IntakeSubsystem(IntakeIO io) {
    this.io = io;  // Caller provides implementation
}
```

- Subsystem doesn't create IO
- RobotContainer decides which implementation
- Enables testing and flexibility

### 3. Inner Classes for Data

```java
public static class IntakeIOInputs {
    public double velocityRadPerSec = 0.0;
    // ... more fields
}
```

- Groups related data
- Easy to pass as single parameter
- AdvantageKit can auto-log

### 4. Default Interface Methods

```java
public default void updateInputs(IntakeIOInputs inputs) {}
```

- Implementations can choose to override
- If not, safe default behavior
- Reduces boilerplate in Disabled

### 5. Factory Defaults Pattern

```java
motor.restoreFactoryDefaults();  // Clear old config
motor.setSmartCurrentLimit(40);  // Apply new config
motor.burnFlash();               // Save
```

- Start from known state
- Apply configuration
- Persist to hardware

---

## Common Mistakes

### Mistake 1: Logic in IO Class

**Bad**:
```java
public class IntakeIOHardware implements IntakeIO {
    @Override
    public void setVoltage(double volts) {
        // ❌ Don't add logic here!
        if (volts > 12.0) volts = 12.0;  // Limiting
        if (volts < -12.0) volts = -12.0;

        motor.setVoltage(volts);
    }
}
```

**Good**:
```java
// IOHardware: Just hardware
public class IntakeIOHardware implements IntakeIO {
    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);  // ✅ Simple pass-through
    }
}

// Subsystem: Add logic
public class IntakeSubsystem extends SubsystemBase {
    public void runVolts(double volts) {
        volts = MathUtil.clamp(volts, -12.0, 12.0);  // ✅ Logic here
        io.setVoltage(volts);
    }
}
```

### Mistake 2: Not Using default

**Bad**:
```java
public interface IntakeIO {
    void updateInputs(IntakeIOInputs inputs);  // ❌ Not default
}

// Now Disabled must implement:
public class IntakeIODisabled implements IntakeIO {
    @Override
    public void updateInputs(IntakeIOInputs inputs) {
        // Empty but required ❌
    }
}
```

**Good**:
```java
public interface IntakeIO {
    default void updateInputs(IntakeIOInputs inputs) {}  // ✅ Default
}

// Disabled can be empty:
public class IntakeIODisabled implements IntakeIO {}  // ✅
```

### Mistake 3: Forgetting @AutoLog

**Bad**:
```java
// ❌ Forgot @AutoLog
public static class IntakeIOInputs {
    public double velocityRadPerSec = 0.0;
}
```

**Result**: No automatic logging, no replay capability

**Good**:
```java
@AutoLog  // ✅ Don't forget!
public static class IntakeIOInputs {
    public double velocityRadPerSec = 0.0;
}
```

---

## Practice Exercises

### Exercise 1: Add Motor Inversion

The intake motor is spinning backwards. Add motor inversion to hardware.

<details>
<summary>Hint</summary>

Use `motor.setInverted(boolean)` in constructor.
</details>

<details>
<summary>Solution</summary>

```java
public IntakeIOHardware() {
    motor = new CANSparkMax(MOTOR_ID, MotorType.kBrushless);
    encoder = motor.getEncoder();

    motor.restoreFactoryDefaults();
    motor.setInverted(true);  // ← Add this
    motor.setSmartCurrentLimit(40);
    motor.enableVoltageCompensation(12.0);
    motor.burnFlash();
}
```
</details>

### Exercise 2: Add Position Tracking

Add a position field to track total intake rotations.

<details>
<summary>Hint</summary>

1. Add field to IntakeIOInputs
2. Read from encoder.getPosition() in updateInputs
3. Convert to radians
</details>

<details>
<summary>Solution</summary>

```java
// IntakeIO.java
@AutoLog
public static class IntakeIOInputs {
    public double velocityRadPerSec = 0.0;
    public double appliedVolts = 0.0;
    public double currentAmps = 0.0;
    public double tempCelsius = 0.0;
    public double positionRads = 0.0;  // ← Add
}

// IntakeIOHardware.java
@Override
public void updateInputs(IntakeIOInputs inputs) {
    inputs.velocityRadPerSec = encoder.getVelocity() * 2.0 * Math.PI / 60.0;
    inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
    inputs.currentAmps = motor.getOutputCurrent();
    inputs.tempCelsius = motor.getMotorTemperature();
    inputs.positionRads = encoder.getPosition() * 2.0 * Math.PI;  // ← Add
}
```
</details>

### Exercise 3: Create Simulation Implementation

Create IntakeIOSim with physics model.

<details>
<summary>Hint</summary>

Use `DCMotor` and `FlywheelSim` from wpilib.
</details>

<details>
<summary>Solution</summary>

```java
package frc.robot.subsystems.intake;

import edu.wpi.first.math.system.plant.DCMotor;
import edu.wpi.first.wpilibj.simulation.FlywheelSim;

public class IntakeIOSim implements IntakeIO {
    private final FlywheelSim sim;
    private double appliedVolts = 0.0;

    public IntakeIOSim() {
        sim = new FlywheelSim(
            DCMotor.getNEO(1),     // 1x NEO motor
            1.0,                   // No gearing
            0.004                  // MOI (kg⋅m²)
        );
    }

    @Override
    public void updateInputs(IntakeIOInputs inputs) {
        sim.update(0.02);  // 20ms timestep

        inputs.velocityRadPerSec = sim.getAngularVelocityRadPerSec();
        inputs.appliedVolts = appliedVolts;
        inputs.currentAmps = sim.getCurrentDrawAmps();
        inputs.tempCelsius = 25.0;  // Simulated temp
    }

    @Override
    public void setVoltage(double volts) {
        appliedVolts = volts;
        sim.setInputVoltage(volts);
    }
}
```
</details>

---

## Key Takeaways

### The IO Pattern Structure

```
IntakeIO (interface)
    ├─ IntakeIOInputs (data class with @AutoLog)
    ├─ updateInputs() (read sensors)
    └─ setVoltage() (command hardware)
         ↑
         │ Implemented by:
         │
    ┌────┴────┬─────────┬──────────┐
Hardware    Disabled    Sim      Replay
```

### Benefits

1. **Testing** - Run code without robot
2. **Simulation** - Physics-based testing
3. **Replay** - Reproduce bugs from logs
4. **Flexibility** - Swap hardware easily
5. **Logging** - Automatic via @AutoLog

### Best Practices

- **Interface**: Keep minimal (only needed methods)
- **Inputs**: All sensor data, public fields
- **Hardware**: Only hardware code, no logic
- **Disabled**: Usually empty
- **Subsystem**: All logic, no hardware imports

---

## What's Next?

You've completed Tour 3! You now understand:
- ✅ Why the IO pattern exists
- ✅ How to define IO interfaces
- ✅ Implementing for real hardware
- ✅ Creating disabled implementations
- ✅ Using @AutoLog for automatic logging
- ✅ How it all fits together

**Next steps**:

**Tour 4**: RobotContainer (Coming Soon) - See how IO implementations are chosen and subsystems are wired together

**Deep Dive**: [Hardware-IO Pattern](../robot-deep-dive/hardware-io-pattern.md) - Complete architectural explanation with advanced patterns

**Related learning**:
- [Module 07: Interfaces](../deep-dive/module-07-interfaces/) - Deep dive into Java interfaces
- [Subsystems in Detail](../robot-deep-dive/subsystems.md) - See IO pattern across all 6 subsystems

---

:::success Excellent Work!
You now understand one of the most important patterns in modern FRC code. This knowledge will help you read and write robot code across many teams!
:::
