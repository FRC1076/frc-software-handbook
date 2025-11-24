---
sidebar_position: 1
---

# Tour 1: BeamBreak Sensor

A line-by-line walkthrough of [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) - a simple sensor wrapper class.

## Overview

**Complexity**: ⭐ Beginner

**File**: [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30)

**What you'll learn**:
- How to read a complete class
- Constructor with parameters
- Private fields
- Lambda expressions (simple preview)
- Return types and interfaces

**Time**: 10 minutes

**Prerequisites**: Quick Start modules 1-3

---

## Before We Start

:::tip Open the File
Open [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30) in another tab so you can see the full code while reading this tour.
:::

**What is a beam break sensor?**
A beam break sensor detects when an object breaks an infrared beam. In robot code, it's used to detect if a game piece (ball, cube, etc.) is present.

---

## The Complete File

Here's the entire file we'll walk through:

```java
package lib.hardware;

import java.util.function.BooleanSupplier;
import edu.wpi.first.wpilibj.DigitalInput;

/**
 * Wrapper class for a beam break sensor
 */
public class BeamBreak {
    private DigitalInput sensor;

    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
    }

    /**
     * Returns a BooleanSupplier that provides the current state
     * @return true if beam is broken, false if beam is clear
     */
    public BooleanSupplier getSupplier() {
        return () -> !sensor.get();
    }
}
```

---

## Line-by-Line Walkthrough

### Lines 1-4: Package and Imports

```java
package lib.hardware;

import java.util.function.BooleanSupplier;
import edu.wpi.first.wpilibj.DigitalInput;
```

**What's happening?**

`package lib.hardware;`
- This file is in the `lib.hardware` package
- Organizes code into logical groups
- Full class name is `lib.hardware.BeamBreak`

`import java.util.function.BooleanSupplier;`
- Brings in the `BooleanSupplier` interface
- From Java's standard library (`java.util.function`)
- Used later as a return type

`import edu.wpi.first.wpilibj.DigitalInput;`
- Brings in WPILib's `DigitalInput` class
- Represents a digital input on the roboRIO
- Used to read sensor values

**Key concept**: Imports let you use classes from other packages without typing the full name every time.

---

### Lines 6-8: Class Documentation

```java
/**
 * Wrapper class for a beam break sensor
 */
```

**What's happening?**
- This is a **Javadoc comment** (notice the `/**` instead of `/*`)
- Describes what the class does
- Appears in IDE autocomplete and documentation

**Why it matters**: Good documentation helps other programmers (and future you!) understand what code does.

---

### Line 9: Class Declaration

```java
public class BeamBreak {
```

**What's happening?**

`public`
- Anyone can use this class
- Typical for library/utility classes

`class BeamBreak`
- Declares a new class named `BeamBreak`
- Must match the filename (`BeamBreak.java`)

`{`
- Opening brace - everything until the matching `}` is inside the class

**Key concept**: A class is a blueprint for creating objects. Each `BeamBreak` object will represent one sensor.

---

### Line 10: Private Field

```java
    private DigitalInput sensor;
```

**What's happening?**

`private`
- This field can only be accessed inside the `BeamBreak` class
- Other classes can't directly access `sensor`
- This is **encapsulation** - hiding implementation details

`DigitalInput sensor;`
- Declares a field (instance variable) named `sensor`
- Type is `DigitalInput` (a WPILib class)
- Each `BeamBreak` object will have its own `sensor` field

**Why private?** If the sensor field were public, other code could modify it directly, potentially breaking our class. Private keeps control inside the class.

---

### Lines 12-14: Constructor

```java
    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
    }
```

**What's happening?**

`public BeamBreak(int channel)`
- This is a **constructor** - special method that runs when creating a new object
- Same name as the class (`BeamBreak`)
- Takes one parameter: `int channel` (which DIO port on the roboRIO)

`sensor = new DigitalInput(channel);`
- Creates a new `DigitalInput` object
- Passes the `channel` parameter to `DigitalInput`'s constructor
- Assigns it to our `sensor` field

