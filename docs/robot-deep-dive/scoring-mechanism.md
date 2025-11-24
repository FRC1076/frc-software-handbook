---
sidebar_position: 4
---

# The Scoring Mechanism: Floor to Speaker

Following a complete scoring cycle - seeing how subsystems, state machine, and driver control coordinate to score a note.

---

## What You'll Learn

This section ties everything together. You've learned about:
- ✅ Individual subsystems (Arm, Shooter, Intake, Index)
- ✅ The state machine coordination (9 states)
- ✅ The drive system (swerve mobility)

Now you'll see **how they all work together** to accomplish the robot's primary objective: scoring notes in the speaker.

**By the end**, you'll be able to:
- Trace a note's path from floor through the robot to the speaker
- Understand the timing and sequencing of subsystem actions
- See why the state machine makes this coordination simple
- Recognize how sensor feedback drives autonomous transitions

---

## The Game Context

### What is a "Scoring Cycle"?

In the 2024 Crescendo game, a **scoring cycle** is:

1. **Collect** a note from the floor (intake phase)
2. **Position** the robot for optimal shot angle (drive + arm positioning)
3. **Launch** the note into the speaker (shooter + index coordination)
4. **Return** to neutral state, ready for next cycle

**Match pressure**: 2 minutes 30 seconds of teleoperated play. Fast cycles = more points.

### The Speaker Target

**Physical characteristics**:
- Height: 6.5-6.9 feet from floor
- Opening: Large enough for notes but requires accuracy
- Location: Each alliance has one at their side of field
- Value: 2 points per note (5 points when amplified)

**Why this matters for robot design**:
- Must shoot from multiple distances (close, medium, far)
- Requires different arm angles for different positions
- Needs consistent shooter velocity for accuracy
- Benefits from precision positioning (swerve drive advantage)

---

## The Physical Path of a Note

Let's trace a note's journey through Bebop's scoring mechanism.

### Starting Position: Floor

```
                    Speaker (6.5-6.9 ft high)
                           ┃
                           ┃
                         ┃ ┃ ┃  ← Note trajectory
                    ┃ ┃ ┃
               ┃ ┃ ┃
          ┃ ┃ ┃
     ┃ ┃ ┃
    ┃ ┃
   ┃
  🟠 ← Note on floor
```

**Note specs**:
- Orange foam ring
- 14" outer diameter, 10" inner diameter, 2" thick
- Weighs ~8 ounces
- Compressible (important for intake/shooter grip)

### Stage 1: Ground Collection

**Robot approaches note**:
```
        [Bebop]
           ↓
    ╔══════════════╗
    ║   Intake     ║ ← Spinning wheels at front
    ║   (front)    ║
    ╚══════╦═══════╝
           ↓
         🟠 ← Note
```

**Physical mechanism**:
1. **Intake wheels** (front of robot, near floor level)
   - Rubber/foam rollers spinning inward
   - Powered by motor at 12V (full speed)
   - Contact note and grip it

2. **Note pulled inward**
   - Wheels compress note slightly (helps grip)
   - Pulled into intake channel (tunnel through robot frame)
   - Travels toward center of robot

3. **Transfer to index**
   - Index motor runs at 4V (helping intake)
   - Note moves from intake channel to index position
   - Beam break sensor detects note presence

### Stage 2: Note Holding Position

**Note arrives at holding position**:
```
    ╔══════════════════════╗
    ║                      ║
    ║   [Arm pivot point]  ║
    ║         |            ║
    ║         |← Arm       ║
    ║         |            ║
    ║    [Shooter]         ║
    ║     ◉  ◉  ← Flywheels (spinning)
    ║      🟠   ← Note held here
    ║    [Index]           ║
    ║      ↑               ║
    ║   [Beam Break]       ║
    ╚══════════════════════╝
```

**What's happening**:
1. **Note rests** between index mechanism and shooter flywheels
2. **Beam break sensor** confirms note presence (beam is broken)
3. **Index motor stops** (note is held in position)
4. **Shooter flywheels** start spinning (preparing for shot)
5. **Arm begins moving** to target angle (e.g., SUBWOOFER = -23°)

**Key insight**: Note is stationary, held in place by geometry. Motors are preparing around it.

### Stage 3: Ready to Shoot

