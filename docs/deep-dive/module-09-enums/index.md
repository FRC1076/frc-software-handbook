---
sidebar_position: 9
---

# Module 09: Enums

## What You'll Learn

Enums (short for "enumerations") are a special type in Java for representing fixed sets of constants. In this module, you'll learn:

- What enums are and why they're better than constants
- How to create and use basic enums
- Enums with fields and constructors
- Using enums in switch statements
- State machines with enums (crucial for robot code!)
- Real examples from robot code

## Prerequisites

- Classes and objects
- Constructors
- Methods
- Basic understanding of constants

## Why This Matters for Robot Code

**Enums are everywhere in FRC code** for representing discrete states:

- **Robot modes**: Autonomous, Teleop, Test, Disabled
- **Mechanism states**: Idle, Intaking, Shooting, Climbing
- **Arm positions**: Stowed, Low, Mid, High, Amp
- **Auto routines**: Left, Center, Right, DoNothing

**Files that use enums** (from 2025-Bebop):
- `Constants.java` - `RobotMode`, `MechanismState` enums
- `Superstructure.java` - State machine using `MechanismState`
- Throughout WPILib - `Alliance.Color`, command scheduling states

## Estimated Time

- **Read-through**: 30 minutes
- **With exercises**: 45 minutes

---

## The Problem: Magic Numbers and Strings

Before we had enums, programmers used constants:

```java
// Old way - using constants (BAD!)
public static final int ARM_STOWED = 0;
public static final int ARM_LOW = 1;
public static final int ARM_MID = 2;
public static final int ARM_HIGH = 3;

int armPosition = 1;  // What does 1 mean? You have to look it up!

// Or using strings (ALSO BAD!)
String armPosition = "low";  // Typo-prone: "Low", "LOW", "low" all different!
```

**Problems with this approach**:
- ❌ Hard to remember what numbers mean
- ❌ No type safety (can pass any int or string)
- ❌ Typos cause bugs: `"Low"` vs `"low"` vs `"LOW"`
- ❌ No autocomplete help from IDE

## The Solution: Enums

Enums solve all these problems:

```java
// New way - using enum (GOOD!)
public enum ArmPosition {
    STOWED,
    LOW,
    MID,
    HIGH
}

ArmPosition position = ArmPosition.LOW;  // Clear and type-safe!
```

**Benefits**:
- ✅ Self-documenting: `ArmPosition.LOW` is clear
- ✅ Type-safe: Can't accidentally pass wrong type
- ✅ Autocomplete: IDE suggests all valid values
- ✅ No typos: Compiler catches mistakes

---

## Creating Basic Enums

### Syntax

```java
public enum EnumName {
    VALUE1,
    VALUE2,
    VALUE3
}
```

### Real Example from Robot Code

```java title="Constants.java (simplified)" showLineNumbers
public enum RobotMode {
    REAL,
    SIM,
    REPLAY
}
```

This enum represents the three modes a robot program can run in:
- `REAL` - Running on actual robot hardware
- `SIM` - Running in simulation
- `REPLAY` - Replaying logged data

### Using Enums

```java
// Declare a variable
RobotMode mode;

// Assign a value
mode = RobotMode.REAL;

// Use in comparisons
if (mode == RobotMode.SIM) {
    System.out.println("Running in simulation");
}

// Access with dot notation
RobotMode currentMode = RobotMode.REAL;
```

:::tip Naming Convention
Enum names use `PascalCase` (like classes), but enum values use `UPPER_SNAKE_CASE` (like constants). This makes them easy to recognize in code.
:::

---

## Enums in Switch Statements

Enums work perfectly with switch statements:

```java
public void configureRobot(RobotMode mode) {
    switch (mode) {
        case REAL:
            // Configure for real hardware
            System.out.println("Using real hardware");
            break;

        case SIM:
            // Configure for simulation
            System.out.println("Using simulation");
            break;

        case REPLAY:
            // Configure for replay
            System.out.println("Using replay mode");
            break;
    }
}
```

