---
sidebar_position: 4
---

# Concept Index

A reverse index for finding Java concepts in the [2025-Bebop robot code](https://github.com/frc1076/2025-Bebop). Search by concept to find real examples in the codebase.

:::tip How to Use This Index
Use Ctrl+F / Cmd+F to search for a Java concept (like "lambda" or "enum"), then click the links to see real examples in robot code.
:::

---

## Core Object-Oriented Programming

### Classes

Every file demonstrates classes. Start with these simple examples:

**Beginner**:
- [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) - Simple sensor wrapper class

**Intermediate**:
- [`MathHelpers.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/utils/MathHelpers.java#L7-L33) - Utility class pattern

---

### Interfaces

Interfaces are everywhere in FRC code, especially in the IO pattern.

**Interface Definitions** (define the contract):
- [`ArmIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIO.java#L9-L29) ⭐⭐ Intermediate
- [`IndexIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIO.java#L9-L21) ⭐⭐ Intermediate
- [`IntakeIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIO.java#L9-L24) ⭐⭐ Intermediate
- [`ShooterIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIO.java#L9-L31) ⭐⭐ Intermediate
- [`ModuleIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIO.java#L15-L49) ⭐⭐⭐⭐⭐ Expert

**Interface Implementations** (implement the contract):

*Disabled Implementations* (⭐ Beginner - perfect for learning):
- [`ArmIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java#L7-L19)
- [`IndexIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIODisabled.java#L7-L19)
- [`IntakeIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIODisabled.java#L7-L19)
- [`ShooterIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIODisabled.java#L7-L22)

*Hardware Implementations* (⭐⭐⭐ Advanced):
- [`ArmIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java#L19-L60)
- [`IndexIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIOHardware.java#L16-L42)
- [`IntakeIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java#L16-L42)
- [`ShooterIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIOHardware.java#L18-L60)
- [`ModuleIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java#L41-L120) ⭐⭐⭐⭐⭐ Expert
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ Expert

---

### Inheritance (extends)

Classes that extend base classes to gain functionality.

**Subsystems extending SubsystemBase**:
- [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) ⭐⭐ Intermediate
- [`IntakeSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java#L13-L44) ⭐⭐ Intermediate
- [`ArmSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java#L22-L70) ⭐⭐⭐ Advanced
- [`ShooterSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterSubsystem.java#L17-L65) ⭐⭐⭐ Advanced
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ Expert

**Robot class**:
- [`Robot.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Robot.java#L31-L143) ⭐⭐⭐⭐ Very Advanced - extends LoggedRobot

---

### Constructors

**Simple constructors**:
- [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) ⭐ Beginner
- [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) ⭐⭐ Intermediate

**Complex constructors**:
- All *Subsystem.java files
- All *IOHardware.java files

---

## Functional Programming

### Lambda Expressions

Lambda expressions (`() -> ...`) are used extensively for commands and callbacks.

**Beginner examples**:
- [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) - Simple `() -> !sensor.get()` lambda

**Intermediate examples**:
- [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) - `() -> setVoltage(volts)` in commands
- [`IntakeSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java#L13-L44) - Command factory lambdas

**Advanced examples**:
- [`RobotContainer.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/RobotContainer.java#L61-L130) ⭐⭐⭐⭐ - Lambdas everywhere for button bindings
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ - Lambdas with Logger callbacks
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ - Lambdas in streams

---

### Functional Interfaces

Interfaces with a single abstract method, often used with lambdas.

**BooleanSupplier**:
- [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) ⭐ Beginner - Returns BooleanSupplier

**DoubleSupplier**:
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ - Command parameters

---

### Method References (::)

The `::` operator creates references to methods.

**Examples**:
- [`Main.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Main.java#L14-L25) ⭐⭐ Intermediate - `Robot::new`
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ - `drive::driveCLFO`

---

## Data Structures

### Arrays

Fixed-size collections.

**Examples**:
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ - `Module[] modules = new Module[4]`, `SwerveModulePosition[]`, `SwerveModuleState[]`
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ - Array processing with `.toArray()`

---

### Collections (ArrayList)

Dynamic-size lists.

**Examples**:
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ - `ArrayList<Double>` and `ArrayList<Long>` for buffering

---

### Collections (Queue)

First-in-first-out data structures, especially for thread-safe operations.

**Examples**:
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ - `ConcurrentLinkedQueue<Double>` and `ConcurrentLinkedQueue<Long>` for thread-safe odometry data

---

## Special Java Features

### Enums

Type-safe constants with fields and methods.

**Examples**:
- [`Constants.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L10-L150) ⭐⭐⭐ Advanced - Multiple enums:
  - `RobotMode` (REAL, SIM, REPLAY)
  - `MechanismState` (with arm angles, shooter speeds, intake voltages)
  - `LEDState` (visual indicator states)
  - `ModuleConfig` (swerve module identities)
  - `SecondaryControllerStates` (controller mappings)

---

### Inner Classes

Classes defined inside other classes.

**Inputs inner classes** (in IO interfaces):
- [`ArmIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIO.java#L9-L29) ⭐⭐ - `ArmIOInputs`
- [`IndexIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIO.java#L9-L21) ⭐⭐ - `IndexIOInputs`
- All other *IO.java files

**Nested static classes**:
- [`Constants.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L10-L150) ⭐⭐⭐ - ~15 nested classes for organizing constants (OIConstants, SystemConstants, IntakeConstants, ArmConstants, etc.)
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ - `DriveCommandFactory` inner class

---

### Default Methods

Interface methods with default implementations.

**Examples**:
- [`ArmIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIO.java#L9-L29) ⭐⭐ Intermediate
- [`IndexIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIO.java#L9-L21) ⭐⭐ Intermediate
- [`IntakeIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIO.java#L9-L24) ⭐⭐ Intermediate
- [`ShooterIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIO.java#L9-L31) ⭐⭐ Intermediate

---

### Generics

Type parameters like `<T>`, `<K, V>`.

**Examples**:
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ - `StatusSignal<Angle>`, `StatusSignal<AngularVelocity>`, `ConcurrentLinkedQueue<Double>`, `ArrayList<Long>`

---

### Annotations

Metadata markers like `@Override`.

**@Override**:
- Almost every file uses `@Override` for interface implementations and method overriding
- Start with [`ArmIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java#L7-L19) ⭐ Beginner

---

## Static Members

### Static Methods

Methods that belong to the class, not instances.

**Utility class pattern**:
- [`MathHelpers.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/utils/MathHelpers.java#L7-L33) ⭐⭐ Intermediate - All static helper methods

**Main method**:
- [`Main.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Main.java#L14-L25) ⭐⭐ Intermediate - `public static void main(String[] args)`

---

### Static Final Fields

Constants that never change.

**Examples**:
- [`Constants.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L10-L150) ⭐⭐⭐ Advanced - Hundreds of static final values for configuration

---

## FRC-Specific Patterns

### Command Factories

Methods that create and return Command objects.

**Examples**:
- [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) ⭐⭐ Intermediate - `runVolts()`
- [`IntakeSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java#L13-L44) ⭐⭐ Intermediate
- [`ArmSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java#L22-L70) ⭐⭐⭐ Advanced
- [`ShooterSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterSubsystem.java#L17-L65) ⭐⭐⭐ Advanced
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ Expert - Complex factory class

---

### Robot Lifecycle

Understanding how robot programs flow through init and periodic methods.

**Example**:
- [`Robot.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Robot.java#L31-L143) ⭐⭐⭐⭐ Very Advanced - Shows robotInit, autonomousInit, teleopInit, periodic methods

---

### Subsystem Composition

How RobotContainer creates and wires all subsystems together.

**Example**:
- [`RobotContainer.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/RobotContainer.java#L61-L130) ⭐⭐⭐⭐ Very Advanced - Creates all subsystems, binds buttons, configures auto

---

## Advanced Topics

### Threading

Concurrent programming for odometry and sensor data.

**Examples**:
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ Expert - Odometry thread integration

---

### Hardware APIs

Motor controller and sensor APIs from REV Robotics and CTRE.

**REV Robotics Spark Max** (most subsystems):
- [`ArmIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java#L19-L60) ⭐⭐⭐ Advanced - Spark Max motors, PID control
- [`IndexIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIOHardware.java#L16-L42) ⭐⭐⭐ Advanced - Spark Max configuration
- [`IntakeIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java#L16-L42) ⭐⭐⭐ Advanced - Simple Spark Max control
- [`ShooterIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIOHardware.java#L18-L60) ⭐⭐⭐ Advanced - Dual Spark Max motors

**REV Spark Max + CTRE CANcoder** (swerve drive):
- [`ModuleIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java#L41-L120) ⭐⭐⭐⭐⭐ Expert - REV motors + CTRE absolute encoder

**CTRE Pigeon2** (gyroscope):
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) ⭐⭐⭐⭐⭐ Expert - CTRE Pigeon2 gyro with threading

---

### Kinematics & Odometry

Mathematical systems for robot positioning and movement.

**Examples**:
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) ⭐⭐⭐⭐⭐ Expert - SwerveDriveKinematics, SwerveDrivePoseEstimator

---

## Quick Lookup Tables

### By Learning Path

| I Want to Learn... | Start Here | Difficulty |
|-------------------|-----------|-----------|
| **Interfaces** | [ArmIODisabled.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java#L7-L19) | ⭐ Beginner |
| **Lambdas** | [BeamBreak.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) | ⭐ Beginner |
| **Enums** | [Constants.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L10-L150) | ⭐⭐⭐ Advanced |
| **Arrays** | [DriveSubsystem.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) | ⭐⭐⭐⭐⭐ Expert |
| **Collections** | [GyroIOPigeon.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) | ⭐⭐⭐⭐⭐ Expert |
| **Command Factories** | [IndexSubsystem.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) | ⭐⭐ Intermediate |
| **Static Methods** | [MathHelpers.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/utils/MathHelpers.java#L7-L33) | ⭐⭐ Intermediate |

### By File Complexity

| Complexity | Concept Count | Best For |
|-----------|--------------|----------|
| ⭐ Beginner | 1-3 concepts | First-time code readers |
| ⭐⭐ Intermediate | 3-5 concepts | After Quick Start track |
| ⭐⭐⭐ Advanced | 5-7 concepts | After high-priority modules |
| ⭐⭐⭐⭐ Very Advanced | 7-10 concepts | Experienced students |
| ⭐⭐⭐⭐⭐ Expert | 10+ concepts | Advanced programmers |

---

## Related Resources

- **[File Index](./file-index.md)** - Browse all files by complexity
- **[Module 07: Interfaces](../deep-dive/module-07-interfaces/)** - Deep dive into interfaces and IO pattern
- **[Module 08: Arrays & Collections](../deep-dive/module-08-arrays-collections/)** - Arrays, ArrayList, HashMap, Queue
- **[Module 09: Enums](../deep-dive/module-09-enums/)** - Type-safe constants and state machines
- **[Module 10: Lambda Expressions](../deep-dive/module-10-lambdas/)** - Functional programming in Java

---

:::success Found What You Need?
Click any GitHub link to view the file with syntax highlighting. Use these examples as reference when writing your own robot code!
:::
