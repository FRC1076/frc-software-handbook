---
sidebar_position: 3
---

# Guided Code Tours

Step-by-step walkthroughs of real robot code from the [2025-Bebop](https://github.com/frc1076/2025-Bebop) repository.

## What are Guided Tours?

Guided tours take you line-by-line through actual robot code, explaining every Java concept as it appears. Unlike the Deep Dive modules which teach concepts in isolation, these tours show how concepts work together in real code.

## How to Use These Tours

1. **Pick a tour at your level** (see recommendations below)
2. **Open the file on GitHub** using the provided link
3. **Read along** as we explain each section
4. **Ask yourself questions** as you read (we provide prompts)
5. **Try modifying** the code on your own robot

:::tip Best Practice
Have the actual file open in another tab/window so you can see the full context while reading the tour.
:::

## Available Tours

### Beginner Tours

Perfect after completing the Quick Start track.

#### [Tour 1: BeamBreak Sensor](./tour-01-beambreak.md)
**File**: [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) (⭐ Beginner)

**You'll see**:
- Simple class structure
- Constructor with parameter
- Lambda expression (preview)
- BooleanSupplier return type

**Time**: 10 minutes

**Prerequisites**: Quick Start modules 1-3

---

### Intermediate Tours

For students who've completed some Deep Dive modules.

#### Tour 2: IndexSubsystem (Coming Soon)
**File**: [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) (⭐⭐ Intermediate)

**You'll see**:
- Inheritance (extends SubsystemBase)
- Private fields and IO pattern
- Constructor calling super()
- Command factory methods
- Lambda expressions in practice

**Time**: 20 minutes

**Prerequisites**:
- Module 07: Interfaces
- Module 10: Lambda Expressions (or Quick Start preview)

---

#### Tour 3: Understanding the IO Pattern (Coming Soon)
**Files**:
- [`IntakeIO.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIO.java#L9-L24) (interface)
- [`IntakeIODisabled.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIODisabled.java#L7-L19) (disabled)
- [`IntakeIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java#L16-L42) (hardware)

**You'll see**:
- Interface definition pattern
- Inner classes for inputs
- Default methods
- Empty implementations for simulation
- Real hardware control with REV Spark Max

**Time**: 25 minutes

**Prerequisites**: Module 07: Interfaces

---

### Advanced Tours

For students comfortable with high-priority modules.

#### Tour 4: RobotContainer - Wiring It All Together (Coming Soon)
**File**: [`RobotContainer.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/RobotContainer.java#L61-L130) (⭐⭐⭐⭐ Very Advanced)

**You'll see**:
- Creating all subsystems
- Controller button bindings
- Lambda expressions everywhere
- Supplier pattern for dynamic values
- Autonomous command selection
- How the entire robot code connects

**Time**: 30 minutes

**Prerequisites**:
- Module 07: Interfaces
- Module 10: Lambda Expressions
- Tours 2 & 3

---

#### Tour 5: GyroIOPigeon - Advanced Concepts (Coming Soon)
**File**: [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) (⭐⭐⭐⭐⭐ Expert)

**You'll see**:
- Generics with CTRE APIs (`StatusSignal<Angle>`)
- Thread-safe collections (`ConcurrentLinkedQueue<Double>`)
- ArrayList processing
- Odometry thread integration
- Complex sensor management

**Time**: 35 minutes

**Prerequisites**:
- Module 08: Arrays & Collections
- Module 11: Generics
- Module 07: Interfaces

---

## Recommended Learning Paths

### Path 1: Complete Beginner
1. Complete Quick Start track
2. ✅ Tour 1: BeamBreak
3. Module 07: Interfaces
4. ✅ Tour 3: IO Pattern
5. Module 10: Lambdas
6. ✅ Tour 2: IndexSubsystem

### Path 2: After High-Priority Modules
1. Complete modules 7, 8, 9, 10
2. ✅ Tour 2: IndexSubsystem
3. ✅ Tour 3: IO Pattern
4. ✅ Tour 4: RobotContainer

### Path 3: Advanced Student
1. Complete all Deep Dive modules
2. ✅ Tour 4: RobotContainer
3. ✅ Tour 5: GyroIOPigeon
4. Explore expert files independently

---

## What Makes Tours Different from Modules?

| Modules | Tours |
|---------|-------|
| Teach one concept thoroughly | Show many concepts working together |
| Use simple examples | Use real robot code |
| Build understanding | Build reading skills |
| Theory-focused | Practice-focused |
| Prerequisite for tours | Applied during tours |

**Use both!** Modules teach concepts, tours show you how to recognize and read them in real code.

---

## Tips for Getting the Most from Tours

1. **Don't rush** - Take time to understand each section
2. **Ask "why?"** - We explain the "what", you should question "why"
3. **Compare files** - Look at similar files to see patterns
4. **Try modifications** - Change values and see what happens
5. **Return later** - Your first read teaches basics, later reads teach nuance

:::success Ready to Start?
Begin with [Tour 1: BeamBreak](./tour-01-beambreak.md) if you're new, or jump to the tour that matches your skill level!
:::

---

## Related Resources

- **[File Index](../reference/file-index.md)** - All 26 files organized by complexity
- **[Concept Index](../reference/concept-index.md)** - Find files by Java concept
- **[Deep Dive Modules](../deep-dive/module-07-interfaces/)** - Learn concepts in detail
- **[Quick Start Track](../quick-start/reading-robot-code.md)** - Begin your journey