:::info Modern Java Switch
In newer Java (17+), you can use the enhanced switch syntax:
```java
String message = switch (mode) {
    case REAL -> "Using real hardware";
    case SIM -> "Using simulation";
    case REPLAY -> "Using replay mode";
};
```
This is cleaner and doesn't need `break` statements!
:::

---

## Enums with Fields and Constructors

Here's where enums get powerful - they can have fields, constructors, and methods!

### Basic Example

```java
public enum ArmPosition {
    STOWED(0.0),
    LOW(15.0),
    MID(45.0),
    HIGH(75.0);

    private final double angle;  // Field to store angle

    // Constructor (must be private!)
    private ArmPosition(double angle) {
        this.angle = angle;
    }

    // Getter method
    public double getAngle() {
        return angle;
    }
}
```

Now each enum value has data associated with it:

```java
ArmPosition position = ArmPosition.HIGH;
double angle = position.getAngle();  // Returns 75.0

// Use in robot code
arm.setTargetAngle(ArmPosition.LOW.getAngle());
```

### Real Example from Robot Code

```java title="Constants.java - MechanismState enum (simplified)" showLineNumbers
public enum MechanismState {
    IDLE(0.0, 0.0, 0.0),
    INTAKING(10.0, 15.0, 12.0),
    SHOOTING(45.0, 5000.0, 12.0),
    AMP_SCORE(70.0, 0.0, 0.0);

    private final double armAngle;
    private final double shooterSpeed;
    private final double intakeVoltage;

    // Constructor
    private MechanismState(double armAngle, double shooterSpeed, double intakeVoltage) {
        this.armAngle = armAngle;
        this.shooterSpeed = shooterSpeed;
        this.intakeVoltage = intakeVoltage;
    }

    // Getters
    public double getArmAngle() { return armAngle; }
    public double getShooterSpeed() { return shooterSpeed; }
    public double getIntakeVoltage() { return intakeVoltage; }
}
```

**Breaking this down**:
- **Line 2-5**: Each state defines three values (arm angle, shooter speed, intake voltage)
- **Line 7-9**: Fields to store these values
- **Line 12-16**: Constructor that sets all three fields
- **Line 19-21**: Getter methods to access the values

**Using this enum**:
```java
MechanismState state = MechanismState.SHOOTING;

// Get all the configuration values for shooting
double armTarget = state.getArmAngle();      // 45.0
double shooterTarget = state.getShooterSpeed();  // 5000.0
double intakeTarget = state.getIntakeVoltage();   // 12.0

// Apply to subsystems
arm.setTargetAngle(armTarget);
shooter.setTargetSpeed(shooterTarget);
intake.setVoltage(intakeTarget);
```

:::tip This is a Configuration Pattern
Instead of storing magic numbers throughout your code, you define all the configuration for each state in one place. Change `SHOOTING(45.0, 5000.0, 12.0)` to `SHOOTING(50.0, 5500.0, 12.0)` and everywhere that uses it updates automatically!
:::

---

## State Machines with Enums

A **state machine** tracks what state the robot is in and transitions between states. Enums are perfect for this!

### Simple State Machine

```java
public class RobotStateMachine {
    private MechanismState currentState = MechanismState.IDLE;

    public void setState(MechanismState newState) {
        System.out.println("Transitioning from " + currentState + " to " + newState);
        currentState = newState;
    }

    public void update() {
        // Do different things based on current state
        switch (currentState) {
            case IDLE:
                // Do nothing, motors off
                break;

            case INTAKING:
                // Run intake, position arm
                break;

            case SHOOTING:
                // Spin up shooter, aim
                break;

            case AMP_SCORE:
                // Position for amp scoring
                break;
        }
    }
}
```

### Real Example: Superstructure

In the 2025-Bebop code, `Superstructure.java` uses a state machine:

```java title="Superstructure.java (simplified)" showLineNumbers
public class Superstructure {
    private MechanismState currentState = MechanismState.IDLE;
    private HashMap<MechanismState, Command> stateCommands = new HashMap<>();

    public Superstructure() {
        // Map each state to its command
        stateCommands.put(MechanismState.IDLE, getIdleCommand());
        stateCommands.put(MechanismState.INTAKING, getIntakingCommand());
        stateCommands.put(MechanismState.SHOOTING, getShootingCommand());
    }

    public void requestState(MechanismState state) {
        if (state != currentState) {
            currentState = state;

            // Get and schedule the command for this state
            Command command = stateCommands.get(state);
            if (command != null) {
                command.schedule();
            }
        }
    }
}
```

**How it works**:
1. Stores current state in a variable
2. Maps each state to a command
3. When state changes, automatically runs the right command
4. The command configures all subsystems for that state

**Usage**:
```java
// Request intaking
superstructure.requestState(MechanismState.INTAKING);
// Arm moves to intake position, intake spins, etc.

// Request shooting
superstructure.requestState(MechanismState.SHOOTING);
// Arm moves to shooting angle, shooter spins up, etc.
```

---

## Enum Methods

Enums have built-in methods you can use:

### values()

Get an array of all enum values:

```java
MechanismState[] allStates = MechanismState.values();

for (MechanismState state : allStates) {
    System.out.println(state);
}
// Prints: IDLE, INTAKING, SHOOTING, AMP_SCORE
```

### valueOf()

Convert a string to an enum:

```java
String stateName = "SHOOTING";
MechanismState state = MechanismState.valueOf(stateName);
// state is now MechanismState.SHOOTING

// Throws exception if string doesn't match any value
MechanismState invalid = MechanismState.valueOf("INVALID");  // ERROR!
```

### name()

Get the name as a string:

```java
MechanismState state = MechanismState.INTAKING;
String name = state.name();  // "INTAKING"
```

### ordinal()

Get the position (0-based index):

```java
MechanismState state = MechanismState.SHOOTING;
int index = state.ordinal();  // 2 (third value)
```

:::warning Don't Rely on ordinal()
The ordinal value changes if you reorder your enum values. Use it carefully, and prefer storing meaningful data in fields instead.
:::

---

## Comparing Enums

Always use `==` to compare enums (not `.equals()`):

```java
MechanismState state = MechanismState.SHOOTING;

// Good - use ==
if (state == MechanismState.SHOOTING) {
    // ...
}

// Works but unnecessary
if (state.equals(MechanismState.SHOOTING)) {
    // ...
}
```

:::tip Why == Works
Enums are singletons - there's only one instance of each enum value in memory. So `==` compares the exact same object and is safe (and faster) than `.equals()`.
:::

---

## Advanced: Enums with Methods

Enums can have their own methods:

```java
public enum ArmPosition {
    STOWED(0.0),
    LOW(15.0),
    MID(45.0),
    HIGH(75.0);

    private final double angle;

    private ArmPosition(double angle) {
        this.angle = angle;
    }

    public double getAngle() {
        return angle;
    }

    // Custom method
    public boolean isLowPosition() {
        return this == STOWED || this == LOW;
    }

    // Calculate something
    public double getAngleInRadians() {
        return Math.toRadians(angle);
    }
}
```

Usage:
```java
if (position.isLowPosition()) {
    System.out.println("Arm is in a low position");
}

double radians = ArmPosition.HIGH.getAngleInRadians();
```

---

## Common Patterns in Robot Code

### Pattern 1: Configuration Enum

Store all configuration for different modes:

```java
public enum AutoMode {
    LEFT_SIDE(new Pose2d(1.0, 2.0, 0), "LeftAuto"),
    CENTER(new Pose2d(1.0, 5.5, 0), "CenterAuto"),
    RIGHT_SIDE(new Pose2d(1.0, 9.0, 0), "RightAuto");

    private final Pose2d startingPose;
    private final String pathName;

    private AutoMode(Pose2d startingPose, String pathName) {
        this.startingPose = startingPose;
        this.pathName = pathName;
    }

    public Pose2d getStartingPose() { return startingPose; }
    public String getPathName() { return pathName; }
}
```

