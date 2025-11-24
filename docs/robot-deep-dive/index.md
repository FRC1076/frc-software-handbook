---
sidebar_position: 2
---

# Understanding Bebop: From Code to Competition

Welcome to the heart of this tutorial: understanding how **real robot code** controls a **real competition robot** playing a **real game**.

This section bridges the gap between Java concepts and robot actions. You'll see how classes, interfaces, state machines, and control loops translate into a 120-pound machine scoring game pieces at high speed.

![Bebop Robot](/img/bebop.png)
*Team 1076's Bebop - 2024 Crescendo Competition Robot*

---

## Why This Matters

Reading code in isolation teaches syntax. **Understanding Bebop teaches engineering.**

When you finish this section, you'll be able to:
- Look at code and visualize what the robot is doing
- Understand why certain design decisions were made
- See how subsystems coordinate to accomplish complex tasks
- Connect software architecture to physical mechanisms
- Apply these patterns to your own robot

---

## The 2024 Crescendo Game

**Bebop was built for the 2024 FRC game: Crescendo.**

### Game Pieces: Notes
- Orange foam rings (14" outer diameter, 10" inner diameter, 2" thick)
- Start on the floor and in designated spike marks
- Robots must pick them up and score them

### Scoring Zones

**Speaker** - High goal (6.5-6.9 feet high)
- Located at each alliance's side of the field
- Worth 2 points per note (5 points when amplified)
- Requires shooting at different angles depending on distance

**Amp** - Special scoring zone
- Requires precise positioning and a high shot angle
- After scoring 2 notes in the amp, can "amplify" the speaker
- Amplification boosts speaker points for 10 seconds

### Strategy Implications

Bebop's design reflects a **flexible scoring strategy**:
- Ground intake for fast note collection
- Four pre-positioned shot angles (close, mid-low, mid-high, amp)
- Automatic state transitions for driver convenience
- Swerve drive for precise field positioning

This isn't just a robot that shoots—it's a robot that adapts to field position and game state.

---

## Meet Bebop

**Built by**: Team 1076 (PiHi Samurai) from Pioneer High School, Ann Arbor, Michigan
**Competition**: 2024 FRC Crescendo Season
**Name Origin**: "Bebop" - likely a reference to jazz improvisation or Cowboy Bebop (fast, adaptive, smooth)

### Robot Specs (from code analysis)

**Dimensions**:
- Wheelbase: 27.5 inches (square configuration)
- Weight: ~120 lbs (typical FRC robot)

**Capabilities**:
- **Top Speed**: 5 feet/second translational, 4 rad/sec rotational
- **Scoring Positions**: 4 distinct angles for different field zones
- **Intake Speed**: Can pick up notes from the ground while driving
- **Shooter Speed**: Up to ~450 rad/s (left motor varies by position)

---

## The Six Subsystems

Bebop is organized into six independent subsystems, each with specific responsibilities:

### 1. **Drive** - Swerve Mobility System
- **Purpose**: Move the robot anywhere on the field with precision
- **Type**: 4-wheel swerve drive (each wheel steers and drives independently)
- **Features**: Field-oriented control, odometry tracking, speed limiting
- **Key Files**: `DriveSubsystem.java`, `ModuleIOHardware.java`, `GyroIOPigeon.java`

### 2. **Arm** - Pivoting Angle Control
- **Purpose**: Position notes at the correct shooting angle
- **Range**: -90° to +90° (stowed position to high amp shot)
- **Control**: ProfiledPID with gravity compensation
- **Key Files**: `ArmSubsystem.java`, `ArmIOHardware.java`

### 3. **Shooter** - Flywheel Launch System
- **Purpose**: Launch notes at high speed into scoring zones
- **Motors**: Dual REV Spark Max (left & right for spin control)
- **Control**: Independent velocity PID for each motor
- **Key Files**: `ShooterSubsystem.java`, `ShooterIOHardware.java`

### 4. **Intake** - Ground Collection
- **Purpose**: Pull notes from the floor into the robot
- **Control**: Simple voltage control (0-12V)
- **Integration**: Works with index to transfer note to shooter
- **Key Files**: `IntakeSubsystem.java`, `IntakeIOHardware.java`

### 5. **Index** - Note Transfer
- **Purpose**: Move note from intake to shooter (like a conveyor belt)
- **Control**: Voltage-based, activates during intake and shooting
- **Key Files**: `IndexSubsystem.java`, `IndexIOHardware.java`

### 6. **LED** - Status Indication
- **Purpose**: Visual feedback about robot state
- **States**: Purple (no note), Purple Flash (has note), Orange (busy), Green (ready to shoot)
- **Key Files**: `LEDSubsystem.java`

---

## How They Work Together: The Superstructure

Individual subsystems are powerful, but the **Superstructure** makes them coordinated and intelligent.

**What is a Superstructure?**
- A high-level controller that manages multiple subsystems
- Implements a state machine to coordinate complex actions
- Handles automatic transitions based on sensor feedback
- Simplifies driver control (one button = complex sequence)

### The State Machine

Bebop uses a **9-state machine** to coordinate intake, arm positioning, and shooting:

![State Machine Diagram](/img/state-machine.png)

**State Categories**:

**Idle**:
- `HOME` - Neutral position, ready to intake

**Intake Phase**:
- `INTAKE` - Ground collection active
- Auto-transitions to `SUBWOOFER` when beam break detects note

**Pre-Shoot Positions** (arm angles + shooter spin-up):
- `SUBWOOFER` - Closest shot (lowest arm angle, highest speed)
- `MID_LOW` - Medium distance
- `MID_HIGH` - Farther distance
- `AMP` - Highest angle for amp scoring

**Shooting States** (execute the shot):
- `SHOOT_SUBWOOFER`, `SHOOT_MID_LOW`, `SHOOT_MID_HIGH`, `SHOOT_AMP`
- Index motor engages, shooter speeds boost to 1.2x
- Auto-return to `HOME` when beam break clears

### Why This Matters

**Without state machine**: Driver must manually:
1. Run intake motor
2. Check if note is collected
3. Stop intake
4. Position arm
5. Spin up shooter
6. Run index at the right time
7. Return to neutral

**With state machine**: Driver presses:
1. "Intake" button → Robot does steps 1-3 automatically
2. "Shoot" button → Robot does steps 4-7 automatically

This is **software making the robot easier to drive under pressure**.

---

## The Sections Ahead

We'll explore each major system in depth:

1. **[Subsystems in Detail](./subsystems.md)** - Deep dive into each of the six subsystems
2. **[State Machine & Superstructure](./state-machine.md)** - How the state machine coordinates everything
3. **[Swerve Drive](./swerve-drive.md)** - Understanding the drive system
4. **[The Scoring Mechanism](./scoring-mechanism.md)** - Following a note from floor to speaker
5. **[The Hardware-IO Pattern](./hardware-io-pattern.md)** - How code abstracts hardware for testing

Each section connects **code → hardware → game action**, showing you not just *what* the code does, but *why* it's written that way.

---

## Learning Approach

### For Each Section

**First**: Understand the physical mechanism
- What does it do?
- Where is it on the robot?
- What game action does it accomplish?

**Second**: See the code architecture
- What classes are involved?
- How is it controlled?
- What design patterns are used?

**Third**: Connect them
- This line of code → this motor → this action → this game outcome

### Prerequisites

**Before diving deep**, you should:
- ✅ Complete the Quick Start track (or be comfortable reading Java)
- ✅ Read the File Index to see what files exist
- ✅ Have Module 07 (Interfaces) fresh in your mind for IO pattern

**Optional but helpful**:
- Module 09 (Enums) - for understanding the state machine
- Module 10 (Lambdas) - for understanding commands
- Module 08 (Collections) - for drive subsystem arrays

---

## Tips for Learning

1. **Start with what interests you**
   - Fascinated by swerve drive? Start there
   - Want to understand scoring? Go to the mechanism section
   - Each section stands alone

2. **Keep the code open**
   - Have GitHub open in another tab
   - Follow along as we reference specific lines
   - Try to predict what code does before reading the explanation

3. **Draw diagrams**
   - Sketch the state machine on paper
   - Draw how subsystems connect
   - Visual learning reinforces concepts

4. **Ask "why?"**
   - Why ProfiledPID for the arm?
   - Why separate left/right shooter motors?
   - Understanding design decisions builds engineering intuition

5. **Experiment mentally**
   - "What if we removed gravity compensation?"
   - "What if the state machine didn't auto-transition?"
   - Thought experiments deepen understanding

---

## The Big Picture

Bebop is more than a collection of motors and sensors. It's a carefully architected system where:

- **Hardware** provides capability (motors, sensors, structure)
- **Software** provides intelligence (state machines, control loops, strategies)
- **Integration** provides performance (everything working together seamlessly)

Understanding Bebop means understanding how **object-oriented design**, **control theory**, and **game strategy** combine to create a competitive robot.

Let's dive in.

---

:::tip Ready to Start?
Begin with [Subsystems in Detail](./subsystems.md) to see how each major mechanism works.
:::
