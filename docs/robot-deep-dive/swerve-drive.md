---
sidebar_position: 3
---

# Swerve Drive Deep Dive

Understanding Bebop's mobility system: how four independent modules enable omnidirectional movement and precision field positioning.

---

## Why This Matters

Swerve drive is the **most advanced drive system in FRC**. Understanding it means understanding:
- Vector mathematics in a real application
- Multi-motor coordination
- The relationship between code and physics
- Why top-tier teams choose this drive system

After reading this section, you'll understand how Bebop can drive forward while shooting sideways, position perfectly for amp scoring, and maneuver with ballet-like precision.

---

## What is Swerve Drive?

### The Problem with Traditional Drive Systems

**Tank Drive** (most common):
- 4-6 wheels, left side and right side move together
- Turn by running one side faster than the other
- **Cannot** move sideways
- **Cannot** drive in one direction while facing another

**Mecanum Drive**:
- Special wheels with rollers at 45° angles
- Can move sideways
- **Loses traction** when moving sideways (rollers slip)
- **Slow** compared to direct drive

### The Swerve Solution

**Swerve Drive**:
- 4 independently controlled modules
- Each module can point in **any direction**
- Each module drives **independently**
- Result: **Holonomic drive** (can move and rotate simultaneously)

**What "Holonomic" Means**:
The robot has as many degrees of freedom as it has dimensions:
- X-axis movement (forward/backward)
- Y-axis movement (left/right)
- Rotation (turning)

All three can happen **at the same time, independently**.

---

## Swerve Drive vs Other Types

| Feature | Tank Drive | Mecanum | Swerve |
|---------|------------|---------|--------|
| Forward/Backward Speed | ⭐⭐⭐ Fast | ⭐⭐ Medium | ⭐⭐⭐ Fast |
| Sideways Movement | ❌ No | ⭐⭐ Yes (slow) | ⭐⭐⭐ Yes (fast) |
| Rotation While Moving | ❌ No | ⭐⭐ Yes | ⭐⭐⭐ Yes |
| Traction | ⭐⭐⭐ Excellent | ⭐ Poor (sideways) | ⭐⭐⭐ Excellent |
| Complexity | ⭐ Simple | ⭐⭐ Medium | ⭐⭐⭐⭐⭐ Complex |
| Cost | ⭐⭐⭐ Low | ⭐⭐ Medium | ⭐ High |
| Precision Positioning | ⭐ Difficult | ⭐⭐ Medium | ⭐⭐⭐ Excellent |

**Why Bebop Uses Swerve**:
- Crescendo requires **precise positioning** for speaker shots
- Amp scoring demands **exact alignment**
- Field navigation benefits from **omnidirectional movement**
- The complexity is worth the performance advantage

---

## Anatomy of a Swerve Module

Each of Bebop's four swerve modules is an independent drive unit.

### Physical Components

**Drive Motor & Gearing**:
- **Motor**: REV Spark Max with NEO brushless motor
- **Purpose**: Spin the wheel (forward/backward)
- **Gearing**: Reduces motor speed, increases torque
- **Final output**: Wheel rotation for propulsion

**Turn Motor & Gearing**:
- **Motor**: REV Spark Max with NEO 550 brushless motor
- **Purpose**: Rotate the entire module (change wheel direction)
- **Gearing**: High reduction for precise angle control
- **Range**: Full 360° continuous rotation

**Absolute Encoder**:
- **Type**: CTRE CANcoder
- **Purpose**: Always knows module angle (even after power loss)
- **Resolution**: 0.088° (4096 counts per revolution)
- **Mounted**: On the module rotation axis

**Wheel**:
- **Diameter**: 4 inches
- **Type**: SDS (Swerve Drive Specialties) billet aluminum
- **Contact**: Direct with carpet for maximum traction

### How One Module Works

```
                   [Absolute Encoder]
                          |
                    [Turn Motor]
                          |
                    [Turn Gearing]
                          |
         ┌────────────────┴────────────────┐
         │         Module Frame            │
         │                                 │
         │   [Drive Motor] → [Gearing]    │
         │                      |          │
         └──────────────────────┼──────────┘
                                |
                             [Wheel]
```

**Operation**:
1. **Turn motor** rotates module to desired angle
2. **Absolute encoder** confirms current angle
3. **Drive motor** spins wheel at desired velocity
4. Module provides **force vector** in the direction it's pointing

**Key Insight**: A swerve module is a **velocity vector** - it has both magnitude (wheel speed) and direction (module angle).