**Example usage**:
```java
BeamBreak beamBreak = new BeamBreak(0);  // Creates beam break on DIO port 0
// When this runs:
// 1. Java allocates memory for a BeamBreak object
// 2. Calls the constructor with channel=0
// 3. Constructor creates DigitalInput(0) and stores it in sensor field
```

**Key concept**: Constructors initialize objects. Every time you write `new BeamBreak(...)`, this constructor runs.

---

### Lines 16-20: getSupplier Method Documentation

```java
    /**
     * Returns a BooleanSupplier that provides the current state
     * @return true if beam is broken, false if beam is clear
     */
```

**What's happening?**
- Javadoc comment explaining the method
- `@return` tag documents what the method returns
- Explains the meaning of true/false

**Why document return values?** Beam break sensors can be wired "normally open" or "normally closed". Documentation clarifies which this class expects.

---

### Lines 21-23: getSupplier Method

```java
    public BooleanSupplier getSupplier() {
        return () -> !sensor.get();
    }
```

**This is the most interesting part!** Let's break it down carefully.

`public BooleanSupplier getSupplier()`
- Public method (can be called from anywhere)
- Returns a `BooleanSupplier` (an interface)
- Takes no parameters `()`
- Named `getSupplier` (follows Java naming conventions)

`return () -> !sensor.get();`
- **This is a lambda expression!**
- Creates an object that implements `BooleanSupplier`
- Let's break down each part:

**The lambda**: `() -> !sensor.get()`
- `()` - No parameters
- `->` - Lambda arrow (reads as "goes to" or "becomes")
- `!sensor.get()` - The code to run

**What it means**:
- `sensor.get()` - Calls get() on the sensor, returns true if sensor detects something
- `!` - NOT operator, inverts the value
- So: if sensor.get() is true, lambda returns false (and vice versa)

**Why a supplier?**

A `BooleanSupplier` is an interface with one method:
```java
public interface BooleanSupplier {
    boolean getAsBoolean();
}
```

When you call `.getAsBoolean()` on the supplier, it runs the lambda and returns the current sensor state.

**Example usage**:
```java
BeamBreak beamBreak = new BeamBreak(0);
BooleanSupplier supplier = beamBreak.getSupplier();

// Later, check if beam is broken
if (supplier.getAsBoolean()) {
    System.out.println("Game piece detected!");
}

// The lambda runs NOW (when getAsBoolean() is called)
// Not when we called getSupplier() earlier
```

**Key concept**: Suppliers provide values *when asked*, not when created. This is crucial for robot code where sensor values change constantly!

---

## Putting It All Together

Let's see how this class would be used in robot code:

```java
public class IntakeSubsystem extends SubsystemBase {
    private BeamBreak beamBreak;

    public IntakeSubsystem() {
        beamBreak = new BeamBreak(0);  // Sensor on DIO port 0
    }

    public boolean hasGamePiece() {
        BooleanSupplier supplier = beamBreak.getSupplier();
        return supplier.getAsBoolean();
    }

    // Or more commonly, used directly in commands:
    public Command intakeUntilPieceDetected() {
        return run(() -> runIntakeMotor())
            .until(beamBreak.getSupplier());  // Stops when beam breaks
    }
}
```

---

## Key Takeaways

Let's review what you learned by reading this ~20 line file:

### 1. Class Structure
```
package declaration
imports
class documentation
class declaration {
    private fields
    constructor
    methods
}
```

### 2. Encapsulation
- Private fields hide implementation
- Public methods provide controlled access
- Users don't need to know about `DigitalInput`

### 3. Constructor Pattern
```java
public ClassName(parameters) {
    field = new SomeType(parameters);
}
```
Initialize fields when object is created.

### 4. Lambda Expression (Preview)
```java
() -> expression
```
Creates a small function that can be passed around.

### 5. Supplier Pattern
Return a supplier when you want the caller to get the *current* value later, not the value now.

---

## Practice Questions

Test your understanding:

**Question 1**: Why is the `sensor` field private instead of public?

<details>
<summary>Answer</summary>

