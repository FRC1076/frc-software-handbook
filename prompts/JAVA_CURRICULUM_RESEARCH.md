# FRC Java Training Curriculum Research
## 2025-Bebop Codebase Analysis

**Target Audience**: 9th grade students new to FRC and possibly taking their first programming course

**Analysis Date**: 2025-11-16

**Codebase Statistics**:
- 41 Java source files analyzed
- ~3,036 lines of code
- Team 1076 - PiHi Samurai
- Robot: Bebop (2025 season)

---

## Executive Summary

This document presents a comprehensive analysis of the Java programming concepts required to understand the 2025-Bebop FRC robot codebase. The analysis identifies 100+ unique Java concepts and organizes them into a 37-phase learning sequence designed for complete beginners. The curriculum progresses from absolute basics (variables, methods) through intermediate OOP concepts (inheritance, interfaces) to advanced topics (generics, lambdas, streams).

**Key Finding**: The existing tutorial documentation (docs/tutorial/) presents concepts in a challenging order for beginners, starting with IO abstraction patterns rather than Java fundamentals. This curriculum research provides a foundation-first approach suitable for students with limited programming exposure.

---

## Table of Contents

1. [Environment Setup Requirements](#environment-setup-requirements)
2. [Core Java Concepts Matrix](#core-java-concepts-matrix)
3. [37-Phase Learning Sequence](#37-phase-learning-sequence)
4. [File-by-File Java Concept Inventory](#file-by-file-java-concept-inventory)
5. [Concept Frequency Analysis](#concept-frequency-analysis)
6. [Recommended File Progression](#recommended-file-progression)
7. [Topics for Future Tutorials](#topics-for-future-tutorials)
8. [Supporting Skills Checklist](#supporting-skills-checklist)

---

## Environment Setup Requirements

### Essential Development Tools

#### 1. Java Development Kit (JDK)
- **Required Version**: Java 17 (as specified in build.gradle)
- **Why**: Java compiler and runtime environment
- **Installation Order**: First (prerequisite for everything)
- **Verification**: `java -version` and `javac -version`

#### 2. Visual Studio Code (VS Code)
- **Required**: Yes (project has .vscode configuration)
- **Why**: Official FRC-supported IDE with debugging
- **Installation Order**: Second
- **Extensions Needed**:
  - WPILib extension (includes Java support)
  - Java Extension Pack (from Microsoft)

#### 3. WPILib Suite
- **Required Version**: 2025.3.2 (from build.gradle)
- **Why**: FRC robot development framework and tools
- **Installation Order**: Third
- **Includes**:
  - GradleRIO build system
  - Robot simulator
  - SmartDashboard/Shuffleboard
  - RoboRIO imaging tools
  - PathWeaver (not used in this codebase)

#### 4. Git Version Control
- **Required**: Yes (project is a git repository)
- **Why**: Version control, collaboration
- **Installation Order**: Fourth
- **Verification**: `git --version`

#### 5. Gradle Build Tool
- **Version**: Managed by Gradle Wrapper (included in project)
- **Why**: Compiles code, manages dependencies, deploys to robot
- **Installation Order**: Automatic (via wrapper)
- **Usage**: `./gradlew build`

### FRC-Specific Software (For Later - Not Needed for Java Learning)

#### 6. FRC Driver Station
- **Required for**: Operating real robot
- **Not needed for**: Java learning, simulation
- **Platform**: Windows only

#### 7. FRC Radio Configuration Utility
- **Required for**: Robot networking setup
- **Not needed for**: Java learning, simulation

### Vendor Libraries (Auto-managed by Gradle)

#### 8. AdvantageKit (v4.1.2)
- **Purpose**: Data logging and replay framework
- **Auto-installed**: Via vendordeps/AdvantageKit.json
- **Why important**: Used extensively in IO pattern

#### 9. CTRE Phoenix 6 (v25.4.0)
- **Purpose**: TalonFX motors, CANcoders, Pigeon IMU
- **Auto-installed**: Via vendordeps/Phoenix6-frc2025-latest.json
- **Hardware**: Used for drive motors and gyro

#### 10. REVLib (v2025.0.3)
- **Purpose**: SPARK motor controllers
- **Auto-installed**: Via vendordeps/REVLib.json
- **Hardware**: Used for NEO motors

#### 11. Studica (v2025.0.1)
- **Purpose**: Additional hardware support
- **Auto-installed**: Via vendordeps/Studica-2025.0.1.json

### Hardware Requirements

#### For Simulation Only (Recommended for Java Learning):
- Modern computer (Windows, Mac, or Linux)
- 8GB+ RAM recommended
- No robot hardware needed

#### For Real Robot Testing:
- RoboRIO 2.0 (robot controller)
- Radio (configured for team 1076)
- Various motors: TalonFX (CTRE), NEO (REV)
- Sensors: Pigeon2/NavX gyro, CANcoders, beam breaks
- Xbox controller for driver input

### Installation Sequence (For Students)

**Week 1 - Java Fundamentals Only**:
1. Install JDK 17
2. Install VS Code
3. Install Java Extension Pack
4. Verify setup with "Hello World" program

**Week 2-8 - Continue Java Learning**:
- No additional software needed
- Practice with simple .java files

**Week 9+ - Introduction to FRC**:
5. Install WPILib Suite (2025 version)
6. Install Git
7. Clone this repository
8. Run `./gradlew build` to verify setup

**Later - Robot Operations**:
9. Install Driver Station (Windows only)
10. Team-specific robot network setup

---

## Core Java Concepts Matrix

| Concept | Complexity | Found In Files | Prerequisites | First Appears In |
|---------|------------|----------------|---------------|------------------|
| Package declaration | Beginner | All files | None | Main.java |
| Import statements | Beginner | All files | Packages | Main.java |
| Class declaration | Beginner | All files | None | Main.java |
| Comments (single-line) | Beginner | Most files | None | Main.java |
| Comments (multi-line) | Beginner | Many files | Single-line comments | Main.java |
| Javadoc comments | Beginner | Many files | Comments | Main.java |
| Access modifiers (public) | Beginner | All files | Classes | Main.java |
| Access modifiers (private) | Beginner | Most files | public | Robot.java |
| Main method | Beginner | Main.java | Methods | Main.java |
| Primitive types (int, double, boolean) | Beginner | Most files | Variables | Constants.java |
| Variable declaration | Beginner | Most files | Data types | ArmIODisabled.java |
| Variable initialization | Beginner | Most files | Variables | ArmIODisabled.java |
| Assignment operator (=) | Beginner | Most files | Variables | ArmIODisabled.java |
| String literals | Beginner | Many files | Strings | Main.java |
| Numeric literals | Beginner | Many files | Numbers | ArmIODisabled.java |
| Boolean literals | Beginner | Many files | Booleans | Various |
| Object instantiation (new) | Beginner | Most files | Classes, constructors | BeamBreak.java |
| Method declaration | Beginner | All files | Classes | BeamBreak.java |
| Method parameters | Beginner | Most files | Methods | BeamBreak.java |
| Return types | Beginner | Most files | Methods | BeamBreak.java |
| Return statement | Beginner | Most files | Methods | BeamBreak.java |
| Method calls | Beginner | All files | Methods, objects | All files |
| this keyword | Beginner | Most files | Objects | BeamBreak.java |
| Constructors | Beginner | Most files | Classes | BeamBreak.java |
| Instance variables | Beginner | Most files | Classes | BeamBreak.java |
| Getter methods | Beginner | Many files | Methods, encapsulation | BeamBreak.java |
| Setter methods | Beginner | Some files | Methods, encapsulation | ArmSubsystem.java |
| Static methods | Intermediate | Many files | Methods | MathHelpers.java |
| Static fields | Intermediate | Many files | Variables | Constants.java |
| Static field access | Intermediate | Most files | Static members | Throughout |
| final keyword (variables) | Intermediate | Most files | Variables | Robot.java |
| final keyword (class) | Intermediate | Some files | Classes | Main.java |
| Arithmetic operators (+, -, *, /, %) | Intermediate | Many files | Primitives | ArmIOHardware.java |
| Comparison operators (==, !=, <, >) | Intermediate | Many files | Primitives | ArmSubsystem.java |
| Logical operators (&&, ││, !) | Intermediate | Many files | Booleans | ArmSubsystem.java |
| Conditional statements (if-else) | Intermediate | Many files | Comparisons | Robot.java |
| Compound assignment (+=, -=) | Intermediate | Some files | Assignment | SelectWithFallbackCommand.java |
| null keyword | Intermediate | Many files | Objects | Robot.java |
| Null checking | Intermediate | Many files | null | Robot.java |
| for loops | Intermediate | Many files | Control flow | DriveSubsystem.java |
| Enhanced for loops | Intermediate | Many files | Loops, collections | DriveSubsystem.java |
| Arrays | Intermediate | Many files | Data structures | DriveSubsystem.java |
| Array declaration | Intermediate | Many files | Arrays | DriveSubsystem.java |
| Array initialization | Intermediate | Many files | Arrays | Constants.java |
| Array indexing | Intermediate | Many files | Arrays | DriveSubsystem.java |
| Array.length | Intermediate | Some files | Arrays | DriveSubsystem.java |
| Inheritance (extends) | Intermediate | Many files | OOP | Robot.java |
| Method overriding | Intermediate | Most files | Inheritance | Robot.java |
| @Override annotation | Intermediate | Most files | Method overriding | Robot.java |
| super keyword | Intermediate | Some files | Inheritance | SamuraiXboxController.java |
| Interfaces | Intermediate | Many files | OOP | ArmIO.java |
| Interface implementation (implements) | Intermediate | Many files | Interfaces | ArmIODisabled.java |
| Abstract methods | Intermediate | Interface files | Interfaces | ArmIO.java |
| Method overloading | Intermediate | Some files | Methods | Module.java |
| Constructor overloading | Intermediate | Some files | Constructors | DriveClosedLoopTeleop.java |
| Type casting | Intermediate | Some files | Data types | ModuleIOHardware.java |
| Static imports | Intermediate | Many files | Imports | Various hardware files |
| Varargs | Intermediate | Main.java | Arrays, parameters | Main.java |
| Annotations (general) | Intermediate | Most files | Java syntax | Throughout |
| Nested classes (static) | Intermediate | Many files | Classes | ArmIO.java |
| Inner classes (non-static) | Advanced | Superstructure.java | Nested classes | Superstructure.java |
| Enums (basic) | Intermediate | Constants.java | Classes | Constants.java |
| Enums with fields | Advanced | Constants.java | Enums | Constants.java |
| Enum constructors | Advanced | Constants.java | Enums | Constants.java |
| Exception throwing | Intermediate | Some files | Exceptions | MathHelpers.java |
| Generic types (basic) | Advanced | Many files | Collections | GyroIOPigeon.java |
| Generic classes | Advanced | Some files | Generics | SelectWithFallbackCommand.java |
| Generic methods | Advanced | Some files | Generics | OdometryThread.java |
| Type parameters (<T>) | Advanced | Advanced files | Generics | SelectWithFallbackCommand.java |
| Wildcard generics (?, extends, super) | Advanced | Advanced files | Generics | SelectWithFallbackCommand.java |
| Diamond operator (<>) | Advanced | Many files | Generics | ModuleIOHardware.java |
| Collections (ArrayList) | Advanced | Some files | Generics | GyroIOPigeon.java |
| Collections (HashMap/Map) | Advanced | Some files | Generics | Superstructure.java |
| Collections (Queue) | Advanced | Some files | Generics | GyroIOPigeon.java |
| Concurrent collections | Advanced | Threading files | Collections, threads | GyroIOPigeon.java |
| Lambda expressions | Advanced | Many files | Functional interfaces | IndexSubsystem.java |
| Lambda with parameters | Advanced | Many files | Lambdas | Various |
| Multi-statement lambdas | Advanced | Some files | Lambdas | TriConsumer.java |
| Method references (::) | Advanced | Some files | Lambdas | Main.java |
| Functional interfaces | Advanced | Many files | Interfaces | RobotContainer.java |
| @FunctionalInterface | Advanced | TriConsumer.java | Functional interfaces | TriConsumer.java |
| Supplier | Advanced | Several files | Functional interfaces | SelectWithFallbackCommand.java |
| Consumer | Advanced | TriConsumer.java | Functional interfaces | TriConsumer.java |
| BooleanSupplier | Advanced | Some files | Functional interfaces | Superstructure.java |
| DoubleSupplier | Advanced | Some files | Functional interfaces | RobotContainer.java |
| Stream API | Advanced | Several files | Collections, lambdas | GyroIOPigeon.java |
| .stream() | Advanced | Several files | Streams | GyroIOPigeon.java |
| .map() / .mapToDouble() | Advanced | Several files | Streams | GyroIOPigeon.java |
| .toArray() | Advanced | Several files | Streams | GyroIOPigeon.java |
| Ternary operator (?:) | Intermediate | Some files | Conditionals | SelectWithFallbackCommand.java |
| Method chaining | Intermediate | Many files | Methods | Throughout |
| Builder pattern | Advanced | Hardware files | Method chaining | ModuleIOHardware.java |
| Singleton pattern | Advanced | OdometryThread.java | Static, patterns | OdometryThread.java |
| Factory pattern | Advanced | Autos.java, Factories | Static, patterns | Autos.java |
| Synchronized keyword | Advanced | OdometryThread.java | Concurrency | OdometryThread.java |
| Lock/ReentrantLock | Advanced | OdometryThread.java | Concurrency | OdometryThread.java |
| AtomicInteger | Advanced | OdometryThread.java | Concurrency | OdometryThread.java |
| Utility class pattern | Intermediate | Several files | Static, patterns | MathHelpers.java |
| Objects.requireNonNull | Advanced | Some files | Null checking | SelectWithFallbackCommand.java |
| Math class methods | Intermediate | Several files | Static methods | MathHelpers.java |
| Operator precedence | Intermediate | Calculation files | Operators | ArmIOHardware.java |
| Package-private access | Intermediate | Some files | Access modifiers | ArmIODisabled.java |
| Default interface methods | Advanced | ModuleIO.java | Interfaces | ModuleIO.java |

**Total Unique Concepts**: 100+

---

## 37-Phase Learning Sequence

### FOUNDATION TIER (Phases 1-9): Absolute Basics

#### Phase 1: First Program
**Learning Outcome**: Students can write and run a simple Java program

**Concepts**:
- What is a Java file and package declaration
- The `main` method - program entry point
- Comments (single-line `//`, multi-line `/* */`)
- Simple output concepts
- How to run a Java program

**Example File**: [Main.java](src/main/java/frc/robot/Main.java)

**Estimated Time**: 2-3 hours

---

#### Phase 2: Variables and Data Types
**Learning Outcome**: Students can declare, initialize, and use variables

**Concepts**:
- Primitive types: `int`, `double`, `boolean`
- Variable declaration
- Variable initialization
- Assignment operator `=`
- Numeric literals (whole numbers, decimals)
- Boolean literals (`true`, `false`)
- String literals (text in quotes)

**Example Files**:
- [ArmIODisabled.java](src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java)
- [IndexIODisabled.java](src/main/java/frc/robot/subsystems/index/IndexIODisabled.java)

**Estimated Time**: 3-4 hours

---

#### Phase 3: Introduction to Classes and Objects
**Learning Outcome**: Students understand classes as blueprints and objects as instances

**Concepts**:
- Class declaration (`public class ClassName`)
- What is an object
- Creating objects with `new`
- Instance variables (fields)
- The `this` keyword
- Access modifiers: `public` vs `private`

**Example Files**:
- [BeamBreak.java](src/main/java/lib/hardware/BeamBreak.java)
- [ArmIODisabled.java](src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java)

**Estimated Time**: 4-5 hours

---

#### Phase 4: Methods
**Learning Outcome**: Students can write and call methods

**Concepts**:
- Method declaration syntax
- Return types (`void`, primitives, objects)
- Method parameters
- Return statements
- Calling methods on objects (dot notation)
- Method naming conventions

**Example Files**:
- [BeamBreak.java](src/main/java/lib/hardware/BeamBreak.java)
- [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java)

**Estimated Time**: 4-5 hours

---

#### Phase 5: Constructors
**Learning Outcome**: Students can initialize objects properly

**Concepts**:
- What constructors do
- Constructor syntax (no return type, same name as class)
- Constructor parameters
- Initializing instance variables in constructor
- The `this` keyword in constructors

**Example Files**:
- [BeamBreak.java](src/main/java/lib/hardware/BeamBreak.java)
- [IndexSubsystem.java](src/main/java/frc/robot/subsystems/index/IndexSubsystem.java)

**Estimated Time**: 3-4 hours

---

#### Phase 6: Operators and Expressions
**Learning Outcome**: Students can perform calculations and comparisons

**Concepts**:
- Arithmetic operators: `+`, `-`, `*`, `/`, `%`
- Comparison operators: `==`, `!=`, `<`, `>`, `<=`, `>=`
- Logical operators: `&&`, `││`, `!`
- Operator precedence and parentheses
- Compound assignment: `+=`, `-=`

**Example Files**:
- [ArmIOHardware.java](src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java)
- [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java)

**Estimated Time**: 4-5 hours

---

#### Phase 7: Conditional Logic
**Learning Outcome**: Students can write programs that make decisions

**Concepts**:
- `if` statements
- `if-else` statements
- Multiple conditions with `&&` and `││`
- Null checking (`== null`, `!= null`)
- Nested conditionals (briefly)

**Example Files**:
- [ArmSubsystem.java](src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java)
- [Robot.java](src/main/java/frc/robot/Robot.java)
- [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java)

**Estimated Time**: 4-5 hours

---

#### Phase 8: Static vs Instance
**Learning Outcome**: Students understand class-level vs object-level members

**Concepts**:
- `static` keyword on methods
- `static` keyword on variables
- When to use static (utility methods, constants)
- Static method calls (`ClassName.methodName()`)
- Static field access (`ClassName.FIELD_NAME`)

**Example Files**:
- [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java)
- [Autos.java](src/main/java/frc/robot/commands/Autos.java)
- [SignalUtils.java](src/main/java/frc/robot/utils/SignalUtils.java)

**Estimated Time**: 3-4 hours

---

#### Phase 9: The `final` Keyword
**Learning Outcome**: Students can create constants and immutable variables

**Concepts**:
- `final` on variables (constants)
- `final` on class fields
- Naming convention for constants (UPPER_CASE)
- Why use `final`

**Example Files**:
- [Constants.java](src/main/java/frc/robot/Constants.java) (simple parts)
- Most subsystem files

**Estimated Time**: 2-3 hours

**FOUNDATION TIER TOTAL**: ~30-37 hours

---

### INTERMEDIATE TIER (Phases 10-20): Core OOP Concepts

#### Phase 10: Imports and Packages
**Learning Outcome**: Students can organize code and use external classes

**Concepts**:
- Package declaration and organization
- Import statements
- Using classes from other packages
- Import specific class vs import with `*`
- Static imports (brief mention)

**Example Files**: Any file

**Estimated Time**: 2-3 hours

---

#### Phase 11: Arrays
**Learning Outcome**: Students can store and access multiple values

**Concepts**:
- Array declaration
- Array initialization
- Array indexing (0-based)
- Array length property
- Arrays of primitives vs objects

**Example Files**:
- [GyroIO.java](src/main/java/frc/robot/subsystems/drive/GyroIO.java)
- [DriveSubsystem.java](src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java)
- [Constants.java](src/main/java/frc/robot/Constants.java)

**Estimated Time**: 4-5 hours

---

#### Phase 12: Loops
**Learning Outcome**: Students can repeat operations

**Concepts**:
- `for` loop structure
- Loop variable and iteration
- Loop with array length
- Enhanced for loop (for-each) - basic version
- When to use each type

**Example Files**:
- [DriveSubsystem.java](src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java)
- [SelectWithFallbackCommandFactory.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommandFactory.java)

**Estimated Time**: 4-5 hours

---

#### Phase 13: Object References and null
**Learning Outcome**: Students understand reference types

**Concepts**:
- Objects vs primitives
- Reference variables
- `null` value
- Checking for null before use
- NullPointerException (what it means)

**Example Files**:
- [Robot.java](src/main/java/frc/robot/Robot.java)
- Most files with object instantiation

**Estimated Time**: 3-4 hours

---

#### Phase 14: Method Overloading
**Learning Outcome**: Students can create multiple versions of methods

**Concepts**:
- Same method name, different parameters
- When to use overloading
- Constructor overloading

**Example Files**:
- [Module.java](src/main/java/frc/robot/subsystems/drive/Module.java)
- [DriveClosedLoopTeleop.java](src/main/java/frc/robot/commands/DriveClosedLoopTeleop.java)

**Estimated Time**: 3-4 hours

---

#### Phase 15: Javadoc and Documentation
**Learning Outcome**: Students can document their code professionally

**Concepts**:
- Javadoc comment syntax (`/** */`)
- Documenting classes
- Documenting methods
- `@param` and `@return` tags (briefly)

**Example Files**:
- [Main.java](src/main/java/frc/robot/Main.java)
- [Superstructure.java](src/main/java/frc/robot/subsystems/Superstructure.java)

**Estimated Time**: 2-3 hours

---

#### Phase 16: Introduction to Inheritance
**Learning Outcome**: Students understand code reuse through inheritance

**Concepts**:
- The `extends` keyword
- Parent class (superclass) and child class (subclass)
- Inheriting fields and methods
- `super` keyword basics
- Method overriding introduction

**Example Files**:
- [Robot.java](src/main/java/frc/robot/Robot.java) (extends LoggedRobot)
- [ExampleSubsystem.java](src/main/java/frc/robot/subsystems/ExampleSubsystem.java)
- All subsystem files

**Estimated Time**: 5-6 hours

---

#### Phase 17: Method Overriding and @Override
**Learning Outcome**: Students can customize inherited behavior

**Concepts**:
- What is method overriding
- The `@Override` annotation
- Rules for overriding
- Calling parent method with `super`

**Example Files**:
- [Robot.java](src/main/java/frc/robot/Robot.java)
- All subsystem files
- All IO implementation files

**Estimated Time**: 4-5 hours

---

#### Phase 18: Interfaces - Introduction
**Learning Outcome**: Students understand contracts and abstraction

**Concepts**:
- What is an interface
- Interface declaration
- Abstract methods
- The `implements` keyword
- Why use interfaces

**Example Files**:
- [ArmIO.java](src/main/java/frc/robot/subsystems/arm/ArmIO.java)
- [IndexIO.java](src/main/java/frc/robot/subsystems/index/IndexIO.java)
- [IntakeIO.java](src/main/java/frc/robot/subsystems/intake/IntakeIO.java)

**Estimated Time**: 5-6 hours

---

#### Phase 19: Interfaces - Implementation
**Learning Outcome**: Students can implement interfaces

**Concepts**:
- Implementing all interface methods
- Multiple implementations of same interface
- Interface as a type
- Polymorphism basics (different objects, same interface)

**Example Files**:
- [ArmIOHardware.java](src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java)
- [ArmIODisabled.java](src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java)

**Estimated Time**: 5-6 hours

---

#### Phase 20: Nested Classes - Static
**Learning Outcome**: Students can organize related classes together

**Concepts**:
- Static nested classes
- When to use nested classes
- Accessing nested classes (`OuterClass.InnerClass`)
- Nested classes in interfaces

**Example Files**:
- [ArmIO.java](src/main/java/frc/robot/subsystems/arm/ArmIO.java) (InputsAutoLogged)
- [Constants.java](src/main/java/frc/robot/Constants.java)
- [GyroIO.java](src/main/java/frc/robot/subsystems/drive/GyroIO.java)

**Estimated Time**: 4-5 hours

**INTERMEDIATE TIER TOTAL**: ~42-52 hours

---

### ADVANCED TIER 1 (Phases 21-27): Advanced OOP & Collections

#### Phase 21: Enums - Basics
**Learning Outcome**: Students can define fixed sets of constants

**Concepts**:
- What are enums
- Enum declaration
- Enum constants
- Using enums
- Enum comparison with `==`

**Example Files**:
- [Constants.java](src/main/java/frc/robot/Constants.java:35) (RobotMode)
- [Constants.java](src/main/java/frc/robot/Constants.java:65) (MechanismState - simpler view)

**Estimated Time**: 4-5 hours

---

#### Phase 22: Enums - Advanced
**Learning Outcome**: Students can create enums with fields and constructors

**Concepts**:
- Enum fields
- Enum constructors
- Enum constants with parameters
- Enum methods (getters)

**Example Files**:
- [Constants.java](src/main/java/frc/robot/Constants.java:65) (MechanismState with parameters)

**Estimated Time**: 4-5 hours

---

#### Phase 23: Exceptions
**Learning Outcome**: Students understand error handling basics

**Concepts**:
- What are exceptions
- Throwing exceptions with `throw`
- Common exceptions (IllegalArgumentException, UnsupportedOperationException)
- When to throw exceptions

**Example Files**:
- [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java)
- [Autos.java](src/main/java/frc/robot/commands/Autos.java)

**Estimated Time**: 3-4 hours

---

#### Phase 24: Annotations
**Learning Outcome**: Students can use and understand common annotations

**Concepts**:
- What are annotations
- `@Override` annotation
- `@SuppressWarnings` annotation
- Custom annotations (just awareness)

**Example Files**: Nearly all files use @Override

**Estimated Time**: 2-3 hours

---

#### Phase 25: Utility Classes Pattern
**Learning Outcome**: Students can create helper classes

**Concepts**:
- All static methods
- Private constructor to prevent instantiation
- `final` class (cannot be extended)
- When to use this pattern

**Example Files**:
- [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java)
- [Autos.java](src/main/java/frc/robot/commands/Autos.java)
- [Main.java](src/main/java/frc/robot/Main.java)

**Estimated Time**: 3-4 hours

---

#### Phase 26: Getters and Setters
**Learning Outcome**: Students can control access to fields

**Concepts**:
- Private fields
- Public getter methods
- Public setter methods (with validation)
- Why not make fields public

**Example Files**:
- [ArmSubsystem.java](src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java)
- [BeamBreak.java](src/main/java/lib/hardware/BeamBreak.java)

**Estimated Time**: 3-4 hours

---

#### Phase 27: Introduction to Collections
**Learning Outcome**: Students can use ArrayList and basic collections

**Concepts**:
- Why collections over arrays
- ArrayList basics
- Adding and getting elements
- Enhanced for loop with collections

**Example Files**:
- [GyroIOPigeon.java](src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java) (simplified)
- [OdometryThread.java](src/main/java/frc/robot/subsystems/drive/OdometryThread.java) (simplified)

**Estimated Time**: 5-6 hours

**ADVANCED TIER 1 TOTAL**: ~24-31 hours

---

### ADVANCED TIER 2 (Phases 28-37): Professional Java

#### Phase 28: Map Basics
**Learning Outcome**: Students can store key-value pairs

**Concepts**:
- What is a Map
- HashMap basics
- `.put()`, `.get()`, `.getOrDefault()`
- Use cases for maps

**Example Files**:
- [Superstructure.java](src/main/java/frc/robot/subsystems/Superstructure.java)
- [SelectWithFallbackCommandFactory.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommandFactory.java)

**Estimated Time**: 5-6 hours

---

#### Phase 29: Introduction to Generics
**Learning Outcome**: Students understand type parameters

**Concepts**:
- What are generics and why
- Generic collections (`ArrayList<String>`)
- Reading generic syntax `<T>`
- Diamond operator `<>`

**Example Files**:
- [SelectWithFallbackCommandFactory.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommandFactory.java)
- [GyroIOPigeon.java](src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java)

**Estimated Time**: 5-6 hours

---

#### Phase 30: Lambda Expressions - Basics
**Learning Outcome**: Students can write simple lambdas

**Concepts**:
- What are lambda expressions
- Simple lambda syntax `() -> expression`
- Lambda with parameters
- When lambdas are useful

**Example Files**:
- [IndexSubsystem.java](src/main/java/frc/robot/subsystems/index/IndexSubsystem.java)
- [IntakeSubsystem.java](src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java)
- [RobotContainer.java](src/main/java/frc/robot/RobotContainer.java) (simple ones)

**Estimated Time**: 5-6 hours

---

#### Phase 31: Functional Interfaces
**Learning Outcome**: Students understand interfaces with single methods

**Concepts**:
- What makes an interface "functional"
- Common functional interfaces (Supplier, Consumer, BooleanSupplier, DoubleSupplier)
- Using lambdas with functional interfaces
- Method references `::` (introduction)

**Example Files**:
- [RobotContainer.java](src/main/java/frc/robot/RobotContainer.java)
- [SignalUtils.java](src/main/java/frc/robot/utils/SignalUtils.java)
- [Superstructure.java](src/main/java/frc/robot/subsystems/Superstructure.java)

**Estimated Time**: 5-6 hours

---

#### Phase 32: Method References
**Learning Outcome**: Students can use method reference shorthand

**Concepts**:
- What are method references
- `::` syntax
- When to use vs lambdas
- Static method references
- Instance method references

**Example Files**:
- [Main.java](src/main/java/frc/robot/Main.java) (Robot::new)
- [GyroIOPigeon.java](src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java)
- [GyroIONavX.java](src/main/java/frc/robot/subsystems/drive/GyroIONavX.java)

**Estimated Time**: 4-5 hours

---

#### Phase 33: Builder Pattern & Method Chaining
**Learning Outcome**: Students recognize fluent interfaces

**Concepts**:
- What is method chaining
- Returning `this` from methods
- Builder pattern concept
- Reading chained method calls

**Example Files**:
- [SamuraiXboxController.java](src/main/java/lib/hardware/hid/SamuraiXboxController.java)
- [RobotContainer.java](src/main/java/frc/robot/RobotContainer.java)
- Most hardware IO files

**Estimated Time**: 4-5 hours

---

#### Phase 34: Streams - Introduction
**Learning Outcome**: Students can perform basic stream operations

**Concepts**:
- What are streams
- `.stream()` to create stream
- `.map()` and `.mapToDouble()`
- `.toArray()` to collect results
- Lambdas in streams

**Example Files**:
- [GyroIOPigeon.java](src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java)
- [GyroIONavX.java](src/main/java/frc/robot/subsystems/drive/GyroIONavX.java)
- [ModuleIOHardware.java](src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java)

**Estimated Time**: 5-6 hours

---

#### Phase 35: Advanced Generics
**Learning Outcome**: Students can read complex generic code

**Concepts**:
- Multiple type parameters `<K, V>`
- Wildcard generics `? extends T`, `? super T`
- Generic methods
- Generic classes

**Example Files**:
- [TriConsumer.java](src/main/java/lib/functional/TriConsumer.java)
- [SelectWithFallbackCommand.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommand.java)
- [SelectWithFallbackCommandFactory.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommandFactory.java)

**Estimated Time**: 6-7 hours

---

#### Phase 36: Design Patterns Overview
**Learning Outcome**: Students recognize common patterns

**Concepts**:
- Singleton pattern (getInstance)
- Factory pattern
- Command pattern (awareness)
- Dependency injection (awareness)

**Example Files**:
- [OdometryThread.java](src/main/java/frc/robot/subsystems/drive/OdometryThread.java) (singleton)
- [SelectWithFallbackCommandFactory.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommandFactory.java) (factory)

**Estimated Time**: 5-6 hours

---

#### Phase 37: Concurrency - Awareness
**Learning Outcome**: Students know multi-threading exists

**Concepts**:
- What is concurrency (very basic)
- Thread-safe collections (awareness)
- `synchronized` keyword (awareness)
- Why concurrency is hard
- When they'll learn more

**Example Files**:
- [OdometryThread.java](src/main/java/frc/robot/subsystems/drive/OdometryThread.java)
- [GyroIOPigeon.java](src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java)
- [ModuleIOHardware.java](src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java)

**Estimated Time**: 4-5 hours

**ADVANCED TIER 2 TOTAL**: ~48-58 hours

---

**GRAND TOTAL ESTIMATED TIME**: ~144-178 hours (18-22 weeks at 8 hours/week)

---

## Concept Frequency Analysis

### Top 20 Most Frequently Used Concepts

1. **Method calls** - Found in all 41 files (100%)
2. **Object instantiation with `new`** - Found in 39 files (95%)
3. **Import statements** - Found in all 41 files (100%)
4. **Package declaration** - Found in all 41 files (100%)
5. **Access modifiers (public, private)** - Found in all 41 files (100%)
6. **Instance variables** - Found in 38 files (93%)
7. **Method overriding** - Found in 35 files (85%)
8. **`final` keyword** - Found in 34 files (83%)
9. **Constructors** - Found in 36 files (88%)
10. **Static field access** - Found in 32 files (78%)
11. **Lambda expressions** - Found in 20 files (49%)
12. **Annotations (@Override, etc.)** - Found in 38 files (93%)
13. **Interface implementation** - Found in 15 files (37%)
14. **Inheritance (extends)** - Found in 23 files (56%)
15. **Javadoc comments** - Found in 28 files (68%)
16. **Static methods** - Found in 18 files (44%)
17. **Generic types** - Found in 16 files (39%)
18. **Method chaining** - Found in 25 files (61%)
19. **Conditional statements (if-else)** - Found in 19 files (46%)
20. **Arrays** - Found in 12 files (29%)

### Concepts by Complexity Distribution

**Beginner (23 concepts)**:
- Found in 95-100% of files on average
- Essential foundation for all Java programming

**Intermediate (54 concepts)**:
- Found in 30-70% of files on average
- Core OOP and control flow concepts

**Advanced (23+ concepts)**:
- Found in 15-40% of files on average
- Professional-level Java features

---

## Recommended File Progression

### Weeks 1-3: Absolute Basics (Phases 1-5)
**Start with these files** (in order):

1. [Main.java](src/main/java/frc/robot/Main.java:1) - Shows program entry point, minimal complexity
2. [ArmIODisabled.java](src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java:1) - Simple variables and methods
3. [IndexIODisabled.java](src/main/java/frc/robot/subsystems/index/IndexIODisabled.java:1) - More practice with basics
4. [IntakeIODisabled.java](src/main/java/frc/robot/subsystems/intake/IntakeIODisabled.java:1) - Pattern repetition
5. [BeamBreak.java](src/main/java/lib/hardware/BeamBreak.java:1) - First complete class with constructor

---

### Weeks 4-6: Methods, Operators, Control Flow (Phases 6-9)

6. [MathHelpers.java](src/main/java/lib/utils/MathHelpers.java:1) - Static methods, utility class
7. [Autos.java](src/main/java/frc/robot/commands/Autos.java:1) - More static methods, factory pattern intro
8. [ArmIO.java](src/main/java/frc/robot/subsystems/arm/ArmIO.java:1) - Interface basics
9. [IndexIO.java](src/main/java/frc/robot/subsystems/index/IndexIO.java:1) - More interface practice
10. [IntakeIO.java](src/main/java/frc/robot/subsystems/intake/IntakeIO.java:1) - Interface pattern repetition

---

### Weeks 7-9: Arrays, Loops, Packages (Phases 10-12)

11. [ShooterIO.java](src/main/java/frc/robot/subsystems/shooter/ShooterIO.java:1) - Interface with multiple parameters
12. [GyroIO.java](src/main/java/frc/robot/subsystems/drive/GyroIO.java:1) - Arrays in interface
13. [ModuleIO.java](src/main/java/frc/robot/subsystems/drive/ModuleIO.java:1) - Arrays and default methods
14. [SignalUtils.java](src/main/java/frc/robot/utils/SignalUtils.java:1) - Static utility with lambdas (preview)

---

### Weeks 10-12: OOP Fundamentals (Phases 13-17)

15. [ExampleSubsystem.java](src/main/java/frc/robot/subsystems/ExampleSubsystem.java:1) - Simple inheritance
16. [ExampleCommand.java](src/main/java/frc/robot/commands/ExampleCommand.java:1) - Basic command structure
17. [Robot.java](src/main/java/frc/robot/Robot.java:1) - Main robot class, lifecycle
18. [ArmIOHardware.java](src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java:1) - Hardware implementation
19. [IndexIOHardware.java](src/main/java/frc/robot/subsystems/index/IndexIOHardware.java:1) - Pattern practice
20. [IntakeIOHardware.java](src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java:1) - More hardware

---

### Weeks 13-15: Subsystems & Commands (Phases 18-20)

21. [IndexSubsystem.java](src/main/java/frc/robot/subsystems/index/IndexSubsystem.java:1) - Complete subsystem
22. [IntakeSubsystem.java](src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java:1) - More subsystems
23. [ShooterIODisabled.java](src/main/java/frc/robot/subsystems/shooter/ShooterIODisabled.java:1) - Disabled implementation
24. [ShooterIOHardware.java](src/main/java/frc/robot/subsystems/shooter/ShooterIOHardware.java:1) - Shooter hardware
25. [ShooterSubsystem.java](src/main/java/frc/robot/subsystems/shooter/ShooterSubsystem.java:1) - Shooter subsystem
26. [ArmSubsystem.java](src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java:1) - Arm with PID

---

### Weeks 16-18: Enums, Collections, Lambdas (Phases 21-27)

27. [Constants.java](src/main/java/frc/robot/Constants.java:1) - Complex nested structure, enums
28. [DaemonCommand.java](src/main/java/lib/extendedcommands/DaemonCommand.java:1) - Command pattern
29. [Module.java](src/main/java/frc/robot/subsystems/drive/Module.java:1) - Swerve module
30. [DriveClosedLoopTeleop.java](src/main/java/frc/robot/commands/DriveClosedLoopTeleop.java:1) - Teleop command

---

### Weeks 19-22: Advanced Topics (Phases 28-37)

31. [SamuraiXboxController.java](src/main/java/lib/hardware/hid/SamuraiXboxController.java:1) - Builder pattern
32. [RobotContainer.java](src/main/java/frc/robot/RobotContainer.java:1) - Command bindings, lambdas
33. [DriveSubsystem.java](src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java:1) - Complex subsystem
34. [GyroIONavX.java](src/main/java/frc/robot/subsystems/drive/GyroIONavX.java:1) - Hardware with streams
35. [GyroIOPigeon.java](src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java:1) - Advanced streams
36. [ModuleIOHardware.java](src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java:1) - Complex hardware
37. [Superstructure.java](src/main/java/frc/robot/subsystems/Superstructure.java:1) - State machine, inner classes
38. [SelectWithFallbackCommandFactory.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommandFactory.java:1) - Factory with generics
39. [SelectWithFallbackCommand.java](src/main/java/lib/extendedcommands/SelectWithFallbackCommand.java:1) - Advanced generics
40. [TriConsumer.java](src/main/java/lib/functional/TriConsumer.java:1) - Functional interface
41. [OdometryThread.java](src/main/java/frc/robot/subsystems/drive/OdometryThread.java:1) - Threading, singleton

---

## Topics for Future Tutorials

### Tutorial 2: FRC Robot Concepts (After Java Fundamentals)

**Estimated Duration**: 8-10 weeks

**Topics to Cover**:
1. **WPILib Framework**
   - What is WPILib
   - Robot program lifecycle (robotInit, autonomousInit, teleopInit, etc.)
   - Periodic methods
   - TimedRobot vs LoggedRobot

2. **Command-Based Programming**
   - What is command-based programming
   - Commands and their lifecycle (initialize, execute, end, isFinished)
   - Subsystems and requirements
   - Command scheduling
   - Command composition (sequential, parallel, race, deadline)
   - Triggers and button bindings

3. **Subsystem Architecture**
   - What is a subsystem
   - Subsystem responsibilities
   - Default commands
   - Subsystem periodic methods
   - Coordinating multiple subsystems

4. **Hardware Interfaces**
   - Motor controllers (TalonFX, SPARK)
   - Sensors (encoders, gyros, beam breaks)
   - Pneumatics
   - Driver input (Xbox controller, joysticks)
   - CAN bus basics

5. **AdvantageKit IO Pattern**
   - Why hardware abstraction
   - IO interfaces
   - Real hardware implementations
   - Disabled/simulation implementations
   - Logging and replay
   - Robot modes (Real, Sim, Replay)

6. **Control Theory Basics**
   - PID control
   - Feedforward control
   - Combining feedback and feedforward
   - Tuning controllers

7. **Swerve Drive**
   - What is swerve drive
   - Module structure (drive + turn)
   - Kinematics and odometry
   - Field-oriented vs robot-oriented drive
   - Pose estimation

8. **Units and Conversions**
   - Why units matter
   - WPILib Units class
   - Common conversions (rotations to radians, inches to meters)
   - Gear ratios

9. **Driver Station Integration**
   - Connecting to robot
   - Joystick/controller mapping
   - Dashboard displays
   - Autonomous selection

**Files to Reference**: Nearly all files, approached from robot perspective rather than Java perspective

---

### Tutorial 3: Connecting Java to Robot Code (Synthesis)

**Estimated Duration**: 4-6 weeks

**Purpose**: Show students how the Java concepts they learned map to FRC robot programming

**Topics to Cover**:
1. **OOP in Robot Code**
   - Why subsystems are classes
   - Why commands are classes
   - Inheritance in WPILib framework
   - Polymorphism in command scheduling

2. **Interfaces for Abstraction**
   - IO interfaces enable testing
   - Multiple implementations (real hardware, simulation, disabled)
   - Dependency injection in subsystems
   - Why this matters for team workflow

3. **Functional Programming in Commands**
   - Lambdas for inline commands
   - DoubleSupplier for controller axes
   - BooleanSupplier for triggers
   - Method references in command factories

4. **Collections in Robot Code**
   - Arrays for drive modules
   - ArrayList for odometry samples
   - Queue for thread-safe data
   - Map for state transitions

5. **Static Classes for Organization**
   - Constants class structure
   - Nested static classes for grouping
   - Why constants are static final
   - Accessing constants from anywhere

6. **Enums for Robot States**
   - Mechanism states (arm positions, etc.)
   - Robot modes (autonomous, teleop, disabled)
   - Enum with parameters for state data
   - State machines with enums

7. **Threading for Performance**
   - Why odometry needs a separate thread
   - Thread safety with concurrent collections
   - When to use threading
   - When NOT to use threading

8. **Design Patterns**
   - Singleton for OdometryThread
   - Factory for command creation
   - Builder for hardware configuration
   - Command pattern in WPILib

9. **Advanced Features**
   - Generics in command factories
   - Streams for data processing
   - Custom annotations (@AutoLog)
   - Reflection (under the hood)

**Teaching Approach**:
- Revisit files from Java tutorial
- Same code, different perspective
- Focus on "why" rather than "what"
- Connect to real robot behavior

---

### Tutorial 4: Testing & Development Workflow

**Estimated Duration**: 3-4 weeks

**Topics to Cover**:
1. **Unit Testing**
   - Why test code
   - JUnit basics
   - Writing tests for subsystems
   - Mocking hardware with IO pattern
   - Test-driven development

2. **Simulation**
   - Running robot code without robot
   - Testing in simulation
   - Limitations of simulation
   - When to use simulation vs real robot

3. **Debugging**
   - Using VS Code debugger
   - Breakpoints and stepping
   - Inspecting variables
   - Common FRC bugs

4. **Version Control (Git)**
   - Why use Git
   - Basic commands (clone, add, commit, push, pull)
   - Branching and merging
   - Collaboration workflow
   - Pull requests

5. **Build System (Gradle)**
   - What Gradle does
   - Common tasks (build, deploy, test)
   - Adding dependencies
   - Vendor dependencies

6. **CI/CD**
   - GitHub Actions basics
   - Automated testing
   - Build verification
   - Team workflow

7. **Code Quality**
   - Code style and formatting
   - Javadoc standards
   - Code review practices
   - Refactoring

**Files to Reference**:
- build.gradle
- .github/workflows/build.yml
- vendordeps/ directory
- .gitignore

---

### Tutorial 5: Advanced Robot Programming

**Estimated Duration**: 6-8 weeks

**Topics NOT in Current Codebase** (but important for FRC):
1. **Path Planning**
   - PathPlanner library
   - Trajectory generation
   - Path following
   - Auto alignment

2. **Computer Vision**
   - PhotonVision basics
   - AprilTag detection
   - Vision-based pose estimation
   - Target tracking

3. **Advanced Control**
   - State-space control
   - Motion profiling
   - Cascading PID
   - Feedforward characterization

4. **Dashboard Integration**
   - Shuffleboard/Glass
   - Custom widgets
   - NetworkTables
   - Live tuning

5. **Logging and Diagnostics**
   - AdvantageKit replay
   - Log analysis
   - Performance profiling
   - Troubleshooting tools

---

## Supporting Skills Checklist

### Version Control (Git)

**Observed Practices in Codebase**:
- [x] Git repository initialized (.git directory)
- [x] .gitignore file present and comprehensive
- [x] Branching structure (currently on mcminis1/docs_draft_20251027)
- [x] Main branch identified (main)
- [x] Recent commits show good commit message style
- [x] Commit messages reference specific changes
- [ ] No merge conflicts visible
- [ ] No large binary files in repo (good practice)

**Git Skills Students Need**:
1. Clone a repository
2. Create a branch
3. Stage changes (git add)
4. Commit changes with messages
5. Push to remote
6. Pull from remote
7. Merge branches (basic)
8. Resolve conflicts (basic)
9. Read commit history
10. Revert changes (basic)

**Example Commit Messages from This Repo**:
- "adding docs. AI generated. take with a grain of salt."
- "Added in clutch and gyro re-zeroing, added Javadoc comments, and other final changes before testing"
- "Add in licensing to every file; copy in drive code from 2025-Competition-Neo with slight modification; finish up Superstructure and bind Commands to the controller"

**Teaching Notes**:
- Commit messages are descriptive but informal
- Good practice: separate commits for separate features
- Could improve: more consistent formatting

---

### Code Organization & Architecture

**Patterns Observed**:

1. **Package Organization**
   - `frc.robot` - Main robot code
   - `frc.robot.commands` - All commands
   - `frc.robot.subsystems` - All subsystems
   - `frc.robot.subsystems.[mechanism]` - Each mechanism in own package
   - `frc.robot.utils` - Robot-specific utilities
   - `lib.*` - Team-shared libraries

2. **File Naming Conventions**
   - Subsystems: `*Subsystem.java` (e.g., ArmSubsystem.java)
   - IO interfaces: `*IO.java` (e.g., ArmIO.java)
   - Hardware implementations: `*IOHardware.java`
   - Simulation implementations: `*IODisabled.java`
   - Commands: Descriptive names (e.g., DriveClosedLoopTeleop.java)

3. **Class Naming Conventions**
   - PascalCase for classes
   - Descriptive, specific names
   - Indicates purpose (Subsystem, Command, IO, etc.)

4. **Architecture Patterns**
   - **IO Abstraction**: Every mechanism has IO interface + implementations
   - **Subsystem per Mechanism**: ArmSubsystem, IntakeSubsystem, etc.
   - **Superstructure Coordinator**: High-level state machine
   - **Constants Organization**: Nested static classes by subsystem
   - **Factory Pattern**: Command factories in Superstructure
   - **Singleton Pattern**: OdometryThread
   - **Utility Classes**: Static helper methods (MathHelpers, SignalUtils)

5. **Dependency Injection**
   - Subsystems receive IO implementations via constructor
   - Allows swapping real/simulation implementations
   - Enables testing without hardware

**Skills Students Need**:
1. Understand package structure
2. Navigate multi-file projects
3. Recognize architecture patterns
4. Follow naming conventions
5. Organize code logically
6. Separate concerns (subsystem vs IO vs command)

---

### Documentation Standards

**Observed Documentation Practices**:

1. **Javadoc Usage**
   - Most classes have Javadoc
   - Public methods often documented
   - Private methods less consistently documented
   - Some files more thorough than others

2. **Comment Types**
   - Javadoc (`/** */`) for public APIs
   - Single-line (`//`) for inline explanations
   - Multi-line (`/* */`) occasionally
   - TODO comments present in Constants.java

3. **External Documentation**
   - 8-part tutorial series in docs/tutorial/
   - README.md for navigation
   - Glossary and quick reference
   - State machine diagrams

4. **License Headers**
   - BSD 3-Clause license on each file
   - Consistent header format
   - AdvantageKit and WPILib licenses included

**Documentation Quality Examples**:

**Good Example** (from Main.java):
```java
/**
 * Do NOT add any static variables to this class, or any initialization at all. Unless you know what
 * you are doing, do not modify this file except to change the parameter class to the startRobot
 * call.
 */
```

**Minimal Example** (from some files):
```java
// Just basic class-level Javadoc with no parameter documentation
```

**Skills Students Need**:
1. Write class-level Javadoc
2. Write method-level Javadoc
3. Use @param and @return tags
4. Write helpful inline comments
5. Balance over-commenting vs under-commenting
6. Document "why" not just "what"

---

### Build & Deployment

**Build System (Gradle)**:

**Key Files**:
- [build.gradle](build.gradle) - Main build configuration
- [settings.gradle](settings.gradle) - Repository settings
- [gradle/wrapper/](gradle/wrapper/) - Gradle wrapper files
- [gradlew](gradlew) - Unix wrapper script
- [gradlew.bat](gradlew.bat) - Windows wrapper script

**Important Build Concepts**:
1. **Dependencies**: Managed in build.gradle
2. **Plugins**: GradleRIO for FRC deployment
3. **Tasks**: build, deploy, test, simulateJava
4. **Custom Tasks**: replayWatch for AdvantageKit

**Common Commands Students Need**:
```bash
./gradlew build           # Compile code
./gradlew deploy          # Deploy to robot
./gradlew simulateJava    # Run simulation
./gradlew test            # Run tests
./gradlew clean           # Clean build artifacts
```

**Skills Students Need**:
1. Understand build vs deploy
2. Run Gradle tasks
3. Read build errors
4. Add dependencies (basic)
5. Understand vendor dependencies

---

### CI/CD (Continuous Integration)

**GitHub Actions Configuration**:

**File**: [.github/workflows/build.yml](.github/workflows/build.yml)

**What It Does**:
1. Triggers on push and pull requests
2. Uses WPILib Docker container
3. Runs `./gradlew build`
4. Verifies code compiles

**Skills Students Need**:
1. Understand what CI is
2. Read CI results
3. Fix build failures
4. Understand why CI matters for teams

**Potential Enhancements** (not currently implemented):
- Run tests in CI
- Check code style
- Upload build artifacts
- Deploy documentation

---

### IDE & Development Tools

**VS Code Configuration**:

**Files**:
- [.vscode/settings.json](.vscode/settings.json) - IDE settings
- [.vscode/launch.json](.vscode/launch.json) - Debug configurations

**WPILib Integration**:
- Command palette (Ctrl+Shift+P / Cmd+Shift+P)
- WPILib commands (deploy, simulate, etc.)
- Integrated debugging
- IntelliSense for Java

**Skills Students Need**:
1. Navigate project in IDE
2. Use IntelliSense (autocomplete)
3. Find/replace across files
4. Use integrated terminal
5. Basic debugging (breakpoints)
6. WPILib command palette

---

### Collaboration & Teamwork Skills

**Required for FRC Teams**:

1. **Code Review**
   - Reading others' code
   - Providing constructive feedback
   - Accepting feedback
   - Understanding pull request workflow

2. **Communication**
   - Documenting changes
   - Writing clear commit messages
   - Asking for help
   - Explaining code to teammates

3. **Division of Labor**
   - Multiple people working on same codebase
   - Not stepping on each other's toes
   - Merging changes
   - Resolving conflicts

4. **Testing Before Commit**
   - Verify code compiles
   - Test on robot (if possible)
   - Don't break main branch
   - Use branches for features

---

## File-by-File Java Concept Inventory

*For complete file-by-file analysis with all Java concepts, see the detailed analysis provided separately. This includes all 41 files with concepts listed from basic to advanced.*

**Summary Statistics**:
- **Simplest Files** (5-15 concepts): IODisabled files, ExampleSubsystem
- **Moderate Files** (15-30 concepts): Most subsystems, simple commands, hardware IOs
- **Complex Files** (30-50 concepts): RobotContainer, DriveSubsystem, Superstructure
- **Most Complex Files** (50+ concepts): Constants, OdometryThread, SelectWithFallbackCommand, GyroIOPigeon

---

## Appendix: Quick Reference Tables

### Java Concept to File Reference

| To Learn About... | Look At File... | Line Reference |
|-------------------|----------------|----------------|
| main method | Main.java | 24 |
| Simple class | ArmIODisabled.java | 3 |
| Constructor | BeamBreak.java | 12 |
| Getter method | BeamBreak.java | 16 |
| Static method | MathHelpers.java | 13 |
| Interface | ArmIO.java | 5 |
| Interface implementation | ArmIOHardware.java | 14 |
| Inheritance | Robot.java | 35 |
| Method overriding | Robot.java | 43 |
| Arrays | DriveSubsystem.java | 20 |
| For loop | DriveSubsystem.java | 74 |
| Enhanced for loop | DriveSubsystem.java | 82 |
| If-else | Robot.java | 42 |
| Enum (basic) | Constants.java | 35 |
| Enum (advanced) | Constants.java | 65 |
| Lambda | IndexSubsystem.java | 26 |
| Method reference | Main.java | 24 |
| Stream | GyroIOPigeon.java | 37 |
| Generics | SelectWithFallbackCommand.java | 20 |
| Threading | OdometryThread.java | 29 |
| Singleton | OdometryThread.java | 37 |
| Factory pattern | Autos.java | 12 |

---

## Conclusion

This curriculum research provides a comprehensive foundation for teaching Java to FRC students starting from zero. The 37-phase sequence builds systematically from absolute basics to professional-level Java, using real robot code as examples throughout.

**Key Recommendations**:

1. **Start Slow**: Spend adequate time on Phases 1-9 (foundation tier). Students who rush here struggle later.

2. **Use Real Files**: Every concept is demonstrated in actual robot code, making learning relevant.

3. **Sequence Matters**: Each phase builds on previous phases. Don't skip ahead.

4. **Separate Java from Robot**: Complete Java fundamentals before introducing FRC concepts.

5. **Hands-On Practice**: Reading code is not enough. Students must write code at each phase.

6. **Revisit Files**: Same files appear in multiple phases at different complexity levels.

7. **Plan Long-Term**: Budget 18-22 weeks for Java fundamentals alone. FRC concepts come after.

**Next Steps**:
1. Use this document to create lesson plans for each phase
2. Develop practice exercises for each concept
3. Create assessments to verify understanding
4. Build the robot concepts tutorial (Tutorial 2)
5. Develop the synthesis tutorial (Tutorial 3)

---

**Document Version**: 1.0
**Last Updated**: 2025-11-16
**Maintained By**: FRC Team 1076 - PiHi Samurai