**Robot positioned, subsystems ready**:
```
         Speaker →  🎯
               ↗ ↗ ↗  (desired trajectory)
              ↗
    ╔════════╗
    ║   Arm  ║ ← Positioned at -23° (SUBWOOFER angle)
    ║    |   ║
    ║    |   ║
    ║ ◉  ◉   ║ ← Shooter flywheels at 368/450 rad/s
    ║   🟠   ║ ← Note waiting
    ║ [Index]║ ← Ready to push
    ╚════════╝
```

**All conditions met**:
- ✅ Arm at target angle (-23° for SUBWOOFER)
- ✅ Shooter left motor at 368 rad/s
- ✅ Shooter right motor at 450 rad/s
- ✅ Robot positioned correctly (driver or auto)
- ✅ Note confirmed present (beam break true)

**LED status**: Green (ready to shoot)

### Stage 4: Launch

**Driver presses "Shoot" button**:
```
                    🎯 ← Note heading to speaker
                 ↗ ↗ ↗
              ↗ ↗ ↗
           ↗ ↗ ↗
    ╔════↗══╗
    ║   Arm ║
    ║    |  ║
    ║ ◉  ◉  ║ ← Flywheels at 1.2x speed (441/540 rad/s)
    ║   ↑   ║
    ║ [Index]║ ← Pushing at 4V
    ╚════════╝
```

**The launch sequence** (happens in ~0.1 seconds):
1. **Shooter speeds boost** to 1.2x (441 rad/s left, 540 rad/s right)
2. **Index motor engages** at 4V, pushing note upward
3. **Note contacts flywheels**
   - Compressed between spinning wheels
   - Accelerated rapidly
   - Launched upward and forward
4. **Note exits robot** at high velocity toward speaker
5. **Beam break clears** (no note present)

### Stage 5: Return to Home

**Note has left, robot resets**:
```
    ╔════════╗
    ║   Arm  ║ ← Returns to HOME (-37°, stowed)
    ║     \  ║
    ║      \ ║
    ║ ◉  ◉  ║ ← Shooter stops
    ║        ║
    ║ [Index]║ ← Index stops
    ╚════════╝
```

**Automatic reset**:
1. **Beam break clears** (detects note absence)
2. **State machine auto-transitions** to HOME state
3. **Arm returns** to stowed position (-37°)
4. **Shooter motors stop** (or idle at low speed)
5. **Index motor stops**
6. **LED returns** to purple (no note, ready to intake)

**Total cycle time**: ~3-5 seconds from floor to speaker

---

## The Code Journey

Now let's trace the same cycle through the code.

### Driver Input: Starting the Cycle

**Driver presses "Intake" button**:

```java
// RobotContainer.java - Button binding
controller.a().onTrue(
    superstructure.commands().intake()
);
```

**What happens**:
- Button A pressed
- Command factory `superstructure.commands().intake()` creates command
- Command executes, calling `superstructure.setGoal(MechanismState.INTAKE)`

### State Transition: HOME → INTAKE

**Superstructure receives goal**:

```java
// Superstructure.java
public void setGoal(MechanismState goal) {
    this.goal = goal;
}
```

**Periodic method runs** (every 20ms):

```java
@Override
public void periodic() {
    // Update current state toward goal
    currentState = goal;

    // Apply state to subsystems
    arm.setGoal(currentState.armAngleRads);
    shooter.runVelocity(currentState.leftShooterSpeed,
                       currentState.rightShooterSpeed);
    intake.runVolts(currentState.intakeVolts);
    index.runVolts(currentState.indexVolts);

    // Check for automatic transitions
    checkTransitions();
}
```

**From Constants.java**:
```java
MechanismState.INTAKE = new MechanismState(
    -0.646,  // Arm angle (keep stowed)
    0, 0,    // Shooter off
    12, 4    // Intake 12V, Index 4V
);
```

**Result**:
- Arm: Stays at -37° (stowed)
- Shooter: Motors off
- Intake: Runs at 12V (full speed)
- Index: Runs at 4V (helping pull note)

### Sensor Feedback: Note Detected

**Beam break sensor trips**:

```java
// Superstructure.java - checkTransitions()
private void checkTransitions() {
    // INTAKE → SUBWOOFER when note detected
    if (currentState == MechanismState.INTAKE && beamBreak.get()) {
        currentState = MechanismState.SUBWOOFER;
        goal = MechanismState.SUBWOOFER;  // Also update goal
    }
}
```

**This is automatic** - driver didn't press anything, state machine handled it.