Private fields provide encapsulation - they hide implementation details. If `sensor` were public:
- Other code could modify it directly
- We couldn't change from `DigitalInput` to a different sensor type without breaking other code
- No control over how the sensor is accessed

By keeping it private and providing `getSupplier()`, we control how the sensor is accessed.
</details>

**Question 2**: What would happen if the lambda was `sensor.get()` instead of `!sensor.get()`?

<details>
<summary>Answer</summary>

The meaning would be inverted:
- `sensor.get()` returns true when sensor detects the beam (beam NOT broken)
- `!sensor.get()` returns true when sensor does NOT detect the beam (beam IS broken)

Without the `!`, the method would return true when the beam is clear and false when blocked - opposite of what we want for detecting game pieces!
</details>

**Question 3**: Why return a `BooleanSupplier` instead of just returning `sensor.get()` directly?

<details>
<summary>Answer</summary>

Returning a `BooleanSupplier` gives you a reference to the "check the sensor" operation, not the current value.

If we returned `sensor.get()` directly:
```java
public boolean isBlocked() {
    return !sensor.get();  // Gets value NOW
}
```

Every time you want the current value, you'd have to call `isBlocked()`.

With a supplier:
```java
BooleanSupplier supplier = beamBreak.getSupplier();  // Get the "checker"
// ... later ...
boolean blocked = supplier.getAsBoolean();  // Check current state
// ... even later ...
boolean stillBlocked = supplier.getAsBoolean();  // Check again
```

The supplier can be passed to commands, stored in variables, and called whenever needed. This is especially important for command-based programming where conditions are checked repeatedly.
</details>

**Question 4**: What would you change to create a `BeamBreak` object for DIO port 5?

<details>
<summary>Answer</summary>

```java
BeamBreak beamBreak = new BeamBreak(5);  // Change the number to 5
```

The constructor parameter specifies which DIO port to use.
</details>

---

## Try It Yourself

**Challenge 1**: Modify the class to add a method that returns the raw sensor value:
```java
public boolean getRaw() {
    // Your code here
}
```

<details>
<summary>Solution</summary>

```java
public boolean getRaw() {
    return sensor.get();
}
```

Note: This returns the raw value without inverting it with `!`.
</details>

**Challenge 2**: Add a field to track how many times the beam has been broken:

<details>
<summary>Hint</summary>

You'll need:
1. A private int field
2. Logic to detect when the beam changes from unbroken to broken
3. A method to get the count
</details>

<details>
<summary>Solution</summary>

```java
public class BeamBreak {
    private DigitalInput sensor;
    private boolean lastState;
    private int breakCount;

    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
        lastState = false;
        breakCount = 0;
    }

    public BooleanSupplier getSupplier() {
        return () -> {
            boolean currentState = !sensor.get();
            // Detect transition from false to true (beam just broken)
            if (currentState && !lastState) {
                breakCount++;
            }
            lastState = currentState;
            return currentState;
        };
    }

    public int getBreakCount() {
        return breakCount;
    }

    public void resetCount() {
        breakCount = 0;
    }
}
```

This is more complex! It tracks state changes to count how many times the beam is broken.
</details>

---

## What's Next?

You've completed your first code tour! You now know how to:
- ✅ Read a complete Java class
- ✅ Identify private fields and public methods
- ✅ Understand constructors with parameters
- ✅ Recognize lambda expressions
- ✅ Use the Supplier pattern

**Next steps**:
- **Ready for more?** Tour 2: IndexSubsystem (coming soon!)
- **Want to understand lambdas better?** Read [Module 10: Lambda Expressions](../deep-dive/module-10-lambdas/)
- **Explore on your own**: Read other `*IODisabled.java` files - they follow a similar pattern!

---

## Related Resources

- **File**: [`BeamBreak.java` on GitHub](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30)
- **Module**: [Module 10: Lambda Expressions](../deep-dive/module-10-lambdas/)
- **Concept**: [Lambda Expressions in Concept Index](../reference/concept-index.md#lambda-expressions)
- **More Tours**: Coming soon!

:::success Great Job!
You just read and understood your first complete robot code file. Every line. That's a huge accomplishment!
:::