---

## The Four-Module Array

Bebop arranges four modules in a **square configuration**.

### Module Layout

```
        Front of Robot
             ↑

    [FL]           [FR]
     0              1



    [BL]           [BR]
     2              3

Wheelbase: 27.5" × 27.5"
```

**Module Positions** (from robot center):
- **Front Left (0)**: (+13.75", +13.75")
- **Front Right (1)**: (+13.75", -13.75")
- **Back Left (2)**: (-13.75", +13.75")
- **Back Right (3)**: (-13.75", -13.75")

### Why Module Position Matters

When the robot rotates, **each module follows a circular path** around the robot center.

**Example: Rotating Clockwise**
- Front Left module must point **Southeast** and drive forward
- Front Right module must point **Southwest** and drive forward
- Back Left module must point **Northeast** and drive forward
- Back Right module must point **Northwest** and drive forward

The farther a module is from the center, the faster it must drive to maintain the same rotation rate.

**This is why swerve drive requires complex mathematics.**

---

## The Mathematics: SwerveDriveKinematics

`SwerveDriveKinematics` is WPILib's class that solves the swerve drive math problem.

### The Problem

**Input**: Desired chassis motion
- X velocity (forward/backward)
- Y velocity (left/right)
- Omega (rotation speed)

**Output**: Individual module states
- Module 0: angle and speed
- Module 1: angle and speed
- Module 2: angle and speed
- Module 3: angle and speed

### The Solution

**Step 1: Define Module Locations**

```java
// DriveSubsystem.java - Module positions from robot center
private final SwerveDriveKinematics kinematics = new SwerveDriveKinematics(
    new Translation2d(wheelbaseMeters / 2, wheelbaseMeters / 2),   // FL
    new Translation2d(wheelbaseMeters / 2, -wheelbaseMeters / 2),  // FR
    new Translation2d(-wheelbaseMeters / 2, wheelbaseMeters / 2),  // BL
    new Translation2d(-wheelbaseMeters / 2, -wheelbaseMeters / 2)  // BR
);
```

**Step 2: Request Chassis Speeds**

```java
// Example: Drive forward at 1 m/s, strafe right at 0.5 m/s, no rotation
ChassisSpeeds speeds = new ChassisSpeeds(
    1.0,    // vx (forward)
    0.5,    // vy (right)
    0.0     // omega (no rotation)
);
```

**Step 3: Calculate Module States**

```java
// Kinematics calculates what each module must do
SwerveModuleState[] moduleStates = kinematics.toSwerveModuleStates(speeds);

// Result (example values):
// Module 0 (FL): angle = 26.57°, speed = 1.118 m/s
// Module 1 (FR): angle = 26.57°, speed = 1.118 m/s
// Module 2 (BL): angle = 26.57°, speed = 1.118 m/s
// Module 3 (BR): angle = 26.57°, speed = 1.118 m/s
```

**Why all modules have the same angle?**
Because we're moving in a straight line (diagonal: forward + right). Pure translation requires all modules to point the same direction.

**Step 4: With Rotation**

```java
// Drive forward at 1 m/s while rotating at 1 rad/s
ChassisSpeeds speeds = new ChassisSpeeds(1.0, 0.0, 1.0);

SwerveModuleState[] moduleStates = kinematics.toSwerveModuleStates(speeds);

// Now each module has DIFFERENT angle and speed
// Front modules: point slightly outward, drive faster
// Back modules: point slightly inward, drive slower
```

### The Math Behind It

For each module, kinematics calculates:

```
Module velocity = Translation velocity + Rotation velocity

Where:
- Translation velocity = chassis velocity vector (same for all modules)
- Rotation velocity = omega × distance from center (different for each module)

Module angle = arctan2(velocity_y, velocity_x)
Module speed = sqrt(velocity_x² + velocity_y²)
```

**You don't need to implement this** - WPILib does it for you. But understanding it helps debug issues.

---

## Field-Oriented vs Chassis-Oriented Control

Swerve drive enables two control modes.

### Chassis-Oriented (Robot-Centric)

**Joystick Forward** → Robot drives forward (relative to robot front)

```
Robot facing North, joystick pushed forward:
→ Robot drives North ✓

Robot rotated 180° (facing South), joystick pushed forward:
→ Robot drives South ✗ (driver wanted North!)
```

**Problem**: Driver must constantly adjust for robot rotation. Difficult during matches.

### Field-Oriented (Field-Centric)