### State Transition: INTAKE → SUBWOOFER

**New state from Constants.java**:
```java
MechanismState.SUBWOOFER = new MechanismState(
    -0.401,  // Arm angle -23°
    368, 450,// Shooter speeds (left, right)
    0, 0     // Intake/Index off
);
```

**Subsystems respond**:

**Arm**:
```java
// ArmSubsystem.periodic()
public void periodic() {
    // Goal changed from -0.646 to -0.401
    pid.setGoal(goal);

    // Calculate motion profile
    double pidOutput = pid.calculate(inputs.positionRads);
    double ffOutput = ffModel.calculate(goal, pid.getSetpoint().velocity);

    // Send to hardware
    io.setVoltage(pidOutput + ffOutput);
}
```
- Arm smoothly pivots from -37° to -23° (ProfiledPID ensures smooth motion)

**Shooter**:
```java
// ShooterSubsystem.runVelocity()
public void runVelocity(double leftSpeed, double rightSpeed) {
    // Speeds changed from 0 to 368/450
    io.setVelocity(leftSpeed, rightSpeed);
}
```
- Left flywheel spins up to 368 rad/s
- Right flywheel spins up to 450 rad/s

**Intake & Index**:
- Both stop (voltages = 0)

**LED**:
```java
// Superstructure sets LED color based on state
if (currentState == MechanismState.HOME) {
    led.setColor(LEDColor.PURPLE);
} else if (beamBreak.get() && atGoal()) {
    led.setColor(LEDColor.GREEN);  // Ready to shoot!
} else if (beamBreak.get()) {
    led.setColor(LEDColor.PURPLE_FLASH);  // Has note, preparing
} else {
    led.setColor(LEDColor.ORANGE);  // Busy
}
```

### Driver Input: Shooting

**Driver presses "Shoot" button**:

```java
// RobotContainer.java
controller.b().onTrue(
    superstructure.commands().shoot()
);
```

**Command sets goal to SHOOT_SUBWOOFER**:

```java
MechanismState.SHOOT_SUBWOOFER = new MechanismState(
    -0.401,      // Arm angle (same as SUBWOOFER)
    441, 540,    // Shooter speeds boosted 1.2x
    0, 4         // Index engages at 4V
);
```

**Subsystems respond**:

**Arm**: Stays at -23° (no change)

**Shooter**: Speeds increase to 441/540 rad/s (20% boost)

**Index**: Engages at 4V, pushing note into shooter

### The Launch

**Physical sequence**:
1. Index pushes note upward (4V = ~60 RPM on index wheel)
2. Note contacts spinning shooter flywheels
3. Flywheels grab and accelerate note
4. Note launches at ~10-15 m/s toward speaker
5. Beam break sensor clears (~0.05s after index starts)

**In code** (happens fast, ~0.1-0.2 seconds total):
```java
// Index motor running
io.setVoltage(4.0);  // Pushing note

// Shooter motors at high speed
leftMotor.setVelocity(441);   // rad/s
rightMotor.setVelocity(540);  // rad/s

// 0.05 seconds later: beam break clears
beamBreak.get() == false  // Note is gone!
```

### Automatic Reset: SHOOT → HOME

**State machine detects note absence**:

```java
// Superstructure.checkTransitions()
private void checkTransitions() {
    // Any SHOOT state → HOME when note leaves
    if (currentState.name().startsWith("SHOOT") && !beamBreak.get()) {
        if (debounceTimer.hasElapsed(0.1)) {  // Wait 0.1s to be sure
            currentState = MechanismState.HOME;
            goal = MechanismState.HOME;
        }
    }
}
```

**HOME state**:
```java
MechanismState.HOME = new MechanismState(
    -0.646,  // Arm to stowed (-37°)
    0, 0,    // Shooter off
    0, 0     // Intake/Index off
);
```

**Subsystems return to idle**:
- Arm pivots back to -37° (stowed)
- Shooter motors stop
- Index stops
- LED turns purple

**Robot ready for next cycle!**

---

## Timing and Coordination

Understanding when things happen relative to each other.

### Timeline of a Complete Cycle

