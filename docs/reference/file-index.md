---
sidebar_position: 3
---

# File Index

A complete index of all Java files from the [2025-Bebop robot code](https://github.com/frc1076/2025-Bebop), organized by complexity with concept tags.

Use this index to:
- Find good examples of specific concepts
- Choose files to read based on your skill level
- Understand the codebase structure

:::tip How to Use This Index
Start with **Beginner** files to practice reading, then progress to **Intermediate** and **Advanced** files as you learn more concepts.
:::

---

## Beginner Files

Perfect for students who just completed the Quick Start track.

### ArmIODisabled.java
**Path**: [`src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java#L7-L19)

**Complexity**: ⭐ Beginner

**Concepts**: Interfaces, Methods, Instance Variables, @Override

**What to learn**:
- Simple interface implementation
- Instance variable usage
- Empty method implementations
- The disabled IO pattern

---

### IndexIODisabled.java
**Path**: [`src/main/java/frc/robot/subsystems/index/IndexIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIODisabled.java#L7-L19)

**Complexity**: ⭐ Beginner

**Concepts**: Interfaces, Empty Methods

**What to learn**:
- Another disabled IO implementation
- Consistent pattern across subsystems
- Why disabled implementations exist

---

### IntakeIODisabled.java
**Path**: [`src/main/java/frc/robot/subsystems/intake/IntakeIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIODisabled.java#L7-L19)

**Complexity**: ⭐ Beginner

**Concepts**: Interfaces, Implementation Pattern

**What to learn**:
- Third example of disabled IO pattern
- Recognizing the consistent structure

---

### ShooterIODisabled.java
**Path**: [`src/main/java/frc/robot/subsystems/shooter/ShooterIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIODisabled.java#L7-L22)

**Complexity**: ⭐ Beginner

**Concepts**: Interfaces, Dual Motor Implementation, Multiple Instance Variables

**What to learn**:
- Disabled implementation for dual-motor subsystem
- Managing two motors (left/right)
- Empty method pattern

---

### BeamBreak.java
**Path**: [`src/main/java/lib/hardware/BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30)

**Complexity**: ⭐ Beginner

**Concepts**: Classes, Constructors, Lambda Expressions (preview), Functional Interfaces

**What to learn**:
- Simple sensor wrapper class
- Constructor with parameter
- Returning a BooleanSupplier

---

## Intermediate Files

For students who've completed some Deep Dive modules.

### IndexSubsystem.java
**Path**: [`src/main/java/frc/robot/subsystems/index/IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Inheritance, Lambdas, Command Factories, Private Fields

**What to learn**:
- Complete subsystem structure
- Command factory methods
- Lambda expressions in commands
- IO pattern usage

---

### IntakeSubsystem.java
**Path**: [`src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java#L13-L44)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Subsystem Base, Command Factories, Lambdas

**What to learn**:
- Similar structure to IndexSubsystem
- Multiple command factories
- Using lambdas for commands

---

### ArmIO.java
**Path**: [`src/main/java/frc/robot/subsystems/arm/ArmIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIO.java#L9-L29)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Interfaces, Inner Classes, Default Methods

**What to learn**:
- IO interface definition
- ArmIOInputs inner class
- Default method implementations

---

### IndexIO.java
**Path**: [`src/main/java/frc/robot/subsystems/index/IndexIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIO.java#L9-L21)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Interfaces, Logging Pattern

**What to learn**:
- IO interface structure
- Inner class for inputs
- AdvantageKit logging pattern

---

### IntakeIO.java
**Path**: [`src/main/java/frc/robot/subsystems/intake/IntakeIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIO.java#L9-L24)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Interfaces, Default Methods

**What to learn**:
- Another IO interface example
- Consistent pattern recognition

---

### ShooterIO.java
**Path**: [`src/main/java/frc/robot/subsystems/shooter/ShooterIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIO.java#L9-L31)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Interfaces, Multiple Motor Pattern

**What to learn**:
- IO for multi-motor subsystem
- More complex inputs structure

---

### Main.java
**Path**: [`src/main/java/frc/robot/Main.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Main.java#L14-L25)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Static Methods, Method References

**What to learn**:
- Program entry point
- Static main method
- `Robot::new` method reference

---

### MathHelpers.java
**Path**: [`src/main/java/lib/utils/MathHelpers.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/utils/MathHelpers.java#L7-L33)

**Complexity**: ⭐⭐ Intermediate

**Concepts**: Static Methods, Utility Class

**What to learn**:
- Utility class pattern
- Static helper methods
- Math operations

---

## Advanced Files

For students comfortable with all high-priority modules.

### ArmIOHardware.java
**Path**: [`src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java#L19-L60)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: Hardware Control, REV Robotics Spark Max API, Feedback Control

**What to learn**:
- REV Spark Max motor controller configuration
- PID control setup
- Absolute encoder (DutyCycleEncoder) reading
- Complete IO implementation

---

### IndexIOHardware.java
**Path**: [`src/main/java/frc/robot/subsystems/index/IndexIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIOHardware.java#L16-L42)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: REV Spark Max API, Motor Configuration

**What to learn**:
- Configuring REV Spark Max motors
- Voltage control and current limiting
- Reading motor output and current

---

### IntakeIOHardware.java
**Path**: [`src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java#L16-L42)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: REV Spark Max API, Motor Control, Configuration

**What to learn**:
- Simple REV Spark Max motor control
- Voltage control
- Smart current limiting

---

### ShooterIOHardware.java
**Path**: [`src/main/java/frc/robot/subsystems/shooter/ShooterIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIOHardware.java#L18-L60)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: REV Spark Max API, Dual Motor Control, Velocity Control

**What to learn**:
- Controlling dual Spark Max motors
- Velocity PID control
- Synchronized motor operation
- Encoder velocity reading

---

### ArmSubsystem.java
**Path**: [`src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java#L22-L70)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: Complete Subsystem, Commands, State Management

**What to learn**:
- Full subsystem implementation
- Multiple command factories
- State management
- Combining concepts

---

### ShooterSubsystem.java
**Path**: [`src/main/java/frc/robot/subsystems/shooter/ShooterSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterSubsystem.java#L17-L65)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: Dual Motor Subsystem, Velocity Control

**What to learn**:
- Managing two motors together
- Velocity control commands
- Speed checking logic

---

### RobotContainer.java
**Path**: [`src/main/java/frc/robot/RobotContainer.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/RobotContainer.java#L61-L130)

**Complexity**: ⭐⭐⭐⭐ Very Advanced

**Concepts**: Composition, Lambdas, Controller Bindings, Command Composition

**What to learn**:
- Creating all subsystems
- Controller button bindings
- Lambda expressions everywhere
- Autonomous command selection
- How everything connects

---

### Robot.java
**Path**: [`src/main/java/frc/robot/Robot.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Robot.java#L31-L143)

**Complexity**: ⭐⭐⭐⭐ Very Advanced

**Concepts**: Inheritance, Robot Lifecycle, Overriding

**What to learn**:
- extends LoggedRobot
- Robot lifecycle methods
- Periodic vs init methods
- How the robot program flows

---

### Constants.java
**Path**: [`src/main/java/frc/robot/Constants.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L10-L150)

**Complexity**: ⭐⭐⭐ Advanced

**Concepts**: Enums, Static Finals, Nested Static Classes, Configuration

**What to learn**:
- Multiple enums (RobotMode, MechanismState, LEDState, ModuleConfig)
- Nested static classes for organization
- Static configuration values
- Hardware IDs and PID tuning

---

## Expert Files

Extremely complex - for advanced students only.

### ModuleIO.java
**Path**: [`src/main/java/frc/robot/subsystems/drive/ModuleIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIO.java#L15-L49)

**Complexity**: ⭐⭐⭐⭐⭐ Expert

**Concepts**: Complex Interfaces, Multiple Motors, Advanced Inputs

**What to learn**:
- Swerve module IO interface
- Dual motor control (drive + turn)
- Complex input structure
- Advanced configuration methods

---

### ModuleIOHardware.java
**Path**: [`src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java#L41-L120)

**Complexity**: ⭐⭐⭐⭐⭐ Expert

**Concepts**: Swerve Module Control, REV Spark Max + CTRE CANcoder, Dual Motor Coordination, ConcurrentLinkedQueue, ArrayList

**What to learn**:
- Controlling swerve modules (REV Spark Max motors)
- Drive + turn motor coordination
- CTRE CANcoder for absolute position
- Odometry data buffering with queues
- Complex hardware configuration

---

### DriveSubsystem.java
**Path**: [`src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120)

**Complexity**: ⭐⭐⭐⭐⭐ Expert

**Concepts**: Arrays, Kinematics, Odometry, Complex Math

**What to learn**:
- Array of modules
- Swerve kinematics
- Odometry updates
- Field-relative vs robot-relative
- The most complex subsystem

---

### GyroIOPigeon.java
**Path**: [`src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80)

**Complexity**: ⭐⭐⭐⭐⭐ Expert

**Concepts**: Queues (ConcurrentLinkedQueue), Threading, ArrayList, Lambdas, Generics, Status Signals

**What to learn**:
- Thread-safe ConcurrentLinkedQueue
- Odometry thread integration
- ArrayList buffering
- Lambda expressions with streams
- Generic type parameters

---

## Quick Reference Tables

### By Concept

| Concept | Beginner Files | Intermediate Files | Advanced Files |
|---------|---------------|-------------------|---------------|
| **Interfaces** | All *IODisabled.java | All *IO.java | All *IOHardware.java |
| **Lambdas** | BeamBreak.java | IndexSubsystem.java | RobotContainer.java |
| **Enums** | - | - | Constants.java |
| **Arrays** | - | - | DriveSubsystem.java |
| **Collections** | - | - | GyroIOPigeon.java (Queue) |
| **Inheritance** | - | All *Subsystem.java | Robot.java |

### By Complexity

| Level | File Count | Start Here |
|-------|-----------|------------|
| ⭐ Beginner | 5 | ArmIODisabled.java |
| ⭐⭐ Intermediate | 8 | IndexSubsystem.java |
| ⭐⭐⭐ Advanced | 7 | ArmIOHardware.java |
| ⭐⭐⭐⭐ Very Advanced | 2 | RobotContainer.java |
| ⭐⭐⭐⭐⭐ Expert | 4 | ModuleIO.java |

---

## Tips for Reading Files

1. **Start with Beginner files** - Build confidence reading simple code
2. **Compare patterns** - Notice how *IODisabled files all follow the same pattern
3. **Read interfaces before implementations** - Understand the contract first
4. **Use the GitHub links** - See the full file with syntax highlighting
5. **Don't understand everything** - It's okay to skip complex parts initially
6. **Return later** - Come back to files after learning new concepts

:::success You're Ready!
Pick a file at your level and start reading. Remember: understanding the structure is more important than understanding every detail!
:::
