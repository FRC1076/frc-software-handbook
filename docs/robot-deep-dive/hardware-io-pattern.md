---
sidebar_position: 5
---

# The Hardware-IO Pattern

Understanding Bebop's abstraction layer - how code separates hardware from logic for testing, simulation, and flexibility.

---

## What You'll Learn

Every subsystem in Bebop uses the **Hardware-IO Pattern** - a software architecture that separates:
- **What** the subsystem does (logic)
- **How** it does it (hardware)

This section reveals:
- Why this pattern exists (the problems it solves)
- How it's implemented (interfaces and classes)
- Where it appears in Bebop's code
- How to use it for new subsystems

**By the end**, you'll understand one of the most important architectural patterns in modern FRC code.

---

## The Problem: Tight Coupling

### Without Abstraction

**Traditional robot code** (before IO pattern):

```java
public class ArmSubsystem extends SubsystemBase {
    // Hardware directly in subsystem
    private final CANSparkMax motor = new CANSparkMax(6, MotorType.kBrushless);
    private final DutyCycleEncoder encoder = new DutyCycleEncoder(0);
    private final ProfiledPIDController pid = new ProfiledPIDController(...);

    public void setGoal(double angleRads) {
        pid.setGoal(angleRads);
    }

    @Override
    public void periodic() {
        // Read sensor
        double position = encoder.getAbsolutePosition();

        // Calculate control
        double output = pid.calculate(position);

        // Command hardware
        motor.setVoltage(output);

        // Log
        SmartDashboard.putNumber("Arm/Position", position);
    }
}
```

**Problems**:

1. **Can't test without hardware**
   - Need a real robot to run any code
   - Can't unit test subsystem logic
   - Can't simulate
   - Development blocked when robot unavailable

2. **Hard to swap hardware**
   - Want to change from SparkMax to TalonFX?
   - Must edit subsystem code
   - Risk breaking logic while changing hardware

3. **No replay capability**
   - Can't reproduce bugs from match
   - Can't analyze historical data
   - Must re-run on robot to debug

4. **Logging scattered**
   - SmartDashboard calls throughout code
   - Inconsistent logging
   - Hard to ensure all data captured

---

## The Solution: Hardware-IO Pattern

### The Core Idea

**Separate interface from implementation**:

```
┌─────────────────────────────────┐
│       ArmSubsystem              │  ← Logic only (PID, state)
│   (what to do)                  │
└────────────┬────────────────────┘
             │
             │ Uses interface
             ↓
┌─────────────────────────────────┐
│          ArmIO                  │  ← Interface (contract)
│   (how to do it)                │
└────────────┬────────────────────┘
             │
         Implemented by:
             │
      ┌──────┴──────┬──────────────┐
      ↓             ↓              ↓
┌──────────┐  ┌──────────┐  ┌──────────┐
│ ArmIO    │  │ ArmIO    │  │ ArmIO    │
│ Hardware │  │ Sim      │  │ Replay   │
└──────────┘  └──────────┘  └──────────┘
Real robot    Simulation    Log replay
```

**Key insight**: Subsystem talks to an **interface**, not hardware directly.

### The Three Pieces

**1. IO Interface** - Contract

```java
public interface ArmIO {
    // Inputs: Data FROM hardware
    public static class ArmIOInputs {
        public double positionRads = 0.0;
        public double velocityRadPerSec = 0.0;
        public double appliedVolts = 0.0;
        public double currentAmps = 0.0;
    }

    // Methods: Commands TO hardware
    public default void updateInputs(ArmIOInputs inputs) {}
    public default void setVoltage(double volts) {}
}
```

**2. Hardware Implementation** - Real robot

```java
public class ArmIOHardware implements ArmIO {
    private final CANSparkMax motor;
    private final DutyCycleEncoder encoder;

    public ArmIOHardware() {
        motor = new CANSparkMax(6, MotorType.kBrushless);
        encoder = new DutyCycleEncoder(0);
        // Configure hardware...
    }

    @Override
    public void updateInputs(ArmIOInputs inputs) {
        inputs.positionRads = encoder.getAbsolutePosition();
        inputs.velocityRadPerSec = encoder.getRate();
        inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
        inputs.currentAmps = motor.getOutputCurrent();
    }

    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);
    }
}
```

**3. Disabled Implementation** - Testing/simulation

```java
public class ArmIODisabled implements ArmIO {
    // No hardware - all methods use defaults (empty)
    // updateInputs() leaves inputs at 0
    // setVoltage() does nothing
}
```