```
Time (s)  State           Arm        Shooter      Intake  Index   BeamBreak  LED
───────────────────────────────────────────────────────────────────────────────────
0.0       HOME            -37°       Off          Off     Off     Clear      Purple

          ↓ Driver presses "Intake" button

0.0       INTAKE          -37°       Off          12V     4V      Clear      Orange
0.5       INTAKE          -37°       Off          12V     4V      Clear      Orange
1.0       INTAKE          -37°       Off          12V     4V      Clear      Orange

          ↓ Note enters, beam break trips (automatic transition)

1.1       SUBWOOFER       -37°→-23°  0→368/450    Off     Off     Broken     Purple Flash
1.3       SUBWOOFER       -30°       250/350      Off     Off     Broken     Purple Flash
1.5       SUBWOOFER       -25°       350/430      Off     Off     Broken     Purple Flash
1.7       SUBWOOFER       -23°       368/450      Off     Off     Broken     Green ✓

          ↓ Driver presses "Shoot" button (sees green LED)

1.7       SHOOT_SUBWOOFER -23°       441/540↑     Off     4V↑     Broken     Orange
1.8       SHOOT_SUBWOOFER -23°       441/540      Off     4V      Clear↓     Orange

          ↓ Beam break clears (automatic transition after 0.1s debounce)

1.9       HOME            -23°→-37°  540→0        Off     Off     Clear      Purple
2.1       HOME            -30°       300          Off     Off     Clear      Purple
2.3       HOME            -37°       0            Off     Off     Clear      Purple ✓

Total cycle: ~2.3 seconds
```

### Critical Timing Insights

**1. Arm positioning during spin-up** (1.1s - 1.7s)
- Arm and shooter prepare **simultaneously**
- Both must finish before shooting
- ProfiledPID ensures smooth arm motion (no jerking)
- PID on shooter ensures accurate velocity

**Why this matters**: Preparing in parallel saves ~0.5s per cycle (vs sequential).

**2. Debounce delay** (0.1s after beam break clears)
- Prevents false transitions if note briefly blocks sensor
- Ensures note has actually left before resetting
- Trade-off: Adds 0.1s to cycle time

**Why this matters**: Without debounce, might reset while note still in robot (bad).

**3. Shooter speed boost** (1.2x during SHOOT states)
- Compensates for energy loss when note contacts wheels
- Ensures note exits at target velocity
- Only active during actual shooting (saves power)

**Why this matters**: Consistent shot power = consistent accuracy.

---

## Multi-Subsystem Coordination Patterns

How the code coordinates multiple subsystems.

### Pattern 1: Simultaneous Preparation

**The problem**: Arm and shooter both need time to reach targets.

**Bad approach** (sequential):
```java
// Wait for arm, THEN spin up shooter (slow!)
arm.setGoal(SUBWOOFER_ANGLE);
waitUntil(() -> arm.atGoal());  // ~0.6s

shooter.runVelocity(368, 450);
waitUntil(() -> shooter.atSpeed());  // ~0.5s

// Total: ~1.1s
```

**Good approach** (parallel):
```java
// State machine sets both at once
currentState = MechanismState.SUBWOOFER;

// In periodic (every 20ms):
arm.setGoal(currentState.armAngleRads);        // Start moving
shooter.runVelocity(currentState.leftSpeed,    // Start spinning
                   currentState.rightSpeed);

// Both happen simultaneously
// Total: ~0.6s (limited by slower subsystem)
```

**Code enabler**: State machine sets all subsystem targets at once.

### Pattern 2: Sensor-Driven Transitions

**The problem**: Driver can't react fast enough to sensor events.

**Bad approach** (manual):
```java
// Driver must watch for note, then manually switch states
// Reaction time: ~0.3-0.5s
// Error-prone under pressure
```

**Good approach** (automatic):
```java
// State machine watches sensor every 20ms
if (currentState == INTAKE && beamBreak.get()) {
    currentState = SUBWOOFER;  // Instant transition
}
// Reaction time: ~0.02s (one loop)
```

**Code enabler**: Periodic checking + automatic transitions.

### Pattern 3: Conditional Execution

**The problem**: Only shoot when ready.

**Bad approach** (no checks):
```java
// Shoot immediately when button pressed
// Result: Note launches at wrong angle/speed (miss!)
```

**Good approach** (condition checking):
```java
// Command with requirements
public Command shoot() {
    return run(() -> {
        if (atGoal()) {  // Check: arm + shooter ready?
            setGoal(currentState.shootingState());
        }
    });
}

private boolean atGoal() {
    return arm.atGoal() &&
           shooter.atSpeed() &&
           beamBreak.get();
}
```

