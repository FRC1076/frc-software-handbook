---
sidebar_position: 2
---

# State Machine & Superstructure

The **Superstructure** is the brain that coordinates Bebop's subsystems. It uses a **state machine** to manage complex sequences automatically, making the robot easier to drive and more reliable under pressure.

---

## Why State Machines?

### The Problem Without State Machines

Imagine driving Bebop manually without automation:

**To score one note, the driver must**:
1. Press intake button → wait → check if note collected → release button
2. Position arm to correct angle → wait for arm to reach position
3. Spin up shooter to target speed → wait for speed stabilization
4. Press index button at exactly the right moment
5. Return arm to home → turn off shooter

**Under competition pressure**:
- Miss timing? Note jams or shoots poorly
- Forget a step? Robot doesn't work
- Wrong sequence? Mechanisms interfere with each other

This is **too much cognitive load** for a driver managing positioning, defense, and strategy simultaneously.

### The Solution: State Machines

A **state machine** encapsulates these sequences into **states** with automatic transitions:

**Driver experience with state machine**:
1. Press "intake" button → Robot does everything automatically
2. Press "shoot" button → Robot scores perfectly
3. Focus on driving and strategy

The robot handles timing, sequencing, and coordination.

---

## Bebop's State Machine

### The 9 States

Bebop uses **9 mechanism states** defined in [`Constants.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L10-L150):

![State Machine Diagram](/img/state-machine.png)

**State Categories**:

#### Idle State
- **HOME** - Neutral position, ready for action
  - Arm: -0.646 rad (~-37°, stowed against robot)
  - Shooter: Off
  - Intake/Index: Off

#### Intake Phase
- **INTAKE** - Ground collection active
  - Arm: -0.646 rad (low to reach ground notes)
  - Intake: 12V (full power)
  - Index: 4V (assist pulling note in)
  - Shooter: Off
  - **Auto-transition**: When beam break detects note → SUBWOOFER

#### Pre-Shoot Positions (Arm positioned, shooter spinning)
- **SUBWOOFER** - Close range shot
  - Arm: -0.401 rad (~-23°)
  - Shooter: 368 rad/s (left), 450 rad/s (right)

- **MID_LOW** - Medium distance
  - Arm: 0 rad (horizontal)
  - Shooter: 327 rad/s (left), 400 rad/s (right)

- **MID_HIGH** - Long range
  - Arm: 0.8 rad (~46°)
  - Shooter: 286 rad/s (left), 350 rad/s (right)

- **AMP** - Amp scoring
  - Arm: 1.3 rad (~74°, nearly vertical)
  - Shooter: 220 rad/s (left), 250 rad/s (right)

#### Shooting States (Execute the shot)
- **SHOOT_SUBWOOFER**, **SHOOT_MID_LOW**, **SHOOT_MID_HIGH**, **SHOOT_AMP**
  - Same as pre-shoot position, but:
  - Index: 4V (feeds note into shooter)
  - Shooter speeds: 1.2x multiplier (extra power)
  - **Auto-transition**: When beam break clears (note gone) → HOME

---

## State Definition in Code

### The MechanismState Enum

States are defined as an enum with fields:

```java
// From Constants.java
public enum MechanismState {
    HOME(
        -0.646,     // armAngleRads
        0, 0,       // leftShooterSpeed, rightShooterSpeed
        0, 0        // intakeVolts, indexVolts
    ),

    INTAKE(
        -0.646,     // Arm down for ground pickup
        0, 0,       // Shooter off during intake
        12, 4       // Intake full power, index assists
    ),

    SUBWOOFER(
        -0.401,     // Low angle for close shot
        368, 450,   // High shooter speeds
        0, 0        // Intake/index off while aiming
    ),

    SHOOT_SUBWOOFER(
        -0.401,     // Same arm angle
        441, 540,   // Shooter speeds × 1.2
        0, 4        // Index feeds note
    );

    // Fields store the parameters
    public final double armAngleRads;
    public final double leftShooterSpeed;
    public final double rightShooterSpeed;
    public final double intakeVolts;
    public final double indexVolts;

    // Constructor
    MechanismState(double armAngle, double leftSpeed, double rightSpeed,
                   double intakeV, double indexV) {
        this.armAngleRads = armAngle;
        this.leftShooterSpeed = leftSpeed;
        this.rightShooterSpeed = rightSpeed;
        this.intakeVolts = intakeV;
        this.indexVolts = indexV;
    }
}
```

**Why an enum?**
- Type-safe: Can't pass invalid state
- Self-documenting: `MechanismState.SUBWOOFER` is clear
- Easy to add states: Just add enum value
- Autocomplete: IDE shows all valid states

---

## The Superstructure Class

The **Superstructure** manages state transitions and coordinates subsystems.

### Core Responsibilities

```java
public class Superstructure {
    // All subsystems under management
    private final ArmSubsystem arm;
    private final ShooterSubsystem shooter;
    private final IntakeSubsystem intake;
    private final IndexSubsystem index;
    private final BeamBreak beamBreak;

    // Current state tracking
    private MechanismState currentState = MechanismState.HOME;
    private MechanismState desiredState = MechanismState.HOME;

    public Superstructure(/* subsystems */) {
        // Store subsystem references
    }

    @Override
    public void periodic() {
        // 1. Check for automatic transitions
        checkTransitions();

        // 2. Apply current state to all subsystems
        applyState(currentState);

        // 3. Log telemetry
        logState();
    }
}
```

### State Transitions

**Manual transitions** (driver commands):
```java
public void requestState(MechanismState state) {
    desiredState = state;
    currentState = state;
}
```

**Automatic transitions** (sensor-driven):
```java
private void checkTransitions() {
    // INTAKE → SUBWOOFER when note detected
    if (currentState == MechanismState.INTAKE && beamBreak.get()) {
        currentState = MechanismState.SUBWOOFER;
    }

    // Any SHOOT state → HOME when note leaves
    if (currentState.name().startsWith("SHOOT") && !beamBreak.get()) {
        // Wait 0.1s debounce to ensure note actually left
        if (debounceTimer.hasElapsed(0.1)) {
            currentState = MechanismState.HOME;
        }
    }
}
```

**Applying states** (coordinate subsystems):
```java
private void applyState(MechanismState state) {
    // Set all subsystems according to state
    arm.setGoal(state.armAngleRads);
    shooter.runVelocity(state.leftShooterSpeed, state.rightShooterSpeed);
    intake.runVolts(state.intakeVolts);
    index.runVolts(state.indexVolts);
}
```

---

## State Transition Examples

### Example 1: Intake Sequence

**Driver action**: Presses intake button

**What happens**:
```
1. RobotContainer binds button → superstructure.requestState(INTAKE)
2. Superstructure.periodic() called (50Hz):
   - currentState = INTAKE
   - applyState(INTAKE):
     * arm.setGoal(-0.646)  // Arm to ground position
     * intake.runVolts(12)   // Intake on
     * index.runVolts(4)     // Index assists
     * shooter.runVelocity(0, 0)  // Shooter off

3. Note enters robot → beamBreak.get() = true
4. Next periodic() call:
   - checkTransitions() sees: INTAKE state + beam break active
   - Auto-transition: currentState = SUBWOOFER
   - applyState(SUBWOOFER):
     * arm.setGoal(-0.401)   // Arm to shooting angle
     * intake.runVolts(0)     // Intake off (note secure)
     * index.runVolts(0)      // Index off (holds note)
     * shooter.runVelocity(368, 450)  // Spin up for shot

5. Driver sees purple LED flash (has note), ready to shoot
```

**Driver experience**: Press intake, robot does everything automatically.

### Example 2: Shooting Sequence

**Driver action**: Presses shoot button (while in SUBWOOFER state)

**What happens**:
```
1. Button press → superstructure.requestState(SHOOT_SUBWOOFER)
2. Superstructure.periodic():
   - currentState = SHOOT_SUBWOOFER
   - applyState(SHOOT_SUBWOOFER):
     * arm.setGoal(-0.401)   // Same angle
     * shooter.runVelocity(441, 540)  // 1.2x speed boost
     * index.runVolts(4)      // Feed note into shooter
     * intake.runVolts(0)     // Intake stays off

3. Index pushes note into spinning shooter flywheels
4. Note launches toward Speaker target
5. Note exits → beamBreak.get() = false
6. After 0.1s debounce, next periodic():
   - checkTransitions() sees: SHOOT state + no beam break
   - Auto-transition: currentState = HOME
   - applyState(HOME):
     * arm.setGoal(-0.646)   // Stow arm
     * shooter.runVelocity(0, 0)  // Stop shooter
     * index.runVolts(0)      // Index off
     * intake.runVolts(0)     // All off

7. Robot ready for next intake cycle
```

**Driver experience**: Press shoot, note scores, robot auto-resets.

### Example 3: Position Changes

**Driver action**: Wants to switch from SUBWOOFER to AMP shot

**What happens**:
```
1. Driver moves arm manually or presses amp button
2. Button → superstructure.requestState(AMP)
3. Superstructure.periodic():
   - currentState = AMP
   - applyState(AMP):
     * arm.setGoal(1.3)      // Raise arm to 74°
     * shooter.runVelocity(220, 250)  // Lower speed for amp
     * All else stays same (holding note)

4. Arm smoothly transitions (ProfiledPID prevents jerking)
5. When driver presses shoot → SHOOT_AMP
6. Same shooting sequence, but at amp angle/speed
```

**Driver experience**: Change target position with one button, robot adjusts.

---

## Why This Design Works

### 1. Encapsulation

**All coordination logic in one place**:
- Don't need to remember: "First arm, then shooter, then index"
- Just request state: `SHOOT_SUBWOOFER`
- Superstructure handles the rest

### 2. Automatic Safety

**States prevent illegal combinations**:
- Can't intake while shooting (different states)
- Can't run index before shooter is ready (pre-shoot states)
- Arm always at safe angle for each action

### 3. Sensor-Driven Intelligence

**Beam break enables automation**:
- Detects note → auto-transition to ready state
- Note leaves → auto-return to home
- Driver doesn't manually track note state

### 4. Easy Tuning

**Want to change shooting angle?**
```java
// Just change one number in Constants.java
SUBWOOFER(-0.401, 368, 450, 0, 0)  // Old
SUBWOOFER(-0.350, 368, 450, 0, 0)  // New - 3° higher
```

All code using `SUBWOOFER` automatically uses new angle.

### 5. Driver Simplicity

**Without state machine**:
- 10+ buttons for manual control
- Complex timing requirements
- Easy to make mistakes under pressure

**With state machine**:
- 4-5 buttons (intake, subwoofer, mid-low, mid-high, amp, shoot)
- No timing management needed
- Reliable execution every time

---

## State Machine Best Practices

### 1. Define States by Intent, Not Implementation

**Good**:
```java
SUBWOOFER  // Clear intent: shooting from subwoofer zone
AMP        // Clear intent: scoring in amp
```

**Bad**:
```java
ARM_LOW_SHOOTER_HIGH  // Implementation detail, not intent
POSITION_3            // Meaningless name
```

### 2. Use Automatic Transitions Sparingly

**Automatic transitions** (sensor-driven):
- ✅ INTAKE → SUBWOOFER (note detected)
- ✅ SHOOT → HOME (note gone)

**Manual transitions** (driver/code requested):
- ✅ SUBWOOFER → AMP (driver changes target)
- ✅ HOME → INTAKE (driver starts intake)

**Why?** Too many automatic transitions create unpredictable behavior.

### 3. One Subsystem Coordinates, Others Follow

**Superstructure**:
- ✅ Knows about all subsystems
- ✅ Makes coordination decisions
- ✅ Enforces state rules

**Individual Subsystems**:
- ✅ Know only their own job
- ✅ Accept commands
- ✅ Don't coordinate with others directly

### 4. Log State Changes

```java
private void transitionTo(MechanismState newState) {
    Logger.recordOutput("Superstructure/PreviousState", currentState.name());
    Logger.recordOutput("Superstructure/CurrentState", newState.name());
    currentState = newState;
}
```

**Why?** When debugging: "Why did robot do that?" → Check state log.

---

## Advanced: Conditional Transitions

Some teams extend this with conditional logic:

```java
private void checkTransitions() {
    switch (currentState) {
        case INTAKE:
            // Only transition if note actually collected
            if (beamBreak.get() && beamBreak.hasBeenStableFor(0.05)) {
                transitionTo(determineTargetState());
            }
            break;

        case SHOOT_SUBWOOFER:
        case SHOOT_MID_LOW:
        case SHOOT_MID_HIGH:
        case SHOOT_AMP:
            // Only return home if shooter has ejected note
            if (!beamBreak.get() && debounceTimer.hasElapsed(0.1)) {
                transitionTo(MechanismState.HOME);
            }
            break;
    }
}

private MechanismState determineTargetState() {
    // Intelligent selection based on field position
    double armAngle = arm.getPosition();

    if (armAngle < -0.2) return MechanismState.SUBWOOFER;
    if (armAngle < 0.4) return MechanismState.MID_LOW;
    if (armAngle < 1.0) return MechanismState.MID_HIGH;
    return MechanismState.AMP;
}
```

---

## Common Patterns

### Pattern 1: Pre-State + Execute State

Many actions have two phases:

```java
SUBWOOFER       // Pre-shoot: Position arm, spin shooter
SHOOT_SUBWOOFER // Execute: Feed note

AMP             // Pre-shoot: High angle, slower speed
SHOOT_AMP       // Execute: Feed note
```

**Why?** Driver can:
1. Get into position (pre-state)
2. Verify alignment
3. Execute when ready (shoot state)

Rather than immediate execution.

### Pattern 2: Home State

Always have a neutral/safe state:

```java
HOME  // All motors off, arm stowed, ready for anything
```

**Why?** Provides known-good state to return to between actions.

### Pattern 3: Debouncing Sensors

Don't trust sensors immediately:

```java
if (beamBreak.get() && debounceTimer.hasElapsed(0.1)) {
    // Only trust sensor after it's been stable for 100ms
}
```

**Why?** Vibration, electrical noise can cause false triggers.

---

## Debugging State Machines

### Symptoms and Solutions

**Problem**: Robot stuck in wrong state
- **Check**: Logger output for state transitions
- **Solution**: Verify transition conditions are being met

**Problem**: State transitions too slow
- **Check**: Debounce timers, sensor polling rate
- **Solution**: Reduce debounce time if safe

**Problem**: Subsystems fighting each other
- **Check**: Multiple states trying to control same subsystem
- **Solution**: Ensure only Superstructure commands subsystems

**Problem**: Unexpected transitions
- **Check**: Automatic transition logic in `checkTransitions()`
- **Solution**: Add logging to see what triggers transitions

---

## Comparison to Other Patterns

### vs. Direct Control (No State Machine)

**Direct Control**:
```java
// Driver must sequence everything manually
controller.a().whileTrue(arm.setGoalCommand(-0.401));
controller.b().whileTrue(shooter.runVelocity(368, 450));
controller.x().whileTrue(index.runVolts(4));
```

**State Machine**:
```java
// Single button triggers coordinated action
controller.a().onTrue(superstructure.requestStateCommand(SHOOT_SUBWOOFER));
```

### vs. Command Groups

**Command Groups** (sequential/parallel commands):
```java
Commands.sequence(
    arm.setGoalCommand(-0.401),
    shooter.spinUpCommand(368, 450),
    index.feedCommand()
)
```

**State Machine**:
- Better for continuous states (holding note while driving)
- Better for sensor-driven transitions
- Better for interrupt-able sequences

**Both are valid!** Many robots use both:
- State machine for mechanism coordination
- Command groups for autonomous routines

---

## Key Takeaways

1. **State machines encapsulate complexity** - Driver presses one button, robot does sequence
2. **Enums are perfect for states** - Type-safe, self-documenting, easy to modify
3. **Superstructure coordinates** - Central authority prevents conflicts
4. **Automatic transitions add intelligence** - Sensor-driven state changes reduce driver load
5. **One state, one purpose** - Clear states make debugging easier

---

## Next Steps

Now you understand how Bebop coordinates its subsystems. See the patterns in action:

- **[The Scoring Mechanism](./scoring-mechanism.md)** - Follow a complete intake → shoot cycle
- **[Subsystems in Detail](./subsystems.md)** - Review individual subsystem implementations
- **[Swerve Drive Deep Dive](./swerve-drive.md)** - Understand the mobility system
- **Code Tour**: Read [`Constants.java` MechanismState enum](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L214-L319) to see all 9 states defined

---

:::tip Try This
Open [`Constants.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/Constants.java#L214-L319) and read the MechanismState enum. For each state, ask:
1. What is the robot trying to accomplish?
2. Why are the subsystems configured this way?
3. What would happen if this state transitioned to another?

This builds intuition for state machine design!
:::