**4. Subsystem** - Uses interface

```java
public class ArmSubsystem extends SubsystemBase {
    private final ArmIO io;  // Interface, not concrete class
    private final ArmIOInputsAutoLogged inputs = new ArmIOInputsAutoLogged();
    private final ProfiledPIDController pid;

    public ArmSubsystem(ArmIO io) {  // Dependency injection
        this.io = io;
        pid = new ProfiledPIDController(...);
    }

    @Override
    public void periodic() {
        // Read inputs
        io.updateInputs(inputs);
        Logger.processInputs("Arm", inputs);  // Automatic logging

        // Calculate control
        double output = pid.calculate(inputs.positionRads);

        // Command hardware
        io.setVoltage(output);
    }
}
```

---

## How It Works in Bebop

Let's trace the pattern through a real subsystem.

### Example: Arm Subsystem

**Files**:
- [`ArmIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIO.java) - Interface
- [`ArmIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java) - Real hardware
- [`ArmIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java) - Empty implementation
- [`ArmSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java) - Logic

### 1. The Interface: ArmIO

```java
package frc.robot.subsystems.arm;

import org.littletonrobotics.junction.AutoLog;

public interface ArmIO {
    @AutoLog  // AdvantageKit generates logging code
    public static class ArmIOInputs {
        public double positionRads = 0.0;
        public double velocityRadPerSec = 0.0;
        public double appliedVolts = 0.0;
        public double currentAmps = 0.0;
        public double tempCelsius = 0.0;
    }

    /** Updates the set of loggable inputs. */
    public default void updateInputs(ArmIOInputs inputs) {}

    /** Run to setpoint angle (radians) */
    public default void setVoltage(double volts) {}

    /** Configure PID values */
    public default void configurePID(double p, double i, double d) {}
}
```

**Key points**:
- **Interface** = contract that all implementations must follow
- **ArmIOInputs** = all sensor data (read-only, from hardware)
- **Methods** = all commands (write-only, to hardware)
- **`default`** = methods are optional (empty default implementation)
- **`@AutoLog`** = AdvantageKit code generation for logging

### 2. The Hardware Implementation: ArmIOHardware

```java
package frc.robot.subsystems.arm;

import com.revrobotics.CANSparkMax;
import com.revrobotics.CANSparkMaxLowLevel.MotorType;
import edu.wpi.first.wpilibj.DutyCycleEncoder;

public class ArmIOHardware implements ArmIO {
    private final CANSparkMax leader;
    private final CANSparkMax follower;
    private final DutyCycleEncoder encoder;

    private static final int LEADER_ID = 6;
    private static final int FOLLOWER_ID = 7;
    private static final int ENCODER_CHANNEL = 0;

    public ArmIOHardware() {
        // Create hardware objects
        leader = new CANSparkMax(LEADER_ID, MotorType.kBrushless);
        follower = new CANSparkMax(FOLLOWER_ID, MotorType.kBrushless);
        encoder = new DutyCycleEncoder(ENCODER_CHANNEL);

        // Configure motors
        leader.restoreFactoryDefaults();
        follower.restoreFactoryDefaults();

        follower.follow(leader);  // Follower mirrors leader

        leader.setSmartCurrentLimit(40);
        follower.setSmartCurrentLimit(40);

        leader.enableVoltageCompensation(12.0);
        follower.enableVoltageCompensation(12.0);

        leader.burnFlash();
        follower.burnFlash();

        // Configure encoder
        encoder.setDistancePerRotation(2.0 * Math.PI);  // Radians
    }

    @Override
    public void updateInputs(ArmIOInputs inputs) {
        // Read all sensors
        inputs.positionRads = encoder.getDistance();
        inputs.velocityRadPerSec = encoder.getRate();
        inputs.appliedVolts = leader.getAppliedOutput() * leader.getBusVoltage();
        inputs.currentAmps = leader.getOutputCurrent();
        inputs.tempCelsius = leader.getMotorTemperature();
    }

    @Override
    public void setVoltage(double volts) {
        leader.setVoltage(volts);
        // Follower automatically mirrors leader
    }
}
```

**This class is the ONLY place that knows**:
- Motor CAN IDs (6, 7)
- Encoder DIO channel (0)
- Motor controller type (REV SparkMax)
- Motor configuration (current limits, voltage comp)

### 3. The Disabled Implementation: ArmIODisabled

```java
package frc.robot.subsystems.arm;

public class ArmIODisabled implements ArmIO {
    // Intentionally empty
    // Uses default methods from interface
    // updateInputs() does nothing (inputs stay at 0)
    // setVoltage() does nothing
}
```