**Alternative**: LED feedback
```java
// Visual indicator to driver
if (atGoal()) {
    led.setGreen();  // Driver knows: safe to shoot
} else {
    led.setOrange(); // Still preparing
}
```

**Code enabler**: Sensor feedback + conditional logic.

### Pattern 4: State-Based Safety

**The problem**: Prevent invalid operations.

**Bad approach** (no protection):
```java
// Allow intake while shooting (jam!)
// Allow shooting without note (waste time)
```

**Good approach** (state enforcement):
```java
// State machine ensures valid sequences
HOME → INTAKE only
INTAKE → SUBWOOFER only when note detected
SUBWOOFER → SHOOT only (can't go back to INTAKE)
SHOOT → HOME only when note clears

// Invalid transitions prevented by state machine logic
```

**Code enabler**: Enum-based states + transition rules.

---

## Variations: Different Shooting Positions

The same coordination pattern works for all shooting positions.

### Subwoofer Shot (Close Range)

**Distance**: ~1.5 meters from speaker
**Arm angle**: -23° (low)
**Shooter speeds**: 368/450 rad/s (high power)
**Strategy**: Quick cycles, high-percentage shots

```java
MechanismState.SUBWOOFER = new MechanismState(
    -0.401,   // -23° (low angle)
    368, 450, // High speeds
    0, 0
);

MechanismState.SHOOT_SUBWOOFER = new MechanismState(
    -0.401,
    441, 540, // Boosted
    0, 4      // Index engages
);
```

### Mid-Range Shots

**Mid-Low**:
- Distance: ~2.5 meters
- Arm: 0° (horizontal)
- Speeds: 327/400 rad/s

**Mid-High**:
- Distance: ~3.5 meters
- Arm: 46° (elevated)
- Speeds: 286/350 rad/s

**Pattern**: Same state machine flow, different parameters.

### Amp Shot (Special)

**Distance**: Adjacent to amp (requires precise positioning)
**Arm angle**: 74° (near vertical)
**Shooter speeds**: 220/250 rad/s (gentle, not fast)
**Strategy**: Slow lob into amp opening

```java
MechanismState.AMP = new MechanismState(
    1.292,    // 74° (nearly vertical)
    220, 250, // Low speeds (lob, not shoot)
    0, 0
);

MechanismState.SHOOT_AMP = new MechanismState(
    1.292,
    264, 300, // Boosted (still slow compared to speaker)
    0, 4
);
```

**Key difference**: Amp requires precision positioning (swerve drive critical).

---

## Error Handling and Edge Cases

What happens when things go wrong?

### Case 1: Note Jams

**Symptom**: Beam break stays triggered, but shooter sounds wrong

**Code response**:
```java
// If in SHOOT state for >2 seconds and beam still broken
if (currentState.name().startsWith("SHOOT") &&
    beamBreak.get() &&
    shootTimer.hasElapsed(2.0)) {

    // Emergency: reverse intake/index to clear
    intake.runVolts(-12.0);  // Negative = reverse
    index.runVolts(-4.0);

    // Alert driver
    led.setRed();
}
```

**Driver action**: Must manually clear jam, reset state machine.

### Case 2: Beam Break Sensor Failure

**Symptom**: Sensor always reads false (or always true)

**Code impact**:
- If always false: Never auto-transition from INTAKE (driver must manually advance)
- If always true: Never auto-reset from SHOOT (stuck in shooting state)

**Mitigation**:
```java
// Manual override commands
public Command manualAdvanceState() {
    return runOnce(() -> {
        currentState = getNextState(currentState);
    });
}

// Driver can manually cycle through states if sensor fails
```

**Prevention**: Test beam break in pre-match checks!

### Case 3: Arm Not at Goal

**Symptom**: Driver presses shoot, but arm still moving

**Code response**:
```java
// shoot() command with condition
public Command shoot() {
    return run(() -> {
        if (arm.atGoal()) {  // Only shoot when arm ready
            setGoal(currentState.shootingState());
        }
    });
}

// Also: LED provides feedback
if (!arm.atGoal()) {
    led.setOrange();  // "Not ready yet"
}
```

**Driver action**: Wait for green LED before shooting.

### Case 4: Shooter Not Up to Speed

**Symptom**: Shooter hasn't reached target velocity

