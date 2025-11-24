---
sidebar_position: 3
---

# 2. Java Basics

Now that your environment is set up, let's learn the fundamental building blocks of Java! We'll use real examples from the 2025-Bebop robot code.

## Variables: Storing Data

A **variable** is a container that holds data. Think of it like a labeled box where you can store information.

### Declaring Variables

Here's an example from the robot code:

```java title="ArmIODisabled.java (simplified)"
double setpoint = 0;
```

Let's break this down:
- `double` - The **type** (what kind of data it holds)
- `setpoint` - The **name** (what we call it)
- `=` - The **assignment operator** (stores a value)
- `0` - The **value** being stored

### Common Data Types

Java has several built-in data types. Here are the three most important ones:

#### 1. `int` - Whole Numbers

```java
int speed = 100;           // A whole number
int sensorChannel = 5;     // Another whole number
int count = -42;           // Can be negative
```

Use `int` for:
- Counts (number of items)
- Channel numbers (hardware ports)
- Integers that don't need decimals

#### 2. `double` - Decimal Numbers

```java
double position = 45.7;    // Position in degrees
double voltage = 12.5;     // Voltage
double gearRatio = 72.0;   // Gear ratio
```

Use `double` for:
- Measurements with precision
- Calculations involving division
- Physical quantities (distances, angles, voltages)

:::tip Why "double"?
The name "double" comes from "double-precision floating-point," which means it can store very precise decimal values. You might also see `float` in some code, but `double` is more common and more precise.
:::

#### 3. `boolean` - True or False

```java
boolean isPressed = true;
boolean hasGamePiece = false;
boolean isEnabled = true;
```

Use `boolean` for:
- True/false conditions
- Sensor states (pressed/not pressed)
- Feature flags (enabled/disabled)

:::note The Name "boolean"
This type is named after George Boole, a mathematician who invented Boolean algebra. It can only hold two values: `true` or `false`.
:::

### Real Robot Example

Here's a complete example from [ArmIODisabled.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java):

```java title="ArmIODisabled.java (lines 5-9)"
public class ArmIODisabled implements ArmIO {

    double setpoint = 0;  // Target position of the arm

    @Override
    public void setPosition(double position) {
        setpoint = position;  // Store the new position
    }
}
```

This code declares a variable `setpoint` that stores the arm's target position as a decimal number.

## Operators: Working with Data

**Operators** let you perform calculations and comparisons with your data.

### Arithmetic Operators

Here's an example from the robot code showing a calculation:

```java title="ArmIOHardware.java (line 23)"
double gearRatio = 72.0 / 18.0;  // Result: 4.0
```

Common arithmetic operators:

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `+` | Addition | `5 + 3` | `8` |
| `-` | Subtraction | `5 - 3` | `2` |
| `*` | Multiplication | `5 * 3` | `15` |
| `/` | Division | `15 / 3` | `5` |
| `%` | Modulus (remainder) | `10 % 3` | `1` |

### Why Operators Matter in Robot Code

Robots need math constantly:

```java
// Converting rotations to degrees
double degrees = rotations * 360.0;

// Calculating speed from distance and time
double speed = distance / time;

// Scaling input from controller
double adjustedSpeed = rawSpeed * 0.5;  // Half speed
```

### Comparison Operators

These compare two values and return `true` or `false`:

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `==` | Equal to | `5 == 5` | `true` |
| `!=` | Not equal to | `5 != 3` | `true` |
| `<` | Less than | `3 < 5` | `true` |
| `>` | Greater than | `5 > 3` | `true` |
| `<=` | Less than or equal | `5 <= 5` | `true` |
| `>=` | Greater than or equal | `5 >= 3` | `true` |

:::warning Common Mistake!
Notice that comparison uses `==` (two equals signs), while assignment uses `=` (one equals sign):
```java
int x = 5;      // Assignment: Store 5 in x
if (x == 5) {   // Comparison: Check if x equals 5
    // ...
}
```
:::

### Logical Operators

These combine multiple true/false conditions:

| Operator | Name | Example | Meaning |
|----------|------|---------|---------|
| `&&` | AND | `a && b` | Both must be true |
| `││` | OR | `a ││ b` | At least one must be true |
| `!` | NOT | `!a` | Opposite of a |

Example from robot code:

```java
// Only run if enabled AND not at the limit
if (isEnabled && !atLimit) {
    moveArm();
}
```

## Strings: Working with Text

A **String** is text - a sequence of characters in quotes.

```java title="Main.java (simplified)"
String robotName = "Bebop";
String teamName = "PiHi Samurai";
```

### String Examples in Robot Code

Strings are used for:

```java
// Logging and debugging
System.out.println("Robot initialized!");

// Displaying on dashboard
SmartDashboard.putString("Status", "Ready");

// File paths
String filePath = "/home/lvuser/config.txt";
```

### String Concatenation

You can combine strings with the `+` operator:

```java
String firstName = "Team";
String lastName = "1076";
String fullName = firstName + " " + lastName;  // "Team 1076"

// Mixing strings and numbers
String message = "Speed: " + 100 + " RPM";  // "Speed: 100 RPM"
```

## Putting It All Together

Let's look at a more complete example that uses multiple concepts:

```java title="Example: Robot Status"
// Variables of different types
int targetRPM = 5000;
double currentVelocity = 4850.5;
boolean atSpeed = false;

// Using arithmetic operators
double difference = targetRPM - currentVelocity;  // 149.5

// Using comparison operators
if (difference < 100) {
    atSpeed = true;
}

// Using logical operators
if (atSpeed && currentVelocity > 0) {
    System.out.println("Shooter ready!");
}
```

## Practice: Reading Real Code

Now open [ArmIODisabled.java](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/arm/ArmIODisabled.java) in VS Code.

Can you identify:
1. What type of variable is `setpoint`?
2. What value is it initialized to?
3. Where is the value of `setpoint` changed?

<details>
<summary>Answers</summary>

1. `double` - a decimal number
2. `0` - initialized to zero
3. In the `setPosition()` method, it's updated with `setpoint = position;`

</details>

## Key Takeaways

You've learned the fundamentals of Java:

- ✅ **Variables** store data (`int`, `double`, `boolean`)
- ✅ **Operators** perform calculations (`+`, `-`, `*`, `/`) and comparisons (`==`, `<`, `>`)
- ✅ **Strings** hold text in quotes
- ✅ All of these appear constantly in robot code!

:::tip You're Reading Robot Code!
Look at you! You can now understand what variables like `setpoint`, `voltage`, and `position` mean in the robot code. You're already reading robot code!
:::

## What's Next?

Now that you understand basic data, let's learn about **[Classes & Objects](./classes-and-objects.md)** - the fundamental building blocks of Java programs!