**When used**:
- Testing on a laptop (no hardware)
- Running simulator
- Deploying to a practice robot without an arm

### 4. The Subsystem: ArmSubsystem

```java
package frc.robot.subsystems.arm;

import edu.wpi.first.math.controller.ProfiledPIDController;
import edu.wpi.first.math.controller.ArmFeedforward;
import edu.wpi.first.math.trajectory.TrapezoidProfile.Constraints;
import edu.wpi.first.wpilibj2.command.SubsystemBase;
import org.littletonrobotics.junction.Logger;

public class ArmSubsystem extends SubsystemBase {
    private final ArmIO io;  // Could be Hardware, Disabled, Sim, or Replay
    private final ArmIOInputsAutoLogged inputs = new ArmIOInputsAutoLogged();

    // Control
    private final ProfiledPIDController pid;
    private final ArmFeedforward ffModel;

    // State
    private double goalAngleRads = 0.0;

    public ArmSubsystem(ArmIO io) {  // Dependency injection
        this.io = io;

        // Create controllers (pure logic, no hardware)
        pid = new ProfiledPIDController(
            8.0,  // kP
            0.0,  // kI
            0.3,  // kD
            new Constraints(3.0, 6.0)  // max vel/accel
        );

        ffModel = new ArmFeedforward(0, 0.4, 0, 0);  // kG for gravity
    }

    public void setGoal(double angleRads) {
        goalAngleRads = angleRads;
        pid.setGoal(angleRads);
    }

    @Override
    public void periodic() {
        // Step 1: Read sensors
        io.updateInputs(inputs);
        Logger.processInputs("Arm", inputs);  // Automatic logging

        // Step 2: Calculate control
        double pidOutput = pid.calculate(inputs.positionRads);
        double ffOutput = ffModel.calculate(
            pid.getSetpoint().position,
            pid.getSetpoint().velocity
        );

        double totalVolts = pidOutput + ffOutput;

        // Step 3: Command hardware
        io.setVoltage(totalVolts);

        // Step 4: Log outputs
        Logger.recordOutput("Arm/GoalRads", goalAngleRads);
        Logger.recordOutput("Arm/SetpointRads", pid.getSetpoint().position);
        Logger.recordOutput("Arm/OutputVolts", totalVolts);
    }

    public boolean atGoal() {
        return Math.abs(inputs.positionRads - goalAngleRads) < 0.05;
    }
}
```

**Key points**:
- Constructor takes **ArmIO** (interface), not a concrete type
- Subsystem **never imports** hardware classes (CANSparkMax, DutyCycleEncoder)
- All hardware interaction through `io` reference
- **Pure logic**: PID, feedforward, state management

---

## How Implementations are Chosen

### Robot Initialization

**`RobotContainer.java`** decides which implementation to use:

```java
public class RobotContainer {
    private final ArmSubsystem arm;

    public RobotContainer() {
        // Choose implementation based on runtime mode
        switch (Constants.currentMode) {
            case REAL:
                // Real robot - use hardware
                arm = new ArmSubsystem(new ArmIOHardware());
                break;

            case SIM:
                // Simulator - use physics model
                arm = new ArmSubsystem(new ArmIOSim());
                break;

            case REPLAY:
                // Log replay - use recorded data
                arm = new ArmSubsystem(new ArmIO() {});
                break;

            default:
                // Unknown/disabled - use empty
                arm = new ArmSubsystem(new ArmIODisabled());
                break;
        }
    }
}
```

**`Constants.java`** determines runtime mode:

```java
public final class Constants {
    public static final Mode currentMode = Mode.REAL;

    public enum Mode {
        /** Real robot hardware */
        REAL,

        /** Physics simulator */
        SIM,

        /** Replaying from log file */
        REPLAY
    }
}
```

**Result**: Same subsystem code works in all modes!

---

## Benefits of the Pattern

### 1. Testing Without Hardware

**Unit tests** run on developer laptops:

```java
@Test
public void testArmMovesToGoal() {
    // Create subsystem with disabled IO (no hardware needed)
    ArmSubsystem arm = new ArmSubsystem(new ArmIODisabled());

    // Set goal
    arm.setGoal(1.0);  // 1 radian

    // Simulate 50 periodic calls (1 second at 20ms loops)
    for (int i = 0; i < 50; i++) {
        arm.periodic();
    }

    // Verify logic (even without real arm moving)
    assertTrue(arm.atGoal());
}
```

**No robot required!**

### 2. Simulation