**Code response**:
```java
private boolean atGoal() {
    return arm.atGoal() &&
           shooter.atSpeed() &&  // Check shooter too
           beamBreak.get();
}

// shooter.atSpeed() implementation:
public boolean atSpeed() {
    double leftError = Math.abs(leftTarget - leftActual);
    double rightError = Math.abs(rightTarget - rightActual);

    return leftError < 10 && rightError < 10;  // Within 10 rad/s
}
```

**Result**: Won't shoot until both arm and shooter ready.

---

## Optimizations and Tuning

How teams refine the scoring mechanism.

### Optimization 1: Shot Angle Tuning

**Problem**: Shots miss high/low depending on distance.

**Solution**: Empirical testing + adjustment

```java
// Before tuning (guess):
MechanismState.SUBWOOFER = new MechanismState(-0.40, ...);

// After testing:
// - Shots land too low
// - Increase angle by 0.02 radians

// After tuning (measured):
MechanismState.SUBWOOFER = new MechanismState(-0.38, ...);
```

**Process**:
1. Shoot 10 notes from subwoofer
2. Count makes/misses
3. Adjust angle by ±0.02 rad
4. Repeat until >90% accuracy

### Optimization 2: Shooter Speed Tuning

**Problem**: Notes hit rim, don't go in.

**Solution**: Adjust flywheel speeds

```java
// Symptoms:
// - Notes bounce off front rim: Too fast, increase arc (lower speed)
// - Notes fall short: Too slow, increase speed

// Tuning:
MechanismState.SUBWOOFER = new MechanismState(
    -0.401,
    368 + tuningOffset,  // Adjust both speeds together
    450 + tuningOffset,
    0, 0
);

// Test, measure, adjust
```

### Optimization 3: Cycle Time Reduction

**Problem**: Slow cycles = fewer points.

**Solution**: Reduce delays

**Targets**:
- Arm motion time: Tune ProfiledPID constraints
  ```java
  // Faster (but riskier - may oscillate):
  new Constraints(maxVelocity * 1.2, maxAccel * 1.5)
  ```

- Shooter spin-up time: Tune PID + feedforward
  ```java
  // Better kV (feedforward) = faster convergence
  SimpleMotorFeedforward ff = new SimpleMotorFeedforward(kV_tuned);
  ```

- Debounce time: Reduce if sensor is reliable
  ```java
  // From 0.1s to 0.05s (saves 0.05s per cycle)
  if (debounceTimer.hasElapsed(0.05)) { ... }
  ```

**Risk**: Faster = less stable. Must test extensively.

### Optimization 4: Spin Control

**Problem**: Notes curve left/right unpredictably.

**Solution**: Differential wheel speeds (backspin/topspin)

```java
// Right wheel faster = backspin (more arc, softer landing)
MechanismState.SUBWOOFER = new MechanismState(
    -0.401,
    368,  // Left
    450,  // Right (faster = backspin)
    0, 0
);

// Experiment with ratios:
// - More backspin: Increase right relative to left
// - Less backspin: Make speeds closer
```

**Advanced**: Different ratios for different distances.

---

## Telemetry and Debugging

How to diagnose issues during development.

### Key Logging Points

```java
// Superstructure.periodic()
Logger.recordOutput("Scoring/CurrentState", currentState.name());
Logger.recordOutput("Scoring/Goal", goal.name());
Logger.recordOutput("Scoring/BeamBreak", beamBreak.get());
Logger.recordOutput("Scoring/AtGoal", atGoal());

// Arm
Logger.recordOutput("Arm/AngleRads", inputs.positionRads);
Logger.recordOutput("Arm/GoalRads", goal);
Logger.recordOutput("Arm/AtGoal", atGoal());

// Shooter
Logger.recordOutput("Shooter/LeftSpeed", inputs.leftVelocityRadPerSec);
Logger.recordOutput("Shooter/RightSpeed", inputs.rightVelocityRadPerSec);
Logger.recordOutput("Shooter/LeftTarget", leftTarget);
Logger.recordOutput("Shooter/RightTarget", rightTarget);
Logger.recordOutput("Shooter/AtSpeed", atSpeed());

// Index
Logger.recordOutput("Index/Voltage", inputs.appliedVolts);
```

### Debugging Common Issues

**Issue**: "Robot doesn't shoot when I press button"

**Diagnosis**:
1. Check AdvantageScope logs:
   - Is state changing to SHOOT_SUBWOOFER? (If no: button binding issue)
   - Is arm at goal? (If no: arm stuck or slow)
   - Is shooter at speed? (If no: shooter issue)
   - Is beam break true? (If no: note not present or sensor issue)