### Pattern 2: State with Transitions

Define what states can transition to what:

```java
public enum RobotState {
    IDLE,
    INTAKING,
    HOLDING,
    SHOOTING;

    public boolean canTransitionTo(RobotState newState) {
        switch (this) {
            case IDLE:
                return newState == INTAKING;  // Can only start intaking from idle

            case INTAKING:
                return newState == HOLDING || newState == IDLE;

            case HOLDING:
                return newState == SHOOTING || newState == IDLE;

            case SHOOTING:
                return newState == IDLE;

            default:
                return false;
        }
    }
}
```

### Pattern 3: Enum as Command Selector

```java
public Command getCommand(MechanismState state) {
    return switch (state) {
        case IDLE -> Commands.none();
        case INTAKING -> getIntakeCommand();
        case SHOOTING -> getShootCommand();
        case AMP_SCORE -> getAmpCommand();
    };
}
```

---

## Practice Exercises

<details>
<summary>Exercise 1: Create a Simple Enum (Easy)</summary>

Create an enum called `Direction` with four values: `NORTH`, `SOUTH`, `EAST`, `WEST`.

**Solution**:
```java
public enum Direction {
    NORTH,
    SOUTH,
    EAST,
    WEST
}
```

</details>

<details>
<summary>Exercise 2: Enum with Field (Medium)</summary>

Create an enum called `ShooterSpeed` with three preset speeds: `IDLE(0)`, `SPEAKER(5000)`, `AMP(2000)`. Add a field to store the RPM and a getter method.

**Solution**:
```java
public enum ShooterSpeed {
    IDLE(0),
    SPEAKER(5000),
    AMP(2000);

    private final double rpm;

    private ShooterSpeed(double rpm) {
        this.rpm = rpm;
    }

    public double getRPM() {
        return rpm;
    }
}
```

</details>

<details>
<summary>Exercise 3: State Machine (Challenging)</summary>

Create a simple state machine class that tracks a `GamePieceState` enum with values `NONE`, `HOLDING`, `SCORING`. Add methods to transition between states and print the current state.

**Solution**:
```java
public enum GamePieceState {
    NONE,
    HOLDING,
    SCORING
}

public class GamePieceManager {
    private GamePieceState state = GamePieceState.NONE;

    public void intake() {
        if (state == GamePieceState.NONE) {
            state = GamePieceState.HOLDING;
            System.out.println("Picked up game piece!");
        }
    }

    public void score() {
        if (state == GamePieceState.HOLDING) {
            state = GamePieceState.SCORING;
            System.out.println("Scoring...");
            // After scoring completes:
            state = GamePieceState.NONE;
        }
    }

    public GamePieceState getState() {
        return state;
    }
}
```

</details>

---

## Key Takeaways

You now understand enums:

- ✅ **Enums** represent fixed sets of constants in a type-safe way
- ✅ **Better than constants** - self-documenting, autocomplete, no typos
- ✅ **Enums with fields** store configuration data for each value
- ✅ **State machines** use enums to track and transition between states
- ✅ **Switch statements** work perfectly with enums
- ✅ **Robot code** uses enums everywhere for states, modes, and configurations

## What's Next?

Now that you understand enums, you can:

1. **Read state machine code** - Understand how Superstructure coordinates mechanisms
2. **Create your own states** - Define states for your robot mechanisms
3. **Write cleaner code** - Replace magic numbers with descriptive enums
4. **Explore [Module 10: Lambda Expressions](../module-10-lambdas/)** - Learn functional programming features
5. **Review robot code** - Look at `Constants.java` and `Superstructure.java` with new understanding

---

:::tip Enums Make Code Self-Documenting
Instead of `arm.setPosition(45.0)`, you can write `arm.setPosition(ArmPosition.SHOOTING.getAngle())`. The second version is immediately clear to anyone reading the code!
:::