**Physics-based simulator** (ArmIOSim):

```java
public class ArmIOSim implements ArmIO {
    private final SingleJointedArmSim sim;
    private double appliedVolts = 0.0;

    public ArmIOSim() {
        sim = new SingleJointedArmSim(
            DCMotor.getNEO(2),     // 2x NEO motors
            100.0,                 // Gearing
            0.5,                   // MOI (kg⋅m²)
            0.5,                   // Arm length (m)
            -Math.PI / 2,          // Min angle
            Math.PI / 2,           // Max angle
            true                   // Simulate gravity
        );
    }

    @Override
    public void updateInputs(ArmIOInputs inputs) {
        // Update simulation
        sim.update(0.02);  // 20ms timestep

        // Read simulated sensors
        inputs.positionRads = sim.getAngleRads();
        inputs.velocityRadPerSec = sim.getVelocityRadPerSec();
        inputs.appliedVolts = appliedVolts;
        inputs.currentAmps = sim.getCurrentDrawAmps();
    }

    @Override
    public void setVoltage(double volts) {
        appliedVolts = volts;
        sim.setInputVoltage(volts);
    }
}
```

**Result**: Test PID tuning, gravity compensation, motion profiles in simulator before touching robot.

### 3. Log Replay

**AdvantageKit replay** mode:

```java
// No IO implementation needed!
// AdvantageKit populates inputs from log file

arm = new ArmSubsystem(new ArmIO() {});

// During replay:
// - updateInputs() does nothing (AdvantageKit fills inputs from log)
// - setVoltage() does nothing (outputs logged, not executed)
// - Subsystem logic runs exactly as it did during match
```

**Use cases**:
- Reproduce match bugs
- Analyze autonomous failures
- Test code changes against historical data

### 4. Hardware Flexibility

**Want to switch from SparkMax to TalonFX?**

Before (without IO pattern):
```java
// Must edit ArmSubsystem.java
// Change imports
// Change motor API calls
// Risk breaking logic
```

After (with IO pattern):
```java
// Create new ArmIOTalonFX.java
// Implement same interface
// Change one line in RobotContainer
// Subsystem logic unchanged
```

**Example: ArmIOTalonFX**

```java
public class ArmIOTalonFX implements ArmIO {
    private final TalonFX motor;  // Different hardware

    public ArmIOTalonFX() {
        motor = new TalonFX(6);
        // Configure TalonFX...
    }

    @Override
    public void updateInputs(ArmIOInputs inputs) {
        // Read TalonFX API (different from SparkMax)
        inputs.positionRads = motor.getPosition().getValue() * 2 * Math.PI;
        inputs.velocityRadPerSec = motor.getVelocity().getValue() * 2 * Math.PI;
        inputs.appliedVolts = motor.getMotorVoltage().getValue();
        inputs.currentAmps = motor.getSupplyCurrent().getValue();
    }

    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);  // Different API
    }
}
```

**In RobotContainer**:
```java
// Change this one line:
arm = new ArmSubsystem(new ArmIOTalonFX());  // Was: ArmIOHardware()

// Everything else works!
```

---

## The Pattern Across All Subsystems

Every subsystem in Bebop follows this pattern.

### Drive Subsystem

**Files**:
- `ModuleIO.java` - Interface for one swerve module
- `ModuleIOHardware.java` - Real module (drive motor, turn motor, CANcoder)
- `ModuleIOSim.java` - Simulated module (physics model)

**Module IO Interface**:
```java
public interface ModuleIO {
    @AutoLog
    public static class ModuleIOInputs {
        public double drivePositionMeters = 0.0;
        public double driveVelocityMetersPerSec = 0.0;
        public double driveAppliedVolts = 0.0;
        public double driveCurrentAmps = 0.0;

        public Rotation2d turnPosition = new Rotation2d();
        public double turnVelocityRadPerSec = 0.0;
        public double turnAppliedVolts = 0.0;
        public double turnCurrentAmps = 0.0;
    }

    public default void updateInputs(ModuleIOInputs inputs) {}
    public default void setDriveVoltage(double volts) {}
    public default void setTurnVoltage(double volts) {}
}
```

**DriveSubsystem uses 4 module IOs**:
```java
public class DriveSubsystem extends SubsystemBase {
    private final Module[] modules = new Module[4];

    public DriveSubsystem(
        ModuleIO flModuleIO,  // Interfaces
        ModuleIO frModuleIO,
        ModuleIO blModuleIO,
        ModuleIO brModuleIO
    ) {
        modules[0] = new Module(flModuleIO, 0);
        modules[1] = new Module(frModuleIO, 1);
        modules[2] = new Module(blModuleIO, 2);
        modules[3] = new Module(brModuleIO, 3);
    }
}
```

