---
sidebar_position: 5
---

# 4. Methods & Constructors

Classes store data (instance variables), but they also *do things*. **Methods** are the actions that classes can perform. Let's see how they work in robot code!

## What Are Methods?

A **method** is a block of code that performs a specific task. Think of it like a function or a recipe - you give it some ingredients (parameters), it does something, and optionally gives you back a result (return value).

Here's a simple method from the robot code:

```java title="BeamBreak.java (line 13-15)" showLineNumbers {13}
public BooleanSupplier getSupplier() {
    return () -> !sensor.get();
}
```

(Don't worry about the `() ->` part yet - that's a lambda expression we'll learn later!)

## Method Syntax

Let's break down the parts of a method:

```java
public double calculateSpeed(double distance, double time) {
    double speed = distance / time;
    return speed;
}
```

### Parts of a Method Declaration

```
┌─ Access modifier (who can call this)
│     ┌─ Return type (what it gives back)
│     │      ┌─ Method name
│     │      │            ┌─ Parameters (inputs)
│     │      │            │
public double calculateSpeed(double distance, double time) {
    // Method body (code that runs)
    return speed;  // ← Return statement (give back the result)
}
```

### Return Types

The **return type** tells you what kind of data the method gives back:

```java
// Returns nothing (void)
public void printMessage() {
    System.out.println("Hello!");
    // No return statement needed
}

// Returns a number (double)
public double getVelocity() {
    return 100.5;
}

// Returns true/false (boolean)
public boolean isReady() {
    return true;
}

// Returns an object (BooleanSupplier)
public BooleanSupplier getSupplier() {
    return () -> !sensor.get();
}
```

:::tip void = Nothing
When a method's return type is `void`, it means the method doesn't return anything. It just performs an action (like printing or updating a variable).
:::

### Parameters

**Parameters** are inputs that you pass to a method:

```java
//                    ┌─ Parameter 1    ┌─ Parameter 2
//                    │                 │
public void setSpeed(double leftSpeed, double rightSpeed) {
    // Use leftSpeed and rightSpeed inside the method
}
```

Methods can have:
- No parameters: `public void reset() { ... }`
- One parameter: `public void setPosition(double position) { ... }`
- Multiple parameters: `public void move(double x, double y) { ... }`

## Calling Methods

To **call** (use) a method, you use dot notation:

```java
// Create an object
BeamBreak sensor = new BeamBreak(5);

// Call a method on that object
BooleanSupplier supplier = sensor.getSupplier();
//                         ─────┬──────────────
//                              └─ Calling the method
```

### Real Robot Example

```java title="Example from robot code"
// Create a subsystem
IndexSubsystem index = new IndexSubsystem();

// Call methods on it
index.runVolts(12.0);  // Pass 12.0 as a parameter
index.stop();          // No parameters needed
```

## Constructors: Special Methods

A **constructor** is a special method that initializes (sets up) a new object. It's called automatically when you use `new`.

### Constructor Syntax

```java title="BeamBreak.java (line 9-11)" showLineNumbers {9}
public BeamBreak(int channel) {
    sensor = new DigitalInput(channel);
}
```

Constructors are special because:
- **No return type** (not even `void`)
- **Same name as the class** (`BeamBreak`)
- **Called automatically** when you use `new`

### How Constructors Work

```java
// When you write this:
BeamBreak intakeSensor = new BeamBreak(5);

// Java does this:
// 1. Create a new BeamBreak object
// 2. Call the BeamBreak constructor with channel = 5
// 3. Inside the constructor, create a DigitalInput on channel 5
// 4. Store the new object in the intakeSensor variable
```

### Real Robot Example

```java title="IndexSubsystem.java (simplified)" showLineNumbers
public class IndexSubsystem extends SubsystemBase {
    private final IndexIO io;

    // Constructor
    public IndexSubsystem(IndexIO io) {
        this.io = io;  // Store the io parameter in the instance variable
    }

    // Regular method
    public Command runVolts(double volts) {
        return this.run(() -> io.setVoltage(volts));
    }
}
```

Breaking this down:
- **Line 5**: Constructor with one parameter (`io`)
- **Line 6**: Store the parameter in the instance variable using `this.io`
- **Line 10**: Regular method that uses the stored `io` variable

## Static vs Instance Methods

There are two types of methods in Java:

### Instance Methods

**Instance methods** belong to an object. You need to create an object to call them.

```java title="BeamBreak.java"
public class BeamBreak {
    // Instance method - needs a BeamBreak object to call
    public BooleanSupplier getSupplier() {
        return () -> !sensor.get();
    }
}

// Must create an object first
BeamBreak sensor = new BeamBreak(5);
sensor.getSupplier();  // Call on the object
```

### Static Methods

**Static methods** belong to the class itself. You don't need an object - you call them using the class name.

```java title="MathHelpers.java (simplified)" showLineNumbers
public class MathHelpers {
    // Static method - call using MathHelpers.clamp()
    public static double clamp(double value, double min, double max) {
        if (value < min) return min;
        if (value > max) return max;
        return value;
    }
}

// Call using the class name (no object needed!)
double result = MathHelpers.clamp(150, 0, 100);  // Returns 100
```

Notice the `static` keyword on line 3!

### When to Use Each

| Instance Methods | Static Methods |
|------------------|----------------|
| Work with object's data | Don't need object's data |
| Called on objects | Called on class name |
| Example: `sensor.get()` | Example: `Math.abs(-5)` |
| Used for: Object behavior | Used for: Utility functions |

:::tip Common Static Methods
You'll often see static methods for utilities:
- `Math.abs(-5)` - Absolute value
- `Math.max(10, 20)` - Maximum of two numbers
- `MathHelpers.clamp(value, min, max)` - Constrain a value
:::

## Method Chaining

Sometimes you'll see multiple methods called in a row:

```java title="Method chaining example"
robot.getIntake()      // Returns an IntakeSubsystem
     .runVolts(12.0)   // Returns a Command
     .withTimeout(2.0) // Returns a Command with timeout
     .schedule();      // Schedules the command
```

This works because each method returns an object, and you immediately call another method on that returned object!

## Real Examples from Robot Code

Let's look at complete examples:

### Example 1: Simple Methods

```java title="ArmIODisabled.java" showLineNumbers
public class ArmIODisabled implements ArmIO {
    double setpoint = 0;

    @Override
    public void setPosition(double position) {
        setpoint = position;  // Update instance variable
    }
}
```

- **Line 5**: Method named `setPosition`
- **Return type**: `void` (doesn't return anything)
- **Parameter**: `double position`
- **What it does**: Updates the `setpoint` variable

### Example 2: Static Utility Method

```java title="MathHelpers.java" showLineNumbers
public static double clamp(double value, double min, double max) {
    if (value < min) {
        return min;
    } else if (value > max) {
        return max;
    }
    return value;
}
```

- **Line 1**: Static method (belongs to the class, not an object)
- **Return type**: `double`
- **Parameters**: Three double values
- **What it does**: Constrains a value between min and max

Usage:
```java
double speed = 150.0;
double limitedSpeed = MathHelpers.clamp(speed, 0, 100);  // Returns 100
```

### Example 3: Constructor in Action

```java title="Creating subsystems"
// When the robot starts up:
public class RobotContainer {
    // Constructors are called here
    private final ArmSubsystem arm = new ArmSubsystem(new ArmIOHardware());
    //                                    ────────┬───────────────────────
    //                                            └─ Calls ArmSubsystem constructor
    //                                               which receives an ArmIOHardware object

    private final IndexSubsystem index = new IndexSubsystem(new IndexIOHardware());
    //                                        ────────┬────────────────────────────
    //                                                └─ Calls IndexSubsystem constructor
}
```

## Practice: Reading Real Code

Open [MathHelpers.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/utils/MathHelpers.java) in VS Code.

Try to answer:

1. How many methods does the class have?
2. Are they static or instance methods?
3. What does the `clamp` method return?
4. How many parameters does `clamp` take?

<details>
<summary>Answers</summary>

1. Two methods: `clamp` and `ensureRange`
2. All static methods (they have the `static` keyword)
3. A `double` value
4. Three parameters: `value`, `min`, and `max`

</details>

## Key Takeaways

You now understand how Java classes perform actions:

- ✅ **Methods** are blocks of code that perform tasks
- ✅ Methods have a **return type**, **name**, and **parameters**
- ✅ **Constructors** initialize new objects (same name as class, no return type)
- ✅ **Instance methods** need an object, **static methods** use the class name
- ✅ Call methods with **dot notation**: `object.method()`
- ✅ Robot code is full of method calls controlling hardware!

:::tip You're Reading Method Calls!
Every time you see something like `io.setVoltage(12.0)` or `sensor.get()`, that's a method call! You now understand what's happening.
:::

## What's Next?

You understand classes, objects, and methods. Now let's learn about **[Inheritance & Interfaces](./inheritance-and-interfaces.md)** - powerful tools that make robot code flexible and reusable!
