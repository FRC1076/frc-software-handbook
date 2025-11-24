---
sidebar_position: 1
---

# Subsystems in Detail

Each subsystem on Bebop is an independent module responsible for one major function. Let's explore how each works, from physical mechanism to code implementation.

---

## 1. Drive Subsystem: Swerve Mobility

### What It Does Physically

The drive subsystem moves the robot anywhere on the 54' x 27' field with precision.

**Physical Components**:
- **4 Swerve Modules** (one at each corner)
  - Each module has 2 motors: one for driving (moving forward/backward), one for turning (rotating the wheel)
  - Drive motors: REV Spark Max with NEO brushless motors
  - Turn motors: REV Spark Max with NEO 550 brushless motors
  - Absolute encoders: CTRE CANcoder on each module to know wheel orientation
- **Gyroscope**: CTRE Pigeon2 IMU tracks robot rotation on the field
- **Wheelbase**: 27.5" x 27.5" (square configuration)
- **Wheels**: 4-inch diameter (SDS standard

 swerve wheels)

**What makes swerve special**:
- Each wheel can point in any direction independently
- Robot can drive forward/backward/sideways without turning
- Can rotate in place
- Enables "field-oriented drive" (push joystick north, robot goes north regardless of which way it's facing)

### Code Architecture

**Main Files**:
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) - High-level drive control
- [`ModuleIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java#L41-L120) - Individual module control
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) - Gyroscope interface

**Key Concepts**:

```java
// DriveSubsystem manages an array of 4 modules
private final Module[] modules = new Module[4];

// Each module knows its position on the robot
modules[0] = new Module(io[0], 0);  // Front Left
modules[1] = new Module(io[1], 1);  // Front Right
modules[2] = new Module(io[2], 2);  // Back Left
modules[3] = new Module(io[3], 3);  // Back Right
```

**Control Flow**:
1. Driver moves joystick
2. `DriveSubsystem.runVelocity()` converts joystick input to desired chassis speeds
3. `SwerveDriveKinematics` calculates what each module needs to do
4. Each `Module` controls its drive and turn motors via PID
5. Odometry tracks where the robot is on the field

**From Code to Action**:
```java
// This code in RobotContainer.java:
drive.commands().driveFO(
    () -> -controller.getLeftY(),    // Forward/backward
    () -> -controller.getLeftX(),    // Left/right
    () -> -controller.getRightX()    // Rotation
)

// Results in: Robot drives in field-oriented mode (joystick north = robot goes north)
// even if robot is rotated 180°
```

See **[Swerve Drive Deep Dive](./swerve-drive.md)** for complete technical explanation.

---

## 2. Arm Subsystem: Angle Positioning

### What It Does Physically

The arm is a pivoting mechanism that positions the note at different angles for shooting.

**Physical Components**:
- **2x REV Spark Max motors** (CAN IDs 6 and 7)
  - Configured as leader/follower for more torque
  - Geared down to provide high power for lifting
- **Absolute Encoder**: DutyCycle encoder on the arm joint
  - Always knows arm position (even after power cycle)
  - Mounted at the pivot point
- **Mechanical Range**: -90° (stowed against robot) to +90° (pointing straight up)

**Physical Positions**:
- **Stowed** (-37°): Home position, arm down against robot frame
- **Subwoofer** (-23°): Low angle for close shots
- **Mid-Low** (0°): Horizontal, medium distance
- **Mid-High** (46°): Elevated for long shots
- **Amp** (74°): Near-vertical for amp scoring

### Code Architecture

**Main Files**:
- [`ArmSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmSubsystem.java#L22-L70) - Arm control logic
- [`ArmIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIOHardware.java#L19-L60) - Motor and sensor interface

**Key Concepts**:

```java
// ProfiledPIDController - moves smoothly to target, respects max velocity/acceleration
private final ProfiledPIDController pid = new ProfiledPIDController(
    kP,                                    // Proportional gain
    kD,                                    // Derivative gain
    new Constraints(maxVelocity, maxAccel) // Motion limits
);

// Gravity compensation - counteracts arm weight
private final ArmFeedforward ffModel = new ArmFeedforward(
    0, kG, 0  // kG = gravity compensation constant
);
```

**Control Flow**:
1. Superstructure sets target angle (e.g., "go to subwoofer position")
2. ProfiledPID calculates smooth path to target
3. Feedforward adds compensation for gravity (arm weight pulls down)
4. Combined voltage sent to motors
5. Absolute encoder provides real position for closed-loop control

**From Code to Action**:
```java
// Constants.java defines the angle
public static final double SUBWOOFER_ANGLE = -0.401;  // radians (~-23°)

// ArmSubsystem moves to it
public void setGoal(double angleRads) {
    pid.setGoal(angleRads);
}

// Result: Arm smoothly pivots to -23° and holds position
```

**Why ProfiledPID?**
- Without it: Arm would slam to position (dangerous!)
- With it: Smooth acceleration/deceleration, controlled motion
- Gravity compensation prevents arm from sagging under its own weight

---

## 3. Shooter Subsystem: Launch System

### What It Does Physically

The shooter is a dual-flywheel system that launches notes at high velocity into scoring zones.

**Physical Components**:
- **2x REV Spark Max motors** (Left: CAN 28, Right: CAN 8)
  - Independent control allows creating spin on the note
  - Run at different speeds intentionally (for accuracy/spin)
- **High-speed flywheels**: Wheels that spin continuously during shooting
  - Note is fed between the wheels
  - Wheels grab and launch the note at high velocity

**Speed Ranges**:
- **Subwoofer**: 368 rad/s (left), 450 rad/s (right) - Highest speeds for close power shots
- **Mid-Low**: 327 rad/s (left), 400 rad/s (right)
- **Mid-High**: 286 rad/s (left), 350 rad/s (right)
- **Amp**: 220 rad/s (left), 250 rad/s (right) - Lowest speeds for gentle amp shots
- **Shooting boost**: All speeds multiplied by 1.2 during actual shot

### Code Architecture

**Main Files**:
- [`ShooterSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterSubsystem.java#L17-L65) - Dual motor control
- [`ShooterIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/shooter/ShooterIOHardware.java#L18-L60) - Motor interface

**Key Concepts**:

```java
// Dual motor control - each side independently controlled
public void runVelocity(double leftVelocityRadPerSec, double rightVelocityRadPerSec) {
    leftMotor.setVelocity(leftVelocityRadPerSec);
    rightMotor.setVelocity(rightVelocityRadPerSec);
}

// SimpleMotorFeedforward - predicts voltage needed for target speed
private final SimpleMotorFeedforward ffModel = new SimpleMotorFeedforward(kV);
```

**Control Flow**:
1. Superstructure sets target speeds based on state (e.g., SUBWOOFER)
2. Each motor's PID controller maintains that speed
3. When ready to shoot, speeds increase by 20% (1.2x multiplier)
4. Index motor feeds note into spinning flywheels
5. Note launches toward target

**From Code to Action**:
```java
// Constants.java defines speeds for each state
MechanismState.SUBWOOFER = new MechanismState(
    -0.401,    // Arm angle
    368, 450,  // Left/Right shooter speeds (rad/s)
    12, 4      // Intake/Index voltages
);

// ShooterSubsystem runs at those speeds
public void runVelocity(double left, double right) {
    io.setVelocity(left, right);
}

// Result: Flywheels spin at 368/450 rad/s, ready to shoot
```

**Why Two Motors?**
- Spin control: Different speeds create backspin/topspin
- Redundancy: If one motor fails, other might still work
- Power: Two motors provide more launching force

---

## 4. Intake Subsystem: Ground Collection

### What It Does Physically

The intake pulls notes from the floor into the robot.

**Physical Components**:
- **1x REV Spark Max motor** (CAN ID 5)
- **Intake wheels/rollers**: Spinning wheels at front of robot
  - Positioned low to the ground (touches carpet)
  - Rubber/foam wheels grip the note
  - Pull it into the robot when spinning

**Physical Operation**:
- Robot drives toward note on floor
- Intake motor spins (12V)
- Wheels grip note and pull it inward
- Note travels through intake channel toward index

### Code Architecture

**Main Files**:
- [`IntakeSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeSubsystem.java#L13-L44) - Simple control
- [`IntakeIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/intake/IntakeIOHardware.java#L16-L42) - Motor interface

**Key Concepts**:

```java
// Simple voltage control - no PID, just run at fixed power
public void runVolts(double volts) {
    io.setVoltage(volts);
}

// Command factory makes it easy to use
public Command runVoltsCommand(Supplier<Double> volts) {
    return run(() -> runVolts(volts.get()));
}
```

**Control Flow**:
1. Driver or superstructure activates intake
2. Motor runs at 12V (full speed forward)
3. Wheels spin and grip note
4. Note pulled into robot
5. Beam break sensor detects note presence

**From Code to Action**:
```java
// In Superstructure during INTAKE state:
intake.runVolts(12.0);  // Full power

// Result: Intake wheels spin at max speed, pulling in note
```

**Why Simple Voltage Control?**
- Intake doesn't need precise speed (just "pull hard")
- No position tracking needed
- Simpler = fewer things to break

---

## 5. Index Subsystem: Note Transfer

### What It Does Physically

The index is like a conveyor belt that moves the note from intake to shooter.

**Physical Components**:
- **1x REV Spark Max motor** (CAN ID 61)
- **Transfer wheels/belt**: Internal mechanism between intake and shooter
  - Grips note after intake collects it
  - Holds note in place until shooting
  - Feeds note into shooter flywheels when commanded

**Physical Operation**:
- During intake: Runs slowly (4V) to help pull note in
- While holding note: Off (note rests in position)
- During shooting: Runs (4V) to feed note into shooter flywheels

### Code Architecture

**Main Files**:
- [`IndexSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexSubsystem.java#L13-L44) - Transfer control
- [`IndexIOHardware.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/index/IndexIOHardware.java#L16-L42) - Motor interface

**Key Concepts**:

```java
// Same pattern as intake - simple voltage control
public void runVolts(double volts) {
    io.setVoltage(volts);
}
```

**Control Flow**:
1. During INTAKE state: Runs at 4V to assist intake
2. During pre-shoot states: Off (holds note in place)
3. During SHOOT states: Runs at 4V to feed into shooter
4. After shot: Turns off

**From Code to Action**:
```java
// During SHOOT_SUBWOOFER state:
index.runVolts(4.0);  // Feed note into shooter

// Result: Note pushed into spinning shooter flywheels, launches
```

**Why Low Voltage?**
- Just needs to push note gently into shooter
- High voltage might damage note or jam mechanism
- 4V is "just enough" power

---

## 6. LED Subsystem: Status Indication

### What It Does Physically

LEDs provide instant visual feedback about robot state - critical during competition.

**Physical Components**:
- **LED strips** (controlled via 3 digital output pins)
- **Colors indicate states**:
  - Purple: Robot is empty (no note)
  - Purple Flash: Robot has a note
  - Orange: Robot busy (transitioning states)
  - Green: Ready to shoot

**Why This Matters**:
- Drivers can't always feel if note was collected
- Human players need to know when to pass notes
- Audience/referees can see robot status

### Code Architecture

**Main Files**:
- [`LEDSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/led/LEDSubsystem.java) - LED control logic

**Key Concepts**:

```java
// Enum defines possible LED states
public enum LEDState {
    PURPLE,
    PURPLE_FLASH,
    ORANGE,
    GREEN
}

// Subsystem sets colors based on robot state
public void setState(LEDState state) {
    currentState = state;
    // Digital outputs control LED colors
}
```

**Control Flow**:
1. Superstructure determines current state
2. Maps state to LED color (e.g., HAS_NOTE → PURPLE_FLASH)
3. LED subsystem sets digital outputs
4. LEDs change color

**From Code to Action**:
```java
// Superstructure checks beam break
if (beamBreak.get()) {
    led.setState(LEDState.PURPLE_FLASH);  // Show "we have note"
} else {
    led.setState(LEDState.PURPLE);         // Show "empty"
}

// Result: LEDs flash purple, driver knows note was collected
```

---

## How Subsystems Communicate

### Direct Communication (Bad Practice)

```java
// DON'T DO THIS - subsystems shouldn't directly control each other
public class IntakeSubsystem {
    private ArmSubsystem arm;  // BAD!

    public void intake() {
        arm.setAngle(-37);  // Intake controlling arm directly
        runMotor(12);
    }
}
```

**Problems**:
- Tight coupling - can't change one without affecting others
- Hard to test - need all subsystems even for unit tests
- Unclear responsibility - who's in charge?

### Coordinated Communication (Good Practice)

```java
// Superstructure coordinates everything
public class Superstructure {
    private final ArmSubsystem arm;
    private final IntakeSubsystem intake;
    private final ShooterSubsystem shooter;

    public void transitionTo(MechanismState state) {
        arm.setGoal(state.armAngle);
        shooter.runVelocity(state.leftSpeed, state.rightSpeed);
        intake.runVolts(state.intakeVolts);
    }
}
```

**Benefits**:
- Loose coupling - subsystems independent
- Single source of truth - superstructure knows state
- Easy to test - can test subsystems in isolation
- Clear responsibility - superstructure orchestrates

---

## Subsystem Design Patterns

### 1. Command Factories

Each subsystem provides factory methods that create commands:

```java
public class IntakeSubsystem extends SubsystemBase {
    // Factory method - returns a Command
    public Command runVoltsCommand(Supplier<Double> volts) {
        return run(() -> runVolts(volts.get()));
    }
}

// Usage in RobotContainer
controller.a().whileTrue(
    intake.runVoltsCommand(() -> 12.0)
);
```

**Why?**
- Encapsulation - command creation logic stays in subsystem
- Reusability - same factory used everywhere
- Type safety - compiler ensures correct parameters

### 2. IO Layer Abstraction

Every subsystem uses the IO pattern:

```
Subsystem (high-level logic)
    ↓
IO Interface (contract)
    ↓
IO Hardware (real motors) or IO Disabled (simulation)
```

See **Hardware-IO Pattern** (coming soon) for complete explanation.

### 3. Periodic Updates

All subsystems run `periodic()` 50 times per second:

```java
@Override
public void periodic() {
    io.updateInputs(inputs);        // Read sensors
    Logger.processInputs("Arm", inputs);  // Log data

    // Control logic here
    if (pid.atGoal()) {
        io.setVoltage(ffModel.calculate(inputs.position));
    }
}
```

**Why 50Hz?**
- Fast enough for responsive control
- Slow enough to not overload CPU
- Standard FRC robot loop rate

---

## Key Takeaways

1. **Each subsystem is independent** - can test/develop separately
2. **Superstructure coordinates** - no subsystem directly controls another
3. **IO pattern enables simulation** - same code works on/off robot
4. **Command factories simplify usage** - clean button binding code
5. **Periodic loop keeps everything updated** - continuous control

---

## Next Steps

Now that you understand individual subsystems, see how they work together:

- **State Machine & Superstructure** (Coming Soon) - How subsystems coordinate
- **The Scoring Mechanism** (Coming Soon) - Following a note from floor to speaker
- **Swerve Drive Deep Dive** (Coming Soon) - Complete drive system explanation

---

:::tip Exploration Exercise
Pick one subsystem (start with intake - it's simplest). Read its code file completely. Can you identify:
1. What hardware it controls?
2. What control strategy it uses (voltage? PID? ProfiledPID?)?
3. How other subsystems use it?
:::