### Shooter Subsystem

**Files**:
- `ShooterIO.java`
- `ShooterIOHardware.java` (2x SparkMax)
- `ShooterIOSim.java` (flywheel physics)

**Interface**:
```java
public interface ShooterIO {
    @AutoLog
    public static class ShooterIOInputs {
        public double leftVelocityRadPerSec = 0.0;
        public double rightVelocityRadPerSec = 0.0;
        public double leftAppliedVolts = 0.0;
        public double rightAppliedVolts = 0.0;
        public double leftCurrentAmps = 0.0;
        public double rightCurrentAmps = 0.0;
    }

    public default void updateInputs(ShooterIOInputs inputs) {}
    public default void setVelocity(double leftRadPerSec, double rightRadPerSec) {}
    public default void setVoltage(double leftVolts, double rightVolts) {}
}
```

### Intake, Index, LED Subsystems

All follow the same pattern:
- `{Subsystem}IO.java` - Interface
- `{Subsystem}IOHardware.java` - Real hardware
- `{Subsystem}IODisabled.java` - Empty (or Sim)
- `{Subsystem}Subsystem.java` - Logic

**Consistency makes code predictable**:
- Know where to find hardware config (IOHardware)
- Know where to find logic (Subsystem)
- Know how to test (use IODisabled)

---

## AdvantageKit Integration

The IO pattern is designed to work with **AdvantageKit** logging framework.

### AutoLog Annotation

```java
@AutoLog
public static class ArmIOInputs {
    public double positionRads = 0.0;
    public double velocityRadPerSec = 0.0;
    public double appliedVolts = 0.0;
    public double currentAmps = 0.0;
}
```

**What `@AutoLog` does**:
- Generates `ArmIOInputsAutoLogged` class
- Automatically implements logging methods
- Handles serialization to log file
- Enables replay functionality

**Generated code** (simplified):
```java
public class ArmIOInputsAutoLogged extends ArmIOInputs {
    public void toLog(LogTable table) {
        table.put("positionRads", positionRads);
        table.put("velocityRadPerSec", velocityRadPerSec);
        table.put("appliedVolts", appliedVolts);
        table.put("currentAmps", currentAmps);
    }

    public void fromLog(LogTable table) {
        positionRads = table.get("positionRads", 0.0);
        velocityRadPerSec = table.get("velocityRadPerSec", 0.0);
        appliedVolts = table.get("appliedVolts", 0.0);
        currentAmps = table.get("currentAmps", 0.0);
    }
}
```

### Logger.processInputs()

```java
@Override
public void periodic() {
    io.updateInputs(inputs);
    Logger.processInputs("Arm", inputs);  // Automatic logging
    // ...
}
```

**What happens**:
1. `io.updateInputs(inputs)` fills inputs struct
2. `Logger.processInputs()` writes inputs to log
3. All fields logged automatically (no manual calls)
4. Data available in AdvantageScope

### Replay Mode

**When replaying a log**:

```java
// Robot code runs normally
io.updateInputs(inputs);  // Does nothing in replay
Logger.processInputs("Arm", inputs);  // Loads from log instead

// inputs now contains historical data!
double pastPosition = inputs.positionRads;  // From log file
```

**Subsystem logic executes with historical inputs**:
- Can step through code line-by-line
- Can add new logging
- Can test code changes
- Can reproduce bugs

---

## Creating a New IO Implementation

Step-by-step guide to adding a new subsystem.

### Step 1: Define the Interface

**`ClimberIO.java`**:
```java
package frc.robot.subsystems.climber;

import org.littletonrobotics.junction.AutoLog;

public interface ClimberIO {
    @AutoLog
    public static class ClimberIOInputs {
        public double positionMeters = 0.0;
        public double velocityMetersPerSec = 0.0;
        public double appliedVolts = 0.0;
        public double currentAmps = 0.0;
    }

    /** Updates the set of loggable inputs */
    public default void updateInputs(ClimberIOInputs inputs) {}

    /** Run climber at voltage */
    public default void setVoltage(double volts) {}

    /** Set position setpoint (meters) */
    public default void setPosition(double positionMeters) {}
}
```

**Design decisions**:
- **Inputs**: All sensor data (read from hardware)
- **Methods**: All commands (write to hardware)
- **Units**: Consistent (meters, rad/s, volts, amps)

