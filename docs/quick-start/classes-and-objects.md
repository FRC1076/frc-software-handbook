---
sidebar_position: 4
---

# 3. Classes & Objects

Classes and objects are the foundation of Java. Everything in Java is organized around these two concepts. Let's learn what they are using real robot code!

## What's a Class?

A **class** is a blueprint or template for creating objects. Think of it like a cookie cutter - it defines the shape and structure, but it's not the actual cookie.

Here's a simple class from the robot code:

```java title="BeamBreak.java (simplified)" showLineNumbers
public class BeamBreak {
    DigitalInput sensor;

    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
    }

    public BooleanSupplier getSupplier() {
        return () -> !sensor.get();
    }
}
```

Let's break down what makes a class:

### Class Declaration

```java
public class BeamBreak {
    // Everything inside the braces belongs to this class
}
```

- `public` - This class can be used from anywhere (more on this later)
- `class` - Keyword that starts a class definition
- `BeamBreak` - The name of the class (always starts with a capital letter)
- `{ }` - Curly braces contain everything that belongs to the class

:::tip Naming Convention
Class names in Java always start with a capital letter and use PascalCase: `BeamBreak`, `ArmSubsystem`, `RobotContainer`.
:::

### What's Inside a Class?

Classes contain two main things:

1. **Data** (instance variables/fields) - Information the class stores
2. **Behavior** (methods) - Actions the class can perform

We'll learn about methods in the next section. For now, let's focus on the data.

## What's an Object?

An **object** is a specific instance created from a class. If the class is a cookie cutter, the object is the actual cookie!

### Creating Objects

You create an object using the `new` keyword:

```java
// Create a BeamBreak object on channel 5
BeamBreak intakeSensor = new BeamBreak(5);

// Create another BeamBreak object on channel 7
BeamBreak shooterSensor = new BeamBreak(7);
```

Now we have **two separate objects**, both created from the same `BeamBreak` class blueprint:
- `intakeSensor` - Monitors channel 5
- `shooterSensor` - Monitors channel 7

:::info Key Insight
One class can create many objects. Each object is independent and can have different data, but they all follow the same blueprint defined by the class.
:::

### Real Robot Example

In the robot code, we create multiple sensor objects:

```java
// Each subsystem might have its own beam break sensor
BeamBreak intakeSensor = new BeamBreak(1);
BeamBreak indexSensor = new BeamBreak(2);
BeamBreak shooterSensor = new BeamBreak(3);
```

All three are `BeamBreak` objects, but each monitors a different channel!

## Instance Variables (Fields)

**Instance variables** (also called **fields**) are the data that each object stores.

```java title="BeamBreak.java (line 2)"
public class BeamBreak {
    DigitalInput sensor;  // This is an instance variable

    // ...
}
```

Each `BeamBreak` object has its own `sensor` variable:

```java
BeamBreak intakeSensor = new BeamBreak(5);
BeamBreak shooterSensor = new BeamBreak(7);

// intakeSensor.sensor is different from shooterSensor.sensor
// They're separate variables in separate objects!
```

### More Examples from Robot Code

```java title="ArmIODisabled.java"
public class ArmIODisabled implements ArmIO {
    double setpoint = 0;  // Instance variable: each ArmIODisabled has its own setpoint
}
```

```java title="IndexSubsystem.java (simplified)"
public class IndexSubsystem {
    private final IndexIO io;  // Instance variable: stores the IO implementation

    // ...
}
```

## The `this` Keyword

The `this` keyword refers to **the current object**. It's like saying "this specific object I'm working with right now."

### When Do We Use `this`?

Most commonly, we use `this` to clarify which variable we're talking about:

```java title="BeamBreak.java (line 4-6)" showLineNumbers {5}
public BeamBreak(int channel) {
    sensor = new DigitalInput(channel);
    // Could also be written as:
    // this.sensor = new DigitalInput(channel);
}
```

The `this` keyword is especially helpful when a parameter has the same name as an instance variable:

```java
public class ArmSubsystem {
    private double position;  // Instance variable

    public void setPosition(double position) {  // Parameter with same name
        this.position = position;  // this.position is the instance variable
                                   // position (alone) is the parameter
    }
}
```