**Joystick Forward** → Robot drives North (relative to field, always)

```
Robot facing North, joystick pushed forward:
→ Robot drives North ✓

Robot rotated 180° (facing South), joystick pushed forward:
→ Robot still drives North ✓
```

**How it works**:

```java
// Field-oriented drive command
public Command driveFO(
    DoubleSupplier xSupplier,
    DoubleSupplier ySupplier,
    DoubleSupplier omegaSupplier
) {
    return run(() -> {
        // Get joystick inputs
        double xInput = xSupplier.getAsDouble();
        double yInput = ySupplier.getAsDouble();
        double omegaInput = omegaSupplier.getAsDouble();

        // Convert joystick to field-oriented speeds
        // The key: use gyro angle to rotate the translation vector
        ChassisSpeeds speeds = ChassisSpeeds.fromFieldRelativeSpeeds(
            xInput * maxLinearSpeed,
            yInput * maxLinearSpeed,
            omegaInput * maxAngularSpeed,
            getRotation()  // Current gyro heading
        );

        // Run the swerve modules
        runVelocity(speeds);
    });
}
```

**The Magic Line**:
```java
ChassisSpeeds.fromFieldRelativeSpeeds(..., getRotation())
```

This method **rotates the joystick input** by the robot's current heading, so "forward" always means "field forward" regardless of robot orientation.

### Game Strategy Connection

**Why field-oriented matters for Crescendo**:

**Scenario**: Robot approaching Speaker from the side
- Robot is facing 90° (perpendicular to target)
- Driver wants to strafe right to line up shot
- **With field-oriented**: Push joystick right → robot strafes right ✓
- **Without field-oriented**: Must push joystick forward → confusing under pressure ✗

**Field-oriented drive makes the robot drive like a video game character** - intuitive controls even when the robot rotates.

---

## Odometry: Tracking Position

Swerve drive enables **precise odometry** - knowing exactly where the robot is on the field.

### How Odometry Works

**Inputs**:
1. **Gyro angle** - Which direction robot is facing
2. **Module angles** - Which direction each wheel is pointing
3. **Module velocities** - How fast each wheel is moving

**Output**:
- **Pose2d** - Robot position (x, y) and rotation on field

### The Process

```java
// Every 20ms (robot periodic):
public void periodic() {
    // 1. Read current module states
    SwerveModulePosition[] modulePositions = new SwerveModulePosition[] {
        modules[0].getPosition(),  // FL: angle + distance traveled
        modules[1].getPosition(),  // FR: angle + distance traveled
        modules[2].getPosition(),  // BL: angle + distance traveled
        modules[3].getPosition()   // BR: angle + distance traveled
    };

    // 2. Read gyro rotation
    Rotation2d gyroAngle = gyroInputs.yaw;

    // 3. Update odometry
    poseEstimator.update(gyroAngle, modulePositions);

    // 4. Now we know: "Robot is at (x=5.2m, y=3.1m), facing 45°"
}
```

### Why Four Modules Improve Accuracy

Tank drive odometry uses two encoders (left, right).
Swerve odometry uses **eight encoders** (4 modules × 2 encoders each):
- 4 drive encoders (distance traveled)
- 4 turn encoders (direction of travel)

**More data = more accurate position estimation**

### Odometry in Action

**Auto Period**:
```java
// Path planning: Drive from starting position to speaker
PathPlannerPath path = PathPlanner.loadPath("AutoPath1");

// Follow path uses odometry to know:
// - Where robot currently is
// - Where robot should be
// - Correction needed
```

**Teleoperated Period**:
```java
// Driver assistance: "Am I in range of speaker?"
Pose2d robotPose = getPose();
double distanceToSpeaker = robotPose.getTranslation()
    .getDistance(speakerPosition);

if (distanceToSpeaker < 3.0) {
    led.setGreen();  // In range!
}
```

---

## Code Walkthrough: DriveSubsystem

Let's trace through the actual code that makes swerve drive work.

### Class Structure

[**DriveSubsystem.java**](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120)

```java
public class DriveSubsystem extends SubsystemBase {
    // Four module objects
    private final Module[] modules = new Module[4];

    // Gyro for rotation
    private final GyroIO gyroIO;
    private final GyroIOInputsAutoLogged gyroInputs = new GyroIOInputsAutoLogged();

    // Kinematics for math
    private final SwerveDriveKinematics kinematics;

    // Odometry for position
    private final SwerveDrivePoseEstimator poseEstimator;
```