2. Check specific subsystem:
   ```java
   // If arm not at goal, check:
   Logger.recordOutput("Arm/Error", goal - actual);
   Logger.recordOutput("Arm/Voltage", appliedVolts);
   // Large error + low voltage = motor issue or PID gains
   ```

**Issue**: "Note launches at wrong angle"

**Diagnosis**:
1. Check arm position log vs target:
   ```java
   // Is arm actually at commanded angle?
   // If yes: Arm working, angle is wrong (tuning issue)
   // If no: Arm not reaching target (mechanical or control issue)
   ```

2. Graph arm position over time:
   - Should be smooth S-curve (ProfiledPID)
   - If jerky: PID tuning issue
   - If drifts: Gravity compensation inadequate

**Issue**: "Sometimes shoots, sometimes doesn't"

**Diagnosis**: Likely timing/race condition
1. Check time from SUBWOOFER to SHOOT state:
   ```java
   // Log timestamps
   Logger.recordOutput("Scoring/StateChangeTime", Timer.getFPGATimestamp());
   ```

2. Check atGoal() conditions:
   ```java
   // Log each individually
   Logger.recordOutput("Scoring/ArmReady", arm.atGoal());
   Logger.recordOutput("Scoring/ShooterReady", shooter.atSpeed());
   Logger.recordOutput("Scoring/NoteReady", beamBreak.get());
   ```

3. If shooter sometimes not ready: Increase tolerance or delay

---

## The Complete Picture

Let's see how everything connects.

### Code Flow Diagram

```
Driver Input                    Sensors
     ↓                              ↓
 [Controller]               [Beam Break]
     ↓                              ↓
     └─────→ [RobotContainer] ←────┘
                   ↓
             [Superstructure]
                   ↓
     ┌─────────────┼─────────────────────┐
     ↓             ↓                     ↓
  [State      [Subsystem          [Transition
  Machine]    Commands]            Logic]
     ↓             ↓                     ↓
     └─────────────┼─────────────────────┘
                   ↓
     ┌─────────────┼──────────────┬──────────┬─────────┐
     ↓             ↓              ↓          ↓         ↓
  [Arm]      [Shooter]      [Intake]    [Index]    [LED]
     ↓             ↓              ↓          ↓         ↓
  [ArmIO]   [ShooterIO]   [IntakeIO]  [IndexIO]  [LEDIO]
     ↓             ↓              ↓          ↓         ↓
 [Motors]     [Motors]       [Motors]   [Motors]  [LED Strip]
     ↓             ↓              ↓          ↓         ↓
  PHYSICAL ROBOT ACTIONS
```

### Data Flow for One Cycle

```
1. Button Press
   Controller.a() → RobotContainer → superstructure.commands().intake()

2. State Change
   intake() command → superstructure.setGoal(INTAKE)

3. Subsystem Commands
   Superstructure.periodic() → {
     arm.setGoal(INTAKE.armAngle)
     shooter.runVelocity(INTAKE.shooterSpeeds)
     intake.runVolts(INTAKE.intakeVolts)
     index.runVolts(INTAKE.indexVolts)
   }

4. Hardware Execution
   Each subsystem.periodic() → IO.updateInputs() → read sensors
                              → Calculate control outputs
                              → IO.setVoltage()/setVelocity() → motors move

5. Sensor Feedback
   BeamBreak.get() → true → Superstructure.checkTransitions()

6. Automatic Transition
   checkTransitions() → currentState = SUBWOOFER

7. New Commands
   Superstructure.periodic() → {
     arm.setGoal(SUBWOOFER.armAngle)      // -23°
     shooter.runVelocity(SUBWOOFER.speeds) // 368/450
     intake.runVolts(0)                    // Off
     index.runVolts(0)                     // Off
   }

8. Wait for Ready
   arm.atGoal() == true && shooter.atSpeed() == true → LED.green()

9. Shoot Command
   Controller.b() → superstructure.commands().shoot()

10. Shoot State
    setGoal(SHOOT_SUBWOOFER) → {
      arm stays at -23°
      shooter increases to 441/540
      index activates at 4V
    }

11. Launch
    Index pushes → Note contacts shooter → Launches → BeamBreak clears

12. Auto Reset
    checkTransitions() → !beamBreak.get() → currentState = HOME

13. Return to Idle
    Superstructure.periodic() → all subsystems to HOME state
```

