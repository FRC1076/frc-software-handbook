# Prompt: Build Java Fundamentals Tutorial for FRC Students (Two-Track Approach)

## Context & Background

You are building an interactive, beginner-friendly Java programming tutorial using Docusaurus. This tutorial is designed for **9th-grade students** who are new to FIRST Robotics Competition (FRC) and may be taking their first programming course. The tutorial uses a real FRC robot codebase (Team 1076's 2025-Bebop robot) as the foundation for all examples.

### The Problem We're Solving

Existing FRC documentation often starts with advanced concepts (like hardware abstraction patterns and subsystem architecture) before students understand basic Java. This tutorial takes the opposite approach: **get students reading robot code as quickly as possible**, then provide deeper optional modules for those who want to master the concepts.

### Key Constraint

**DO NOT teach robot concepts yet.** This tutorial focuses exclusively on Java fundamentals. Robot-specific concepts (WPILib, commands, subsystems, hardware, etc.) will be covered in separate follow-up tutorials. Students need to understand Java first.

---

## Target Audience

### Student Persona: "Alexis"

**Background:**
- 9th grader (14-15 years old)
- Joined FRC team this year
- May have taken a basic intro to programming class (or may not have)
- Excited about robots but intimidated by code
- Has seen code on GitHub but doesn't understand it yet
- Learns best with hands-on examples and clear explanations

**Technical Level:**
- **Varied baseline**: Some may be complete beginners, others may know Python/JavaScript
- Wants to start contributing to robot code ASAP
- May not have patience for long theoretical lessons
- Learns by doing and reading real code

**Learning Goals:**
- **Primary**: Read and understand the robot codebase quickly
- **Secondary**: Write Java code confidently
- **Tertiary**: Master Java for complex contributions

**Learning Style:**
- Prefers quick wins and immediate applicability
- Will dive deeper on topics that interest them
- Wants to skip topics they already know
- Likes having reference material to return to
- Values real-world examples over toy programs

---

## Tutorial Philosophy

### Two-Track Approach

This tutorial serves different needs through two learning paths:

#### Track 1: Quick Start (4 hours)
**Goal**: Get students reading and understanding robot code ASAP

**Format**:
- Read-through lessons (not full courses)
- Minimal mandatory exercises
- Focus on "just enough" Java to comprehend the codebase
- Heavy use of actual robot code examples
- Each section builds on the last in a linear path

**Outcome**: Students can open any file in the 2025-Bebop repo and understand what's happening at a Java syntax level

#### Track 2: Deep Dive Modules (optional, self-paced)
**Goal**: Master specific Java concepts thoroughly

**Format**:
- Standalone modules (can be taken in any order)
- Comprehensive coverage of each topic
- Optional exercises and projects
- Reference-style documentation
- Link back to robot code examples

**Outcome**: Students have professional-level understanding of Java concepts

### Design Principles

1. **Read-through format**: Not a course with mandatory checkpoints
2. **Reference-friendly**: Easy to jump to specific topics or return later
3. **Progressive disclosure**: Start simple, reveal complexity gradually
4. **Skippable content**: Students with experience can jump ahead
5. **Code playgrounds**: Use Docusaurus interactive code features
6. **Optional assessments**: Quizzes and exercises available but not required
7. **Real code only**: All examples from actual robot codebase

---

## Quick Start Track (4 Hours)

### Structure & Time Allocation

```
Quick Start (Total: 4 hours)
├── 1. Setup (30 min)
│   └── Install JDK, VS Code, verify with Hello World
├── 2. Java Basics (45 min)
│   └── Variables, types, operators, basic syntax
├── 3. Classes & Objects (45 min)
│   └── What they are, how to create/use them
├── 4. Methods & Constructors (30 min)
│   └── How to call and create methods
├── 5. Inheritance & Interfaces (30 min)
│   └── Why robot code uses these patterns
├── 6. Reading Robot Code (45 min)
│   └── Walkthrough of real files from codebase
└── 7. What's Next (15 min)
    └── Guide to Deep Dive modules
```

### Content Requirements for Quick Start

#### 1. Setup (30 minutes)

**File**: `quick-start/setup.md`

**Content**:
- Install Java 17 (link to installers, brief steps)
- Install VS Code (link, brief steps)
- Open the 2025-Bebop repository in VS Code
- Write and run a "Hello World" program to verify setup
- **No deep explanation** - just get it working

**Visual aids**:
- Screenshots of installation steps
- Screenshot of VS Code with robot repo open
- Screenshot of Hello World running

---

#### 2. Java Basics (45 minutes)

**File**: `quick-start/java-basics.md`

**Content** (all taught through robot code examples):

**Variables & Types**:
```java
// From ArmIODisabled.java
double setpoint = 0;
```
- What a variable is (storage for data)
- Types: `int` (whole numbers), `double` (decimals), `boolean` (true/false)
- How to declare and initialize

**Operators**:
```java
// From ArmIOHardware.java
double gearRatio = 72.0 / 18.0;
```
- Basic math: `+`, `-`, `*`, `/`
- Comparisons: `==`, `!=`, `<`, `>`
- Why operators matter in robot code (calculating positions, speeds)

**Strings**:
```java
// From Main.java
String robotName = "Bebop";
```
- Text in quotes
- When robots use strings (logging, debugging)

**Key Message**: You just learned enough to read most variable declarations in the robot code!

---

#### 3. Classes & Objects (45 minutes)

**File**: `quick-start/classes-and-objects.md`

**Content**:

**What's a Class?**:
```java
// From BeamBreak.java
public class BeamBreak {
    DigitalInput sensor;

    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
    }
}
```
- A class is a blueprint for creating objects
- Think of it like a template or recipe
- In robot code: `BeamBreak` is a blueprint for sensor wrappers

**What's an Object?**:
```java
// Creating an object from the class
BeamBreak intakeSensor = new BeamBreak(5);
```
- An object is a specific instance created from a class
- You can create many objects from one class
- In robot code: Each sensor is a different object

**Instance Variables** (fields):
```java
DigitalInput sensor;  // This belongs to each BeamBreak object
```
- Data that each object stores
- Different objects can have different values

**The `this` Keyword**:
```java
this.sensor = sensor;  // "this object's sensor field"
```
- Refers to the current object
- Used to clarify which variable you mean

**Access Modifiers**:
- `public` - anyone can use it
- `private` - only this class can use it
- In robot code: keeps implementation details hidden

**Key Message**: Classes are blueprints, objects are the actual things. The robot has many subsystem objects created from subsystem classes!

---

#### 4. Methods & Constructors (30 minutes)

**File**: `quick-start/methods-and-constructors.md`

**Content**:

**Methods** (functions that do things):
```java
// From BeamBreak.java
public BooleanSupplier getSupplier() {
    return () -> !sensor.get();
}
```
- Methods perform actions or return information
- Syntax: `returnType methodName(parameters) { ... }`
- In robot code: Methods control motors, read sensors, etc.

**Constructors** (special methods that create objects):
```java
public BeamBreak(int channel) {
    sensor = new DigitalInput(channel);
}
```
- Same name as the class
- Called when you use `new`
- Sets up the object's initial state
- In robot code: Constructors configure hardware

**Calling Methods**:
```java
boolean hasGamePiece = intakeSensor.getSupplier().getAsBoolean();
```
- Use dot notation: `object.method()`
- Methods can call other methods (method chaining)

**Static vs Instance**:
```java
// From MathHelpers.java
public static double clamp(double value, double min, double max) {
    // ...
}
```
- `static` methods belong to the class (call with `ClassName.method()`)
- Instance methods belong to objects (call with `object.method()`)
- In robot code: Utility methods are static, subsystem methods are instance

**Key Message**: Methods are actions. Constructors initialize objects. You'll see both everywhere in robot code!

---

#### 5. Inheritance & Interfaces (30 minutes)

**File**: `quick-start/inheritance-and-interfaces.md`

**Content**:

**Inheritance** (`extends`):
```java
// From Robot.java
public class Robot extends LoggedRobot {
```
- A class can inherit from another class
- Gets all the parent's methods and fields
- Can override parent methods
- In robot code: Our Robot extends WPILib's LoggedRobot to get robot functionality

**Interfaces** (`implements`):
```java
// From ArmIOHardware.java
public class ArmIOHardware implements ArmIO {
```
- An interface is a contract: "I promise to provide these methods"
- A class can implement multiple interfaces
- In robot code: IO pattern uses interfaces heavily

**Why Robot Code Uses This Pattern**:
```java
// The interface defines what methods exist
public interface ArmIO {
    void setPosition(double position);
}

// Real hardware implementation
public class ArmIOHardware implements ArmIO {
    // Controls actual motors
}

// Disabled/simulation implementation
public class ArmIODisabled implements ArmIO {
    // Does nothing (for testing without robot)
}
```
- Same interface, different implementations
- Subsystems work with the interface, don't care which implementation
- Lets us test code without a robot!

**Method Overriding**:
```java
@Override
public void setPosition(double position) {
    // Custom implementation
}
```
- `@Override` annotation marks overridden methods
- You'll see this everywhere in robot code

**Key Message**: Inheritance and interfaces let robot code be flexible and testable. The IO pattern is used in every subsystem!

---

#### 6. Reading Robot Code (45 minutes)

**File**: `quick-start/reading-robot-code.md`

**Content**: Guided walkthrough of actual files, building in complexity

**Walkthrough 1: Simple File** - `ArmIODisabled.java`
```java
package frc.robot.subsystems.arm;

public class ArmIODisabled implements ArmIO {

    double setpoint = 0;

    @Override
    public void setPosition(double position) {
        setpoint = position;
    }
}
```

**Line-by-line explanation**:
- Line 1: Package declaration (where this file lives)
- Line 3: Class definition, implements ArmIO interface
- Line 5: Instance variable (stores data)
- Line 7: Annotation (marks overridden method)
- Line 8: Method that sets the position

**What you now understand**:
✅ Package organization
✅ Interface implementation
✅ Variables
✅ Methods
✅ Override annotation

**Walkthrough 2: Slightly More Complex** - `IndexSubsystem.java`
```java
public class IndexSubsystem extends SubsystemBase {
    private final IndexIO io;

    public IndexSubsystem(IndexIO io) {
        this.io = io;
    }

    public Command runVolts(double volts) {
        return this.run(() -> io.setVoltage(volts));
    }
}
```

**Breaking it down**:
- Extends `SubsystemBase` (inheritance - gets subsystem behavior)
- Private final field (encapsulation - stores IO implementation)
- Constructor (receives IO implementation - dependency injection)
- Method returning Command (creates commands for robot actions)
- Lambda expression `() -> ...` (we'll learn more in Deep Dive)

**What you now understand**:
✅ Inheritance (extends)
✅ Private fields
✅ Constructors with parameters
✅ The `this` keyword
✅ Method chaining
✅ Basic lambda syntax (preview)

**Walkthrough 3: Complete Subsystem** - `ArmSubsystem.java`

Walk through sections:
- Instance variables (what the arm remembers)
- Constructor (how it's set up)
- Methods (what it can do)
- Periodic method (runs every 20ms)
- How it uses the IO layer

**Walkthrough 4: The IO Pattern**

Compare side-by-side:
- `ArmIO.java` (interface)
- `ArmIOHardware.java` (real implementation)
- `ArmIODisabled.java` (disabled implementation)

Show how subsystem doesn't care which implementation it has.

**Quick Reference: Common Patterns**

Provide a cheat sheet of patterns students will see:
```java
// Constructor pattern
public ClassName(Parameter param) {
    this.field = param;
}

// Getter pattern
public Type getValue() {
    return value;
}

// Setter pattern
public void setValue(Type value) {
    this.value = value;
}

// Override pattern
@Override
public void methodName() {
    // implementation
}

// Static utility pattern
public static Type helperMethod(params) {
    // calculation
}
```

**Key Message**: You can now read most of the robot code! You might not understand every detail, but you can follow the structure and logic.

---

#### 7. What's Next (15 minutes)

**File**: `quick-start/whats-next.md`

**Content**:

**Congratulations!** 🎉

In just 4 hours, you've learned enough Java to:
- ✅ Read and understand the robot codebase
- ✅ Follow code structure and organization
- ✅ Recognize common patterns
- ✅ Make simple code modifications
- ✅ Ask better questions when stuck

**What You Can Do Now**:
1. Browse the robot code repository with understanding
2. Follow along when team members discuss code
3. Make simple changes to constants or parameters
4. Understand error messages better
5. Start learning robot-specific concepts (WPILib, commands, etc.)

**Where to Go from Here**:

**Option 1: Start Learning Robot Concepts**
- You have enough Java! Move on to the Robot Programming tutorial
- Learn about WPILib, commands, subsystems, hardware
- Start contributing to robot code

**Option 2: Deepen Your Java Knowledge**
- Explore the Deep Dive modules on specific topics
- Master concepts you found confusing
- Learn advanced Java features used in the code
- Complete optional projects and exercises

**Option 3: Both!**
- Learn robot concepts while referring back to Java modules as needed
- Use Deep Dive modules as a reference when you encounter unfamiliar Java

**Recommended Deep Dive Modules** (based on robot code complexity):

**High Priority** (you'll see these a lot):
- Module 07: Interfaces - Understand the IO pattern deeply
- Module 08: Arrays & Collections - Swerve modules, sensor data
- Module 09: Enums - State machines, mechanism states
- Module 11: Lambda Expressions - Command factories, suppliers

**Medium Priority** (useful for contributions):
- Module 06: Inheritance - Subsystem hierarchy
- Module 10: Generics - Type safety in collections
- Module 15: Design Patterns - Singleton, factory, etc.

**Lower Priority** (advanced topics):
- Module 12: Streams - Data processing
- Module 16: Concurrency - Odometry threading
- Module 17: Annotations - AdvantageKit logging

**Interactive Features** (Use Docusaurus):
- [ ] "Test your knowledge" (expandable quiz - optional)
- [ ] "Explore a file" (link to File Index with complexity ratings)
- [ ] "See it in action" (link to code playground with robot examples)

---

## Deep Dive Modules (Optional, Self-Paced)

### Module Structure

Each module is standalone and follows this structure:

```
module-XX-topic-name/
├── index.md                    # Module overview & learning objectives
├── concept-1.md                # Individual concept pages
├── concept-2.md
├── concept-3.md
├── examples-from-code.md       # Real examples from robot codebase
└── exercises.md                # Optional practice (expandable)
```

### Module Index Page Template

```markdown
---
sidebar_position: X
---

# Module XX: [Topic Name]

## What You'll Learn

[2-3 sentences describing module content]

## Prerequisites

- [Link to prerequisite modules or Quick Start sections]
- Recommended if you've completed: [other modules]

## Why This Matters for Robot Code

[2-3 sentences connecting to robot programming - specific examples]

## In This Module

1. [Concept 1](./concept-1.md)
2. [Concept 2](./concept-2.md)
3. [Concept 3](./concept-3.md)
4. [Examples from Robot Code](./examples-from-code.md)
5. [Optional Exercises](./exercises.md)

## Estimated Time

**Read-through**: XX minutes
**With exercises**: XX minutes

## Quick Start Covered This?

<details>
<summary>What Quick Start already taught you</summary>

[Brief recap of relevant Quick Start content]

This module goes deeper by covering:
- [Additional depth point 1]
- [Additional depth point 2]

</details>

## Jump to Section

- Need the basics? Start with [Concept 1]
- Already familiar? Skip to [Examples from Code]
- Want practice? Go to [Exercises]
```

---

### List of All 17 Deep Dive Modules

#### Module 01: Variables & Types
**Topics**: Primitives, reference types, wrapper classes, type casting, literals, constants
**Files**: ArmIODisabled.java, Constants.java, MathHelpers.java
**Time**: 30-45 min read

#### Module 02: Operators & Expressions
**Topics**: Arithmetic, comparison, logical, bitwise, operator precedence, compound assignment
**Files**: ArmIOHardware.java, MathHelpers.java, ArmSubsystem.java
**Time**: 20-30 min read

#### Module 03: Control Flow
**Topics**: if/else, switch, for loops, while loops, enhanced for, break/continue
**Files**: DriveSubsystem.java, Robot.java, ArmSubsystem.java
**Time**: 30-40 min read

#### Module 04: Classes & Objects
**Topics**: Defining classes, constructors, instance vs static, this keyword, access modifiers, encapsulation
**Files**: BeamBreak.java, IndexSubsystem.java, all subsystems
**Time**: 45-60 min read

#### Module 05: Methods
**Topics**: Declaration, parameters, return types, overloading, varargs, scope
**Files**: MathHelpers.java, all subsystems, BeamBreak.java
**Time**: 30-40 min read

#### Module 06: Inheritance
**Topics**: extends, super, method overriding, polymorphism, abstract classes
**Files**: Robot.java, ExampleSubsystem.java, all subsystems
**Time**: 45-60 min read

#### Module 07: Interfaces
**Topics**: Defining interfaces, implementing, multiple interfaces, default methods, why IO pattern works
**Files**: All IO interfaces and implementations (ArmIO, IndexIO, etc.)
**Time**: 60-75 min read
**Priority**: HIGH - Core to robot code architecture

#### Module 08: Arrays & Collections
**Topics**: Arrays, ArrayList, HashMap, Queue, iteration, when to use each
**Files**: DriveSubsystem.java, GyroIO.java, Constants.java
**Time**: 45-60 min read
**Priority**: HIGH - Used throughout robot code

#### Module 09: Enums
**Topics**: Basic enums, enums with fields/constructors, switch with enums, state machines
**Files**: Constants.java (RobotMode, MechanismState)
**Time**: 30-45 min read
**Priority**: HIGH - Robot states everywhere

#### Module 10: Generics
**Topics**: Generic classes, generic methods, type parameters, wildcards, type safety
**Files**: SelectWithFallbackCommand.java, TriConsumer.java, collections
**Time**: 45-60 min read

#### Module 11: Lambda Expressions
**Topics**: Functional interfaces, lambda syntax, method references, Supplier/Consumer/etc, closures
**Files**: RobotContainer.java, IndexSubsystem.java, SignalUtils.java
**Time**: 45-60 min read
**Priority**: HIGH - Command factories use these

#### Module 12: Streams
**Topics**: Stream creation, map/filter/collect, method chaining, when to use streams
**Files**: GyroIOPigeon.java, ModuleIOHardware.java, GyroIONavX.java
**Time**: 45-60 min read

#### Module 13: Exception Handling
**Topics**: try/catch/finally, throwing exceptions, checked vs unchecked, creating exceptions
**Files**: MathHelpers.java, Autos.java
**Time**: 30-40 min read

#### Module 14: Nested Classes
**Topics**: Static nested, inner classes, anonymous classes, local classes, when to use
**Files**: Constants.java, Superstructure.java, IO interfaces
**Time**: 30-45 min read

#### Module 15: Design Patterns
**Topics**: Singleton, factory, builder, dependency injection, command pattern
**Files**: OdometryThread.java, Autos.java, Superstructure.java, IO pattern
**Time**: 60-75 min read

#### Module 16: Concurrency
**Topics**: Thread basics, thread safety, synchronized, concurrent collections, odometry threading
**Files**: OdometryThread.java, ModuleIOHardware.java, GyroIOPigeon.java
**Time**: 45-60 min read

#### Module 17: Annotations
**Topics**: Built-in annotations, @Override, @FunctionalInterface, custom annotations, AdvantageKit @AutoLog
**Files**: Throughout codebase, IO interfaces
**Time**: 20-30 min read

---

## Guided Code Tours

### Purpose

Guided tours walk students through complete files or subsystems, explaining both the Java concepts AND how they work together (but still not robot-specific concepts).

### Tour Structure

Each tour:
1. **Overview**: What this file/subsystem does
2. **Line-by-line walkthrough**: With expandable explanations
3. **Java concepts used**: Links to relevant modules
4. **Architecture patterns**: How it fits in the codebase
5. **Try it yourself**: Suggested modifications to experiment with

### Recommended Tours

#### Tour 01: Simple Subsystem (`IndexSubsystem.java`)
- **Why**: Simplest complete subsystem
- **Java concepts**: Classes, constructors, methods, inheritance, interfaces, lambdas
- **Time**: 15-20 min

#### Tour 02: IO Pattern (`ArmIO + implementations`)
- **Why**: Core architectural pattern
- **Java concepts**: Interfaces, multiple implementations, polymorphism
- **Time**: 25-30 min

#### Tour 03: Hardware Abstraction (`ModuleIO + implementations`)
- **Why**: More complex IO example
- **Java concepts**: Generics, collections, streams, concurrency
- **Time**: 30-40 min

#### Tour 04: State Machine (`Superstructure.java`)
- **Why**: Coordinator pattern, state management
- **Java concepts**: Enums, Maps, inner classes, factory pattern
- **Time**: 40-50 min

#### Tour 05: Swerve Drive (`DriveSubsystem.java`)
- **Why**: Complex subsystem with arrays
- **Java concepts**: Arrays, loops, methods, coordination
- **Time**: 35-45 min

#### Tour 06: Complete Mechanism (Arm: subsystem + IO + hardware)
- **Why**: See full stack of a mechanism
- **Java concepts**: Everything together
- **Time**: 45-60 min

---

## Reference Section

### Reference Pages (All Skimmable, Ctrl+F Friendly)

#### 1. Glossary (`reference/glossary.md`)
- Alphabetical list of all Java terms
- Brief definitions with links to modules
- Example for each term
- "See also" cross-references

#### 2. Syntax Quick Reference (`reference/syntax-quick-reference.md`)
- One-page cheat sheet of common patterns
- Side-by-side comparisons
- Printable PDF version
- Categories: Variables, Methods, Classes, Control Flow, etc.

**Example format**:
```markdown
### Creating Variables

| Pattern | Example | When to Use |
|---------|---------|-------------|
| Declare and initialize | `int speed = 100;` | Most common |
| Declare only | `double position;` | Initialize later |
| Constant | `final double MAX = 5.0;` | Value never changes |
| Multiple | `int x = 1, y = 2;` | Related variables (rare) |
```

#### 3. File Index (`reference/file-index.md`)
- All 41 files from codebase
- Categorized by complexity (Beginner/Intermediate/Advanced)
- Concepts demonstrated in each file
- "Ready to read this when you've learned: [concepts]"
- Direct links to GitHub

**Example entry**:
```markdown
### BeamBreak.java (Beginner)

**Complexity**: ⭐ Beginner
**Lines of Code**: 20
**Java Concepts**: Classes, constructors, instance variables, methods, getters, lambdas (simple)

**You're ready to read this if you know**:
- ✅ What a class is
- ✅ What a constructor does
- ✅ How to call methods
- ✅ Basic lambda syntax (or skip that line)

**What this file does** (Java perspective):
A simple wrapper class that stores a sensor object and provides methods to access it.

**Links**:
- [View on GitHub](link)
- [Quick Start coverage](../quick-start/classes-and-objects.md)
- [Deep Dive: Module 04](../deep-dive/module-04-classes-objects/)
```

#### 4. Concept by File (`reference/concept-by-file.md`)
- Reverse index: "Where can I see X in the code?"
- For each concept, list files that use it
- Sorted by difficulty

**Example**:
```markdown
## Lambda Expressions

**Simple examples**:
- IndexSubsystem.java:26 - `() -> io.setVoltage(volts)`
- IntakeSubsystem.java:24 - `() -> setVoltage(12.0)`

**Intermediate examples**:
- RobotContainer.java:45 - `() -> -controller.getLeftY()`
- SignalUtils.java:12 - `() -> encoder.getPosition()`

**Advanced examples**:
- GyroIOPigeon.java:37 - `(Long value) -> value/1e6`
- Superstructure.java:89 - Lambda with method references
```

#### 5. Common Errors (`reference/common-errors.md`)
- Top 30 errors students will encounter
- Actual error message text
- What it means in plain language
- How to fix it
- Which module teaches the relevant concept

**Example entry**:
```markdown
### Error: "cannot find symbol"

**What you'll see**:
\```
error: cannot find symbol
  symbol:   class BeamBreak
  location: class RobotContainer
\```

**What it means**:
Java can't find the class you're trying to use. It doesn't know what `BeamBreak` is.

**Common causes**:
1. ❌ You misspelled the class name (check capitalization!)
2. ❌ You forgot to import the class
3. ❌ The file isn't in the expected package
4. ❌ You haven't compiled the code yet

**How to fix**:
1. Check spelling and capitalization
2. Add import: `import lib.hardware.BeamBreak;`
3. Let VS Code auto-import (Ctrl+Shift+O)
4. Run build: `./gradlew build`

**Learn more**: [Module 04: Classes & Objects](../deep-dive/module-04-classes-objects/)
```

#### 6. Keyboard Shortcuts (`reference/keyboard-shortcuts.md`)
- Essential VS Code shortcuts
- Organized by task (navigation, editing, running, debugging)
- Platform-specific (Windows/Mac/Linux)
- Printable cheat sheet

#### 7. Java vs Other Languages (`reference/java-vs-other-languages.md`)
- For students who know Python/JavaScript/C++
- Side-by-side comparisons
- "If you know X in Python, it's Y in Java"
- Can skip intro content and jump to differences

---

## Practice Section (All Optional)

### Philosophy

Practice is optional but valuable. Make it:
- **Engaging**: Real-world-ish problems
- **Scaffolded**: Starter code provided
- **Expandable**: Solutions hidden by default
- **Connected**: Reference back to robot code patterns

### Practice Structure

#### Exercises by Module (`practice/exercises-by-module.md`)
- Small exercises for each Deep Dive module
- 3-5 exercises per module
- Increasing difficulty
- Starter code provided
- Solutions available (expandable)

**Example**:
```markdown
## Module 07: Interfaces - Exercises

### Exercise 1: Create a Motor Interface (Easy)

Create an interface called `Motor` with these methods:
- `void setSpeed(double speed)`
- `double getSpeed()`
- `void stop()`

Then create a class `SimulatedMotor` that implements it.

<details>
<summary>Starter Code</summary>

\```java
public interface Motor {
    // TODO: Add methods here
}

public class SimulatedMotor implements Motor {
    // TODO: Implement methods here
}
\```

</details>

<details>
<summary>Solution</summary>

\```java
public interface Motor {
    void setSpeed(double speed);
    double getSpeed();
    void stop();
}

public class SimulatedMotor implements Motor {
    private double speed = 0;

    @Override
    public void setSpeed(double speed) {
        this.speed = speed;
    }

    @Override
    public double getSpeed() {
        return speed;
    }

    @Override
    public void stop() {
        speed = 0;
    }
}
\```

</details>
```

#### Projects

**Project 1: Calculator** (After Modules 1-3)
- Build a simple calculator
- Practice: variables, operators, methods, control flow
- Connection: Like calculating gear ratios in robot code

**Project 2: Grade Tracker** (After Modules 4-8)
- Track student grades with classes
- Practice: classes, arrays, collections, loops
- Connection: Like tracking sensor readings over time

**Project 3: Robot State Simulator** (After Modules 9, 11)
- Simple state machine with enums
- Practice: enums, lambdas, state transitions
- Connection: Directly mirrors robot Superstructure pattern!

---

## Assessments (All Optional)

### Quiz Philosophy

- **Optional**: Not required to progress
- **Expandable**: Answers hidden by default
- **Explanatory**: Every answer explains why
- **Mixed format**: Multiple choice, true/false, code reading

### Assessment Structure

#### Quick Start Quiz (`assessments/quick-start-quiz.md`)
- 15-20 questions covering Quick Start content
- Tests ability to read code, not write from scratch
- Pass = ready for robot concepts
- Fail = recommend some Deep Dive modules

#### Module Quizzes (`assessments/module-quizzes/module-XX-quiz.md`)
- 8-12 questions per module
- Test understanding of that module's concepts
- Mix of formats
- Link to review material for wrong answers

#### Final Assessment (`assessments/final-assessment.md`)
- Comprehensive test of all Java concepts
- Code reading and analysis (not writing)
- 30-40 questions
- "Certificate" or achievement on completion

---

## Docusaurus Implementation Details

### Configuration Highlights

```js
module.exports = {
  title: 'Java for FRC Students',
  tagline: 'Learn Java by Reading Real Robot Code',

  themeConfig: {
    navbar: {
      items: [
        {label: 'Quick Start', to: '/docs/quick-start'},
        {label: 'Deep Dive', to: '/docs/deep-dive'},
        {label: 'Code Tours', to: '/docs/guided-tours'},
        {label: 'Reference', to: '/docs/reference'},
        {label: 'Practice', to: '/docs/practice'},
      ],
    },

    // Code highlighting for Java
    prism: {
      additionalLanguages: ['java'],
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
    },

    // Enable live code editing
    liveCodeBlock: {
      playgroundPosition: 'bottom',
    },
  },

  plugins: [
    '@docusaurus/plugin-ideal-image',  // Optimize images
    [
      '@docusaurus/plugin-content-docs',
      {
        sidebarPath: require.resolve('./sidebars.js'),
        editUrl: 'https://github.com/yourorg/tutorial/edit/main/',
      },
    ],
  ],
};
```

### Interactive Code Features

Use Docusaurus live code blocks for interactive examples:

````markdown
```java live
public class Example {
    public static void main(String[] args) {
        int speed = 100;
        System.out.println("Motor speed: " + speed);
    }
}
```
````

### Admonitions (Callouts)

Use liberally throughout:

```markdown
:::tip Quick Tip
You can skip this section if you already know Python!
:::

:::info Robot Connection
In the robot code, you'll see this pattern in every subsystem.
:::

:::warning Common Mistake
Don't forget to initialize your variables before using them!
:::

:::caution Before You Continue
Make sure you understand classes before moving to interfaces.
:::
```

### Tabs for Comparison

```markdown
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="java" label="Java" default>

  ```java
  public class Example {
      private int value;
  }
  ```

  </TabItem>
  <TabItem value="python" label="Python">

  ```python
  class Example:
      def __init__(self):
          self.value = 0
  ```

  </TabItem>
</Tabs>
```

---

## Writing Guidelines

### Voice & Tone

- **Conversational but professional**: Like a helpful mentor
- **Encouraging**: "Great! You just learned..."
- **Realistic**: "This is tricky at first, and that's okay"
- **Direct**: Get to the point quickly
- **Age-appropriate**: Not childish, not too formal

### Technical Explanations

#### For Quick Start (4 hours):
- **Minimal jargon**: Define terms immediately
- **Analogies sparingly**: Only when they really help
- **Just enough**: Don't explain everything
- **Forward references**: "You'll learn more about this in Deep Dive Module X"

#### For Deep Dive Modules:
- **Complete explanations**: Cover edge cases
- **Technical accuracy**: Use precise terminology
- **Multiple examples**: Show variations
- **Connect to prior learning**: "Remember from Quick Start..."

### Code Examples

**Always**:
- Use real code from 2025-Bebop codebase
- Provide file name and line numbers
- Link to GitHub
- Explain every line (at least in Quick Start)
- Show complete context (not fragments)

**Format**:
```markdown
**File**: [BeamBreak.java:12-15](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L15)

\```java showLineNumbers {13}
public BeamBreak(int channel) {
    sensor = new DigitalInput(channel);
}
\```

**Explanation**:
- Line 12: Constructor - same name as class, called when creating object
- Line 13: Creates new DigitalInput and stores in sensor field
```

---

## Quality Checklist

### Before Publishing Quick Start
- [ ] Can be completed in 4 hours by motivated student
- [ ] Uses only real robot code examples
- [ ] No robot-specific concepts explained (only Java)
- [ ] Each section builds on previous
- [ ] Code examples compile and run
- [ ] Screenshots for setup steps
- [ ] Links to Deep Dive for "learn more"
- [ ] Tested with actual 9th grader

### Before Publishing Each Module
- [ ] Standalone (doesn't require other modules)
- [ ] Clear learning objectives
- [ ] 3+ real code examples
- [ ] Optional exercises included
- [ ] Solutions expandable by default
- [ ] Links to related modules
- [ ] Estimated time accurate
- [ ] Technical accuracy verified

### Before Publishing Tours
- [ ] Complete file walkthrough
- [ ] Every Java concept identified
- [ ] Links to relevant modules
- [ ] Suggested experiments/modifications
- [ ] Tested flow (not confusing)

### Before Publishing Reference
- [ ] Comprehensive (no missing concepts)
- [ ] Easy to search/navigate
- [ ] Accurate cross-references
- [ ] Examples for each entry
- [ ] Mobile-friendly formatting

---

## Deliverables & Timeline

### Phase 1: Quick Start MVP (Week 1-2)
**Deliverable**:
- Complete Quick Start track (all 7 sections)
- Basic reference (glossary, file index for files used in Quick Start)
- Home page and navigation
- Docusaurus site deployed

**Test**: Can a 9th grader complete in 4 hours and read simple robot code files?

### Phase 2: Essential Modules (Week 3-4)
**Deliverable**:
- Module 07: Interfaces (high priority)
- Module 08: Arrays & Collections (high priority)
- Module 09: Enums (high priority)
- Module 11: Lambdas (high priority)
- Tour 01: Simple Subsystem
- Tour 02: IO Pattern

**Test**: Students who want to go deeper have resources

### Phase 3: Remaining Modules (Week 5-8)
**Deliverable**:
- Modules 01-06, 10, 12-17
- Remaining guided tours
- Complete reference section
- Practice exercises for all modules

### Phase 4: Projects & Polish (Week 9-10)
**Deliverable**:
- 3 hands-on projects
- Optional assessments/quizzes
- Visual improvements
- Student testing and feedback iteration
- Final polish

---

## Success Criteria

This tutorial succeeds when:

1. **Students can read robot code within 4 hours**
   - Open any file and understand the Java syntax
   - Recognize patterns and structure
   - Ask informed questions

2. **Students choose their own depth**
   - Some complete Quick Start and move to robot concepts
   - Others dive deep into Java mastery
   - Both paths are valid and supported

3. **Tutorial serves as ongoing reference**
   - Students return to look up concepts
   - Reference section gets heavy use
   - Modules used "just in time" when needed

4. **Students feel confident**
   - Not intimidated by code anymore
   - Ready to contribute to robot programming
   - Excited to learn more

---

## Final Reminders

### Do:
✅ Get students reading code fast
✅ Use only real robot code examples
✅ Make everything skippable/scannable
✅ Provide optional depth
✅ Connect Java concepts to robot code (without teaching robot concepts)
✅ Test with real 9th graders
✅ Iterate based on feedback

### Don't:
❌ Teach WPILib/robot concepts (save for next tutorial)
❌ Make quizzes/exercises mandatory
❌ Use toy examples when robot code would work
❌ Assume any prior knowledge in Quick Start
❌ Make modules dependent on each other
❌ Bury important content in walls of text