**Key Components**:
- **Module array**: Encapsulates each swerve module
- **GyroIO**: Interface to gyroscope hardware
- **Kinematics**: Converts chassis speeds to module states
- **PoseEstimator**: Tracks robot position

### Constructor: Setup

```java
public DriveSubsystem(
    GyroIO gyroIO,
    ModuleIO flModuleIO,
    ModuleIO frModuleIO,
    ModuleIO blModuleIO,
    ModuleIO brModuleIO
) {
    this.gyroIO = gyroIO;

    // Create four modules with their IO interfaces
    modules[0] = new Module(flModuleIO, 0);
    modules[1] = new Module(frModuleIO, 1);
    modules[2] = new Module(blModuleIO, 2);
    modules[3] = new Module(brModuleIO, 3);

    // Define module positions for kinematics
    kinematics = new SwerveDriveKinematics(getModuleTranslations());

    // Create pose estimator
    poseEstimator = new SwerveDrivePoseEstimator(
        kinematics,
        getRotation(),
        getModulePositions(),
        new Pose2d()  // Start at origin
    );
}
```

**What's happening**:
1. Each module gets its own IO interface (hardware abstraction)
2. Kinematics configured with module positions
3. Pose estimator initialized at field origin

### Periodic: Update Odometry

```java
@Override
public void periodic() {
    // Update gyro readings
    gyroIO.updateInputs(gyroInputs);
    Logger.processInputs("Drive/Gyro", gyroInputs);

    // Update each module
    for (var module : modules) {
        module.periodic();
    }

    // Update odometry
    poseEstimator.update(getRotation(), getModulePositions());

    // Log current pose
    Logger.recordOutput("Drive/Pose", getPose());
}
```

**Called every 20ms** - This keeps odometry accurate by constantly updating position.

### Core Method: runVelocity

```java
public void runVelocity(ChassisSpeeds speeds) {
    // Discretize speeds (accounts for loop time)
    speeds = ChassisSpeeds.discretize(speeds, 0.02);

    // Convert to module states
    SwerveModuleState[] setpointStates = kinematics.toSwerveModuleStates(speeds);

    // Ensure no wheel exceeds max speed
    SwerveDriveKinematics.desaturateWheelSpeeds(setpointStates, maxLinearSpeed);

    // Command each module
    for (int i = 0; i < 4; i++) {
        modules[i].runSetpoint(setpointStates[i]);
    }
}
```

**The Heart of Swerve Drive**:
1. **Discretize**: Accounts for delay between calculation and execution
2. **toSwerveModuleStates**: Kinematics calculates module angles/speeds
3. **desaturateWheelSpeeds**: Scales down if any wheel would exceed max speed
4. **runSetpoint**: Each module executes its target state

### Command Factories

```java
// Field-oriented drive
public Command driveFO(
    DoubleSupplier xSupplier,
    DoubleSupplier ySupplier,
    DoubleSupplier omegaSupplier
) {
    return run(() -> {
        // Convert field-relative to chassis-relative
        ChassisSpeeds speeds = ChassisSpeeds.fromFieldRelativeSpeeds(
            xSupplier.getAsDouble() * maxLinearSpeed,
            ySupplier.getAsDouble() * maxLinearSpeed,
            omegaSupplier.getAsDouble() * maxAngularSpeed,
            getRotation()  // Use gyro for field-oriented
        );

        runVelocity(speeds);
    });
}

// Chassis-oriented drive
public Command driveCO(
    DoubleSupplier xSupplier,
    DoubleSupplier ySupplier,
    DoubleSupplier omegaSupplier
) {
    return run(() -> {
        // Direct chassis speeds (no rotation by gyro)
        ChassisSpeeds speeds = new ChassisSpeeds(
            xSupplier.getAsDouble() * maxLinearSpeed,
            ySupplier.getAsDouble() * maxLinearSpeed,
            omegaSupplier.getAsDouble() * maxAngularSpeed
        );

        runVelocity(speeds);
    });
}
```

**Difference**: Field-oriented uses `fromFieldRelativeSpeeds()` with gyro angle.

---

## Code Walkthrough: Module Control

Each module is a mini subsystem that controls two motors.

### Module Inner Class

[**Module.java** (inner class of DriveSubsystem)](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java)

```java
public static class Module {
    private final ModuleIO io;
    private final int index;
    private final ModuleIOInputsAutoLogged inputs = new ModuleIOInputsAutoLogged();

    // PID controllers
    private final PIDController driveFeedback;
    private final PIDController turnFeedback;

    // Feedforward models
    private final SimpleMotorFeedforward driveFeedforward;
```