---

## Key Takeaways

### Why This Architecture Works

1. **Separation of Concerns**
   - Each subsystem handles one mechanism
   - Superstructure handles coordination
   - Driver handles high-level goals

2. **Automatic Transitions**
   - Reduces driver workload
   - Faster reaction than human (20ms vs 300ms)
   - Consistent execution under pressure

3. **Parallel Execution**
   - Arm and shooter prepare simultaneously
   - Saves ~0.5s per cycle
   - More cycles = more points

4. **Sensor-Driven Logic**
   - Beam break confirms note presence
   - Enables automatic state flow
   - Prevents errors (shooting without note)

5. **State Machine Simplicity**
   - 9 states cover all scenarios
   - Clear transition rules
   - Easy to debug and tune

### Design Patterns Demonstrated

1. **State Pattern**: Enum-based states with associated data
2. **Command Pattern**: Button bindings to command factories
3. **Observer Pattern**: Sensors trigger state transitions
4. **Facade Pattern**: Superstructure simplifies multi-subsystem control
5. **IO Abstraction**: Hardware interface for testing/simulation

### What Makes This Code "Good"

**Readable**:
- State names describe what robot is doing
- Clear subsystem responsibilities
- Self-documenting through structure

**Maintainable**:
- Tuning: Change values in Constants.java
- Debug: Comprehensive logging
- Extend: Add new states without changing logic

**Robust**:
- Automatic transitions reduce human error
- Sensor feedback provides verification
- Debouncing prevents false triggers

**Performant**:
- Parallel preparation
- Minimal delays
- Optimized cycle time

---

## What's Next?

You've now seen the complete scoring mechanism - from floor to speaker, from button press to motor voltage.

**You understand**:
- ✅ The physical path of a note through the robot
- ✅ The code path from driver input to subsystem actions
- ✅ How the state machine coordinates everything
- ✅ Why timing and sensor feedback matter
- ✅ How to debug and optimize scoring

**Continue exploring**:
- **[Hardware-IO Pattern](./hardware-io-pattern.md)** - Deep dive into the abstraction layer
- **[Subsystems in Detail](./subsystems.md)** - Review individual subsystem implementations
- **[State Machine & Superstructure](./state-machine.md)** - Review state machine architecture
- **[Swerve Drive](./swerve-drive.md)** - Understand robot positioning for shots

---

:::tip Practice Exercise

Try to answer:

1. **Without looking**: Draw the state transition flow from HOME to HOME (full cycle).

2. **Code tracing**: If the beam break sensor returns false in the INTAKE state, what happens next periodic cycle?

3. **Design question**: Why does the SHOOT state boost shooter speeds by 1.2x instead of preparing at that speed from the start?

4. **Optimization**: If you wanted to reduce cycle time by 0.3 seconds, where would you look first?

:::

<details>
<summary>Answers</summary>

1. **State flow**:
   ```
   HOME → [driver presses intake] → INTAKE →
   [beam break trips] → SUBWOOFER → [driver presses shoot] →
   SHOOT_SUBWOOFER → [beam break clears] → HOME
   ```

2. **Code trace**:
   - `checkTransitions()` runs but condition `currentState == INTAKE && beamBreak.get()` is false
   - No transition occurs
   - Stays in INTAKE state
   - Intake motor continues running at 12V
   - Next cycle, checks again

3. **Design reasoning**:
   - Shooters prepared at exact target speeds (368/450)
   - Boost compensates for energy loss when note contacts wheels
   - If prepared at boosted speed, would overspeed when no note present
   - Also: Safety (don't run at max power unnecessarily)

4. **Optimization targets**:
   - **First**: Arm motion profile (largest single delay ~0.6s)
     - Increase maxVelocity/maxAcceleration in ProfiledPID constraints
     - Risk: Arm may oscillate or overshoot
   - **Second**: Debounce timer (0.1s fixed delay)
     - Reduce from 0.1s to 0.05s
     - Risk: May false-trigger if sensor noisy
   - **Third**: Shooter spin-up (feedforward tuning)
     - Better kV = faster convergence
     - Requires empirical testing

</details>

---

:::success You Did It!
You've completed the deep dive into Bebop's scoring mechanism. You can now read robot code and visualize the physical actions. That's the foundation of FRC programming!
:::