### Step 2: Implement Hardware

**`ClimberIOHardware.java`**:
```java
package frc.robot.subsystems.climber;

import com.revrobotics.CANSparkMax;
import com.revrobotics.CANSparkMaxLowLevel.MotorType;
import com.revrobotics.RelativeEncoder;

public class ClimberIOHardware implements ClimberIO {
    private final CANSparkMax motor;
    private final RelativeEncoder encoder;

    private static final int MOTOR_ID = 10;
    private static final double SPOOL_CIRCUMFERENCE_METERS = 0.05;  // 5cm

    public ClimberIOHardware() {
        motor = new CANSparkMax(MOTOR_ID, MotorType.kBrushless);

        motor.restoreFactoryDefaults();
        motor.setSmartCurrentLimit(40);
        motor.enableVoltageCompensation(12.0);

        encoder = motor.getEncoder();
        encoder.setPositionConversionFactor(SPOOL_CIRCUMFERENCE_METERS);
        encoder.setVelocityConversionFactor(SPOOL_CIRCUMFERENCE_METERS / 60.0);

        motor.burnFlash();
    }

    @Override
    public void updateInputs(ClimberIOInputs inputs) {
        inputs.positionMeters = encoder.getPosition();
        inputs.velocityMetersPerSec = encoder.getVelocity();
        inputs.appliedVolts = motor.getAppliedOutput() * motor.getBusVoltage();
        inputs.currentAmps = motor.getOutputCurrent();
    }

    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);
    }

    @Override
    public void setPosition(double positionMeters) {
        // Use built-in position control
        motor.getPIDController().setReference(
            positionMeters,
            ControlType.kPosition
        );
    }
}
```

### Step 3: Implement Disabled

**`ClimberIODisabled.java`**:
```java
package frc.robot.subsystems.climber;

public class ClimberIODisabled implements ClimberIO {
    // Empty - uses default methods
}
```

### Step 4: Create Subsystem

**`ClimberSubsystem.java`**:
```java
package frc.robot.subsystems.climber;

import edu.wpi.first.wpilibj2.command.SubsystemBase;
import org.littletonrobotics.junction.Logger;

public class ClimberSubsystem extends SubsystemBase {
    private final ClimberIO io;
    private final ClimberIOInputsAutoLogged inputs = new ClimberIOInputsAutoLogged();

    public ClimberSubsystem(ClimberIO io) {
        this.io = io;
    }

    @Override
    public void periodic() {
        io.updateInputs(inputs);
        Logger.processInputs("Climber", inputs);
    }

    public void runVolts(double volts) {
        io.setVoltage(volts);
    }

    public void setPosition(double meters) {
        io.setPosition(meters);
    }

    public double getPosition() {
        return inputs.positionMeters;
    }

    public boolean atPosition(double targetMeters) {
        return Math.abs(inputs.positionMeters - targetMeters) < 0.01;
    }
}
```

### Step 5: Add to RobotContainer

**`RobotContainer.java`**:
```java
public class RobotContainer {
    private final ClimberSubsystem climber;

    public RobotContainer() {
        switch (Constants.currentMode) {
            case REAL:
                climber = new ClimberSubsystem(new ClimberIOHardware());
                break;
            case SIM:
                climber = new ClimberSubsystem(new ClimberIOSim());
                break;
            default:
                climber = new ClimberSubsystem(new ClimberIODisabled());
                break;
        }
    }
}
```

**Done!** Subsystem works in all modes.

---

## Advanced Patterns

### Multiple Hardware Implementations

**Problem**: Team has two practice robots with different hardware.

**Solution**: Multiple hardware implementations

```java
// Practice robot #1 - SparkMax
public class ArmIOSparkMax implements ArmIO { ... }

// Practice robot #2 - TalonFX
public class ArmIOTalonFX implements ArmIO { ... }

// Competition robot - SparkMax with absolute encoder
public class ArmIOCompetition implements ArmIO { ... }

// RobotContainer chooses:
switch (RobotIdentity.getCurrentRobot()) {
    case PRACTICE_BOT_1:
        arm = new ArmSubsystem(new ArmIOSparkMax());
        break;
    case PRACTICE_BOT_2:
        arm = new ArmSubsystem(new ArmIOTalonFX());
        break;
    case COMPETITION:
        arm = new ArmSubsystem(new ArmIOCompetition());
        break;
}
```

### Sensor Fusion

**Problem**: Multiple sensors measure the same thing (redundancy).

**Solution**: Inputs include all sensors, subsystem fuses