Breaking this down:
- `this.position` = "this object's position variable"
- `position` = "the parameter passed to this method"

:::tip When to Use `this`
You must use `this` when a parameter name matches an instance variable name. Otherwise, `this` is optional but can make code clearer.
:::

## Access Modifiers

**Access modifiers** control who can access a class, variable, or method.

### `public` - Anyone Can Access

```java
public class BeamBreak {  // Any code can use this class
    public BooleanSupplier getSupplier() {  // Any code can call this method
        // ...
    }
}
```

Use `public` when you want other parts of your code to be able to use something.

### `private` - Only This Class Can Access

```java
public class IndexSubsystem {
    private final IndexIO io;  // Only IndexSubsystem can access this

    private void updateInputs() {  // Only IndexSubsystem can call this
        // ...
    }
}
```

Use `private` to hide internal implementation details. This is called **encapsulation** - keeping the inner workings of a class hidden and only exposing what's necessary.

:::info Why Use `private`?
Making things `private` prevents other code from depending on internal details. This means you can change how something works internally without breaking other code!
:::

### Comparison Table

| Modifier | Who Can Access | When to Use |
|----------|----------------|-------------|
| `public` | Everyone | Methods/classes others need to use |
| `private` | Only this class | Internal implementation details |
| *(no modifier)* | Same package | Package-private (less common) |

## Complete Example: BeamBreak Class

Let's look at the complete [BeamBreak.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java) file and identify all the concepts:

```java title="BeamBreak.java" showLineNumbers
package lib.hardware;

import edu.wpi.first.wpilibj.DigitalInput;
import java.util.function.BooleanSupplier;

public class BeamBreak {
    DigitalInput sensor;

    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
    }

    public BooleanSupplier getSupplier() {
        return () -> !sensor.get();
    }
}
```

Let's identify each part:

| Line(s) | What It Is | Concept |
|---------|------------|---------|
| 1 | `package lib.hardware;` | Package declaration (where this file lives) |
| 3-4 | `import ...` | Imports (using classes from other packages) |
| 6 | `public class BeamBreak` | Class declaration |
| 7 | `DigitalInput sensor;` | Instance variable (no modifier = package-private) |
| 9 | `public BeamBreak(int channel)` | Constructor (we'll learn this next section!) |
| 10 | `sensor = new DigitalInput(channel);` | Creating an object and assigning to instance variable |
| 13 | `public BooleanSupplier getSupplier()` | Method declaration |

## Practice: Reading Real Code

Open [ArmIODisabled.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java) in VS Code.

Try to answer these questions:

1. What is the name of the class?
2. How many instance variables does it have?
3. What type is the instance variable?
4. Is the class `public` or `private`?

<details>
<summary>Answers</summary>

1. `ArmIODisabled`
2. One instance variable: `setpoint`
3. `double` (a decimal number)
4. `public` - any code can use this class

</details>

## Key Takeaways

You now understand the building blocks of Java:

- ✅ A **class** is a blueprint/template
- ✅ An **object** is an instance created from a class
- ✅ **Instance variables** store data for each object
- ✅ The **`this`** keyword refers to the current object
- ✅ **`public`** means accessible by anyone, **`private`** means internal only
- ✅ Robot code is organized into many classes, each with a specific purpose!

:::tip You're Reading More Robot Code!
Every file in the `src/main/java` folder is a class! You now understand the structure of these files. Look at you go!
:::

## Common Patterns in Robot Code

Now that you know about classes and objects, you'll see these patterns everywhere:

```java
// Pattern 1: Creating subsystem objects
ArmSubsystem arm = new ArmSubsystem();
IntakeSubsystem intake = new IntakeSubsystem();

// Pattern 2: Private instance variables
private final ArmIO io;  // Store the hardware interface

// Pattern 3: Public methods, private variables
public class MyClass {
    private int secretData;  // Can't access from outside

    public int getSecretData() {  // But can get it through this method
        return secretData;
    }
}
```

## What's Next?

Now that you understand classes and objects, let's learn about **[Methods & Constructors](./methods-and-constructors.md)** - how classes actually *do* things!