**Components**:
- **ModuleIO**: Hardware interface (motors, encoders)
- **Drive PID**: Controls wheel speed
- **Turn PID**: Controls module angle
- **Feedforward**: Predicts voltage needed for target

### runSetpoint: Commanding a Module

```java
public void runSetpoint(SwerveModuleState state) {
    // Optimize: Don't rotate more than 90°
    state = SwerveModuleState.optimize(state, getAngle());

    // Set turn angle setpoint
    turnFeedback.setSetpoint(state.angle.getRadians());

    // Calculate voltages
    double driveVoltage =
        driveFeedforward.calculate(state.speedMetersPerSecond) +
        driveFeedback.calculate(inputs.driveVelocityMetersPerSec,
                                state.speedMetersPerSecond);

    double turnVoltage = turnFeedback.calculate(inputs.turnPosition.getRadians());

    // Send to hardware
    io.setDriveVoltage(driveVoltage);
    io.setTurnVoltage(turnVoltage);
}
```

**The Process**:
1. **Optimize**: If target is 270°, rotate to 90° and reverse drive (shorter rotation)
2. **Calculate drive voltage**: Feedforward (predicts) + PID (corrects error)
3. **Calculate turn voltage**: PID to reach target angle
4. **Command hardware**: Send voltages to motors

### The Optimization Trick

```java
// Without optimization:
// Current angle: 10°
// Target angle: 190°
// Rotation needed: 180° clockwise

// With optimization:
// Current angle: 10°
// Target angle: 190° → optimized to 10° (drive backward)
// Rotation needed: 0° (just reverse drive direction)
```

**Why it matters**: Faster response, less module wear, smoother driving.

---

## Code Walkthrough: ModuleIOHardware

The hardware layer that actually controls motors.