```java
public static class DriveIOInputs {
    // Primary odometry
    public double[] modulePositionsMeters = new double[4];
    public Rotation2d gyroYaw = new Rotation2d();

    // Vision odometry (optional)
    public Pose2d visionPose = new Pose2d();
    public double visionTimestamp = 0.0;
    public boolean visionValid = false;
}

// DriveSubsystem fuses both:
@Override
public void periodic() {
    io.updateInputs(inputs);

    // Update odometry with wheel data
    poseEstimator.update(inputs.gyroYaw, inputs.modulePositionsMeters);

    // Add vision measurement if valid
    if (inputs.visionValid) {
        poseEstimator.addVisionMeasurement(
            inputs.visionPose,
            inputs.visionTimestamp
        );
    }
}
```

### Output Logging

**Pattern**: Log not just inputs, but also outputs (commands sent to hardware).

```java
@Override
public void periodic() {
    io.updateInputs(inputs);
    Logger.processInputs("Arm", inputs);

    double output = pid.calculate(inputs.positionRads);
    io.setVoltage(output);

    // Log output
    Logger.recordOutput("Arm/CommandedVolts", output);
}
```

**Why**: Replay can verify outputs matched inputs (detect code changes).

---

## Common Mistakes

### Mistake 1: Logic in IO Class

**Bad**:
```java
public class ArmIOHardware implements ArmIO {
    private final ProfiledPIDController pid;  // ❌ Control logic

    @Override
    public void setAngle(double angleRads) {
        double output = pid.calculate(encoder.getPosition(), angleRads);
        motor.setVoltage(output);
    }
}
```

**Problem**: Can't test PID logic without hardware.

**Good**:
```java
// IO: Only hardware interaction
public class ArmIOHardware implements ArmIO {
    @Override
    public void setVoltage(double volts) {
        motor.setVoltage(volts);  // ✅ Just pass through
    }
}

// Subsystem: All logic
public class ArmSubsystem extends SubsystemBase {
    private final ProfiledPIDController pid;  // ✅ Logic here

    @Override
    public void periodic() {
        double output = pid.calculate(inputs.positionRads);
        io.setVoltage(output);
    }
}
```

### Mistake 2: Subsystem Imports Hardware Classes

**Bad**:
```java
import com.revrobotics.CANSparkMax;  // ❌

public class ArmSubsystem extends SubsystemBase {
    private final ArmIO io;

    // Now subsystem knows about SparkMax (defeats purpose!)
}
```

**Good**:
```java
// No hardware imports in subsystem
public class ArmSubsystem extends SubsystemBase {
    private final ArmIO io;  // ✅ Only interface
}
```

**How to check**: Search subsystem file for `import com.revrobotics` or `import com.ctre` - should find nothing.

### Mistake 3: Calling IO Methods Outside periodic()

**Bad**:
```java
public Command extend() {
    return run(() -> {
        io.setVoltage(12.0);  // ❌ Direct IO call in command
    });
}
```

**Problem**: Bypasses logging, hard to replay.

**Good**:
```java
private double commandedVolts = 0.0;  // State variable

public Command extend() {
    return run(() -> {
        commandedVolts = 12.0;  // ✅ Set state
    });
}

@Override
public void periodic() {
    io.updateInputs(inputs);
    Logger.processInputs("Arm", inputs);

    io.setVoltage(commandedVolts);  // ✅ IO called in periodic
    Logger.recordOutput("Arm/CommandedVolts", commandedVolts);
}
```

### Mistake 4: Forgetting `default` on Interface Methods

**Bad**:
```java
public interface ArmIO {
    public void setVoltage(double volts);  // ❌ Not default
}

// Now ALL implementations must override (even Disabled)
public class ArmIODisabled implements ArmIO {
    @Override
    public void setVoltage(double volts) {
        // Must write empty method
    }
}
```

**Good**:
```java
public interface ArmIO {
    public default void setVoltage(double volts) {}  // ✅ Default
}

// Disabled can be completely empty
public class ArmIODisabled implements ArmIO {}
```

---

## Key Takeaways

### Why This Pattern Matters

1. **Separation of Concerns**
   - Logic in subsystem (testable)
   - Hardware in IO (swappable)
   - Clear boundaries

2. **Testability**
   - Unit tests without robot
   - Simulation with physics
   - Replay from logs

3. **Flexibility**
   - Swap hardware implementations
   - Support multiple robots
   - Gradual migration

4. **Logging**
   - Automatic via AdvantageKit
   - Comprehensive data capture
   - Replay capability