[**ModuleIOHardware.java**](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/ModuleIOHardware.java#L41-L120)

```java
public class ModuleIOHardware implements ModuleIO {
    // Hardware objects
    private final CANSparkMax driveMotor;
    private final CANSparkMax turnMotor;
    private final CANcoder cancoder;

    // Encoders
    private final RelativeEncoder driveEncoder;
    private final RelativeEncoder turnRelativeEncoder;

    public ModuleIOHardware(int index) {
        // Create motor controllers
        driveMotor = new CANSparkMax(DRIVE_MOTOR_IDS[index], MotorType.kBrushless);
        turnMotor = new CANSparkMax(TURN_MOTOR_IDS[index], MotorType.kBrushless);

        // Create absolute encoder
        cancoder = new CANcoder(CANCODER_IDS[index]);

        // Configure motors
        driveMotor.setInverted(false);
        turnMotor.setInverted(true);

        driveMotor.setSmartCurrentLimit(40);
        turnMotor.setSmartCurrentLimit(30);

        driveMotor.enableVoltageCompensation(12.0);
        turnMotor.enableVoltageCompensation(12.0);

        // Get built-in encoders
        driveEncoder = driveMotor.getEncoder();
        turnRelativeEncoder = turnMotor.getEncoder();

        // Configure encoder conversions
        driveEncoder.setPositionConversionFactor(WHEEL_CIRCUMFERENCE / DRIVE_GEAR_RATIO);
        driveEncoder.setVelocityConversionFactor(WHEEL_CIRCUMFERENCE / DRIVE_GEAR_RATIO / 60.0);
    }
}
```

**Hardware Setup**:
- Drive motor: NEO (CAN ID from array)
- Turn motor: NEO 550 (CAN ID from array)
- Absolute encoder: CANcoder (CAN ID from array)
- Current limits: Prevent motor burnout
- Voltage compensation: Consistent behavior as battery drains
- Encoder conversions: Convert rotations to meters

### updateInputs: Reading Sensors

```java
@Override
public void updateInputs(ModuleIOInputs inputs) {
    // Drive motor data
    inputs.drivePositionMeters = driveEncoder.getPosition();
    inputs.driveVelocityMetersPerSec = driveEncoder.getVelocity();
    inputs.driveAppliedVolts = driveMotor.getAppliedOutput() * driveMotor.getBusVoltage();
    inputs.driveCurrentAmps = driveMotor.getOutputCurrent();

    // Turn motor data
    inputs.turnPosition = Rotation2d.fromRotations(
        cancoder.getAbsolutePosition().getValue()
    );
    inputs.turnVelocityRadPerSec =
        Units.rotationsToRadians(turnRelativeEncoder.getVelocity()) / 60.0;
    inputs.turnAppliedVolts = turnMotor.getAppliedOutput() * turnMotor.getBusVoltage();
    inputs.turnCurrentAmps = turnMotor.getOutputCurrent();
}
```

**Called every loop** - Populates input struct with all sensor data for logging and control.

### setDriveVoltage / setTurnVoltage

```java
@Override
public void setDriveVoltage(double volts) {
    driveMotor.setVoltage(volts);
}

@Override
public void setTurnVoltage(double volts) {
    turnMotor.setVoltage(volts);
}
```

**Simple but critical** - These methods actually command the hardware.

---

## Code Walkthrough: GyroIOPigeon

The gyroscope provides robot orientation for field-oriented drive.

[**GyroIOPigeon.java**](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80)

```java
public class GyroIOPigeon implements GyroIO {
    private final Pigeon2 pigeon;
    private final StatusSignal<Double> yaw;
    private final StatusSignal<Double> yawVelocity;

    public GyroIOPigeon(int canID) {
        pigeon = new Pigeon2(canID);

        // Configure update frequency
        yaw = pigeon.getYaw();
        yawVelocity = pigeon.getAngularVelocityZWorld();

        yaw.setUpdateFrequency(100.0);  // 100 Hz
        yawVelocity.setUpdateFrequency(100.0);
    }

    @Override
    public void updateInputs(GyroIOInputs inputs) {
        // Refresh values from hardware
        yaw.refresh();
        yawVelocity.refresh();

        // Populate inputs
        inputs.connected = BaseStatusSignal.isAllGood(yaw, yawVelocity);
        inputs.yaw = Rotation2d.fromDegrees(yaw.getValue());
        inputs.yawVelocityRadPerSec = Units.degreesToRadians(yawVelocity.getValue());
    }
}
```

**Key Points**:
- **Pigeon2**: CTRE's gyroscope/IMU
- **StatusSignals**: CTRE Phoenix 6 API for efficient CAN bus usage
- **100 Hz update**: Fast enough for accurate field-oriented control
- **Connection check**: Ensures gyro is working (critical for field-oriented)

**What if gyro fails?**
- Field-oriented drive becomes chassis-oriented (still driveable)
- Odometry accuracy decreases (but wheel odometry still works)
- Driver gets warning on dashboard

---

## Swerve Drive and Game Strategy

How swerve drive enables Bebop's Crescendo strategy.

### Precise Speaker Alignment

**The Challenge**:
- Speaker is 6.5-6.9 feet high
- Notes must enter at correct angle
- Robot must position precisely for different shooting distances

**Swerve Solution**:
```java
// While driving to position, rotate to face speaker
drive.driveFO(
    () -> xSpeed,
    () -> ySpeed,
    () -> calculateRotationToSpeaker()  // Auto-aim while moving
);
```

**Result**: Robot approaches from any angle while simultaneously rotating to face target. Tank drive would have to: drive to position → stop → rotate → shoot (slow).

### Amp Scoring Precision

**The Challenge**:
- Amp requires robot to be within inches of correct position
- Must approach from specific angle
- Limited space for maneuvering

**Swerve Solution**:
```java
// Strafe sideways to fine-tune position
drive.driveFO(
    () -> 0,        // No forward/back
    () -> strafeSpeed,  // Sideways only
    () -> 0         // No rotation
);
```

**Result**: Final positioning adjustments without rotating or backing up.

### Note Collection While Moving

**The Challenge**:
- Notes scattered across field floor
- Must collect quickly (match is 2:30)
- Can't waste time stopping for each note

**Swerve Solution**:
```java
// Drive toward note while maintaining shooter angle toward speaker
drive.driveFO(
    () -> driveTowardNote(),
    () -> strafeForIntake(),
    () -> maintainSpeakerFacing()
);
```

**Result**: Collect notes while staying oriented toward scoring position. Ready to shoot immediately after intake.

### Defense and Evasion

**The Challenge**:
- Opponent robots try to block or push
- Must evade while maintaining control

**Swerve Solution**:
- Strafe away from defender
- Rotate to keep shooter pointed at goal
- Accelerate in any direction instantly

Tank drive gets pinned against walls. Swerve escapes.

---

## Common Swerve Drive Patterns

Patterns you'll see in robot code.

### Pattern 1: Default Command (Driver Control)

```java
// RobotContainer.java
drive.setDefaultCommand(
    drive.driveFO(
        () -> -controller.getLeftY(),   // Forward/back (inverted)
        () -> -controller.getLeftX(),   // Left/right (inverted)
        () -> -controller.getRightX()   // Rotation
    )
);
```

**When it runs**: Always (unless another command takes over)
**What it does**: Lets driver control robot with joysticks

### Pattern 2: Auto Path Following

```java
// Auto command
public Command followPath(PathPlannerPath path) {
    return AutoBuilder.followPath(path);
}

// Uses:
// - Odometry to know current position
// - Path planner to calculate trajectory
// - Swerve kinematics to execute motion
```

**When it runs**: Autonomous period
**What it does**: Robot drives pre-programmed paths

### Pattern 3: Pose-Relative Motion

```java
// Drive to specific field position
public Command driveToPose(Pose2d targetPose) {
    return run(() -> {
        Pose2d currentPose = getPose();

        // Calculate error
        Transform2d error = targetPose.minus(currentPose);

        // PID to target
        double xSpeed = xController.calculate(error.getX(), 0);
        double ySpeed = yController.calculate(error.getY(), 0);
        double rotSpeed = rotController.calculate(
            currentPose.getRotation().getRadians(),
            targetPose.getRotation().getRadians()
        );

        runVelocity(new ChassisSpeeds(xSpeed, ySpeed, rotSpeed));
    }).until(() -> atPose(targetPose));
}
```

**When it runs**: Automated positioning (e.g., "go to amp")
**What it does**: Uses odometry + PID to reach exact field position

### Pattern 4: Speed Limiting

```java
// Slow mode for precise positioning
public Command slowMode() {
    return run(() -> {
        double slowFactor = 0.3;  // 30% speed

        ChassisSpeeds speeds = new ChassisSpeeds(
            controller.getLeftY() * maxSpeed * slowFactor,
            controller.getLeftX() * maxSpeed * slowFactor,
            controller.getRightX() * maxRotation * slowFactor
        );

        runVelocity(speeds);
    });
}
```

**When it runs**: Driver holds "slow mode" button
**What it does**: Reduces max speed for fine control (amp scoring, climbing alignment)

---

## Debugging Swerve Drive

Common issues and how to diagnose them.

### Issue: Modules point wrong directions

**Symptoms**:
- Robot drives sideways when commanded forward
- Rotation goes wrong direction
- Modules fight each other

**Diagnosis**:
```java
// Log module states
Logger.recordOutput("Drive/ModuleStates", getModuleStates());
Logger.recordOutput("Drive/ModuleSetpoints", setpointStates);
```

**Common causes**:
- Module indices swapped in constructor
- CANcoder offset incorrect
- Turn motor inverted wrong

### Issue: Odometry drifts

**Symptoms**:
- Robot pose on dashboard doesn't match reality
- Auto paths miss targets over time

**Diagnosis**:
```java
// Check gyro connection
Logger.recordOutput("Drive/GyroConnected", gyroInputs.connected);

// Check module positions
for (int i = 0; i < 4; i++) {
    Logger.recordOutput("Drive/Module" + i + "/Position",
                        modules[i].getPosition());
}
```

**Common causes**:
- Gyro not connected or configured wrong
- Wheel slippage (driving too aggressively)
- Encoder conversion factors incorrect

### Issue: Robot sluggish or unresponsive

**Symptoms**:
- Slow to respond to joystick
- Doesn't reach commanded speed
- Jerky motion

**Diagnosis**:
```java
// Check module PID performance
for (int i = 0; i < 4; i++) {
    Logger.recordOutput("Drive/Module" + i + "/DriveSetpoint",
                        setpoints[i].speedMetersPerSecond);
    Logger.recordOutput("Drive/Module" + i + "/DriveActual",
                        modules[i].getVelocity());
}
```

**Common causes**:
- PID gains too low
- Voltage compensation disabled (battery droop)
- Current limits too restrictive
- Mechanical binding (gearbox issue)

### Issue: Module oscillates at target angle

**Symptoms**:
- Module shakes back and forth
- High-pitched whining noise
- Turn motor overheating

**Diagnosis**:
```java
// Log turn PID performance
Logger.recordOutput("Drive/Module" + i + "/TurnSetpoint",
                    setpoint.angle.getRadians());
Logger.recordOutput("Drive/Module" + i + "/TurnActual",
                    getAngle().getRadians());
```

**Common causes**:
- Turn PID P gain too high
- Turn PID D gain too low
- Mechanical slop in turn gearbox

---

## Advanced Swerve Concepts

Topics for further exploration.

### Second-Order Kinematics

Basic kinematics assumes **instantaneous** module state changes. Reality: modules take time to rotate.

**Second-order kinematics** accounts for:
- Module angular velocity limits
- Acceleration limits
- Optimization across multiple timesteps

**When it matters**: High-speed driving, aggressive maneuvers

**Implementation**: Use trajectory following with SwerveControllerCommand

### Wheel Slip Detection

During aggressive driving, wheels can slip (lose traction).

**Detection**:
- Compare expected vs actual acceleration
- Monitor motor current spikes
- Check module agreement (if one module reports very different velocity)

**Response**:
- Reduce commanded acceleration
- Adjust path trajectory
- Warn driver

### Swerve with Vision

Combine swerve odometry with vision pose estimates.

```java
// Update pose estimator with vision data
public void addVisionMeasurement(Pose2d visionPose, double timestamp) {
    poseEstimator.addVisionMeasurement(visionPose, timestamp);
}
```

**Benefits**:
- Corrects odometry drift
- Absolute position reference
- Enables accurate long-distance auto shots

---

## Key Takeaways

### Why Swerve Drive is Worth the Complexity

1. **Omnidirectional Movement**
   - Drive any direction without rotating
   - Strafe for fine positioning
   - Rotate while translating

2. **Field-Oriented Control**
   - Intuitive driving (joystick north = robot north)
   - Critical for high-pressure matches
   - Reduces driver cognitive load

3. **Precise Odometry**
   - 8 encoders (4 modules × 2 each)
   - Accurate position tracking
   - Enables complex auto paths

4. **Game Strategy Advantages**
   - Approach targets from any angle
   - Quick collection of scattered game pieces
   - Superior defense avoidance

### The Swerve Drive Stack

```
┌─────────────────────────────────────┐
│         Driver Input                │
│      (Joystick commands)            │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Field-Oriented Transform       │
│  (Rotate by gyro for field-relative)│
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│     SwerveDriveKinematics           │
│  (Convert chassis to module states) │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Module Controllers (×4)        │
│     (PID + Feedforward control)     │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Hardware (Motors, Encoders)    │
│    (Physical swerve modules)        │
└─────────────────────────────────────┘
```

### Design Patterns Demonstrated

1. **Array of Objects**: Four modules in array for uniform control
2. **IO Abstraction**: ModuleIO interface enables testing/simulation
3. **Kinematics Library**: Leverage WPILib math instead of reimplementing
4. **Feedforward + Feedback**: Combine model-based and error-based control
5. **Odometry Integration**: Fuse multiple sensors for position estimate

---

## What's Next?

You now understand Bebop's most complex subsystem. You've seen:
- ✅ Why swerve drive is chosen for competitive robots
- ✅ How four modules create omnidirectional motion
- ✅ The mathematics behind SwerveDriveKinematics
- ✅ Field-oriented vs chassis-oriented control
- ✅ How odometry tracks robot position
- ✅ The code architecture from DriveSubsystem to hardware

**Continue to**:
- **[The Scoring Mechanism](./scoring-mechanism.md)** - See how all subsystems coordinate to score a note
- **[Hardware-IO Pattern](./hardware-io-pattern.md)** - Deep dive into the abstraction pattern used across all subsystems

**Or explore**:
- [**State Machine & Superstructure**](./state-machine.md) - How subsystems coordinate through states
- [**Subsystems in Detail**](./subsystems.md) - Review the six subsystem architectures

---

:::tip Practice Exercise
Try to answer:
1. If the robot is facing 90° (pointing right) and the driver pushes the joystick forward in field-oriented mode, which direction does the robot move?
2. Why does each swerve module need TWO motors?
3. What would happen if all four modules pointed in different directions and drove at max speed?
:::

<details>
<summary>Answers</summary>

1. **The robot moves forward (north on the field)**, not right. Field-oriented uses the gyro angle to transform joystick input so "forward" always means "field forward."

2. **One motor drives the wheel (propulsion), the other rotates the module (steering)**. This is what makes swerve "swerve" - independent drive and steering per wheel.

3. **The robot would move in the vector sum of all four module forces**. If modules point in opposing directions, they fight each other and the robot barely moves (wasted energy, motor strain). Kinematics prevents this by calculating compatible module states.
</details>