### The IO Pattern Structure

```
Interface
    ├─ Inputs (sensor data)
    └─ Methods (commands)
         ↑
         │ Implemented by:
         │
    ┌────┴────┬─────────┬─────────┐
    │         │         │         │
Hardware    Sim     Replay    Disabled

Subsystem uses interface only
```

### Design Checklist

When creating a new subsystem:

- [ ] Create IO interface with `@AutoLog` inputs
- [ ] Add `default` to all interface methods
- [ ] Implement IOHardware with real hardware
- [ ] Implement IODisabled (usually empty)
- [ ] Subsystem constructor takes IO interface
- [ ] Call `updateInputs()` in `periodic()`
- [ ] Call `Logger.processInputs()` after update
- [ ] All IO calls inside `periodic()` only
- [ ] No hardware imports in subsystem
- [ ] Choose implementation in RobotContainer

---

## What's Next?

You now understand the architectural foundation of Bebop's code.

**You've learned**:
- ✅ Why the IO pattern exists (separation, testing, flexibility)
- ✅ How it's structured (interface, hardware, disabled, subsystem)
- ✅ Where it appears (all subsystems use it)
- ✅ How to create new IO implementations
- ✅ Common mistakes to avoid

**This pattern enables**:
- Development without robot access
- Simulation for testing
- Log replay for debugging
- Hardware changes without code rewrites

**Continue exploring**:
- **[Subsystems in Detail](./subsystems.md)** - See IO pattern in action across all 6 subsystems
- **[The Scoring Mechanism](./scoring-mechanism.md)** - See how subsystems coordinate through interfaces
- **[State Machine & Superstructure](./state-machine.md)** - High-level coordination built on IO abstraction

---

:::tip Practice Exercise

Try to answer:

1. **Design question**: You want to add a temperature sensor to the arm. Where do you add it?

2. **Testing question**: How would you unit test that the arm stops at its goal position?

3. **Architecture question**: Why does ArmIOInputs use primitive types (double) instead of WPILib types (Rotation2d)?

4. **Replay question**: During log replay, what happens when `io.setVoltage(5.0)` is called?

:::

<details>
<summary>Answers</summary>

1. **Temperature sensor addition**:
   ```java
   // Step 1: Add to interface inputs
   @AutoLog
   public static class ArmIOInputs {
       public double positionRads = 0.0;
       public double tempCelsius = 0.0;  // ← Add here
   }

   // Step 2: Read in hardware
   @Override
   public void updateInputs(ArmIOInputs inputs) {
       inputs.tempCelsius = motor.getMotorTemperature();  // ← Read
   }

   // Step 3: Use in subsystem
   @Override
   public void periodic() {
       io.updateInputs(inputs);
       if (inputs.tempCelsius > 60) {
           // Reduce power or alert
       }
   }
   ```

2. **Unit test for goal position**:
   ```java
   @Test
   public void armStopsAtGoal() {
       // Use disabled IO (no hardware)
       ArmSubsystem arm = new ArmSubsystem(new ArmIODisabled());

       arm.setGoal(0.5);  // 0.5 radians

       // Simulate many periodic calls
       for (int i = 0; i < 100; i++) {
           arm.periodic();
       }

       // Check atGoal() returns true
       assertTrue(arm.atGoal());
   }
   ```
   Note: With disabled IO, position stays at 0, so this test would fail. To properly test, you'd need a mock IO that simulates position changes, or use ArmIOSim.

3. **Why primitive types**:
   - **Simplicity**: Easier to log (single value, not object)
   - **Replay**: Primitive types serialize/deserialize easily
   - **Performance**: No object allocation each loop
   - **Clarity**: Units in variable name (positionRads, velocityRadPerSec)
   - Rotation2d can be created in subsystem if needed: `new Rotation2d(inputs.positionRads)`

4. **Replay behavior**:
   - `io.setVoltage(5.0)` does **nothing** (method is empty or no-op)
   - Voltage **is logged** by subsystem: `Logger.recordOutput("Arm/Voltage", 5.0)`
   - During replay, can verify outputs matched historical inputs
   - Can detect if code changes would produce different outputs
   - The motor doesn't actually receive voltage (replay is read-only)

</details>

---

:::success Congratulations!
You've completed the Understanding Bebop section. You now know:
- How each subsystem works (hardware and code)
- How subsystems coordinate (state machine)
- How the robot moves (swerve drive)
- How scoring happens (complete cycle)
- How code abstracts hardware (IO pattern)

You're ready to read and understand real FRC robot code!
:::
