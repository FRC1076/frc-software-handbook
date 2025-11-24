---
sidebar_position: 11
---

# Module 11: Generics

## What You'll Learn

Generics allow you to write code that works with different types while maintaining type safety. In this module, you'll learn:

- What generics are and why they're essential
- Type parameters (`<T>`, `<K, V>`, `<E>`)
- Generic collections (ArrayList, HashMap, Queue)
- Generic interfaces (Supplier, Consumer, Function)
- Reading generic type signatures in WPILib
- Bounded type parameters (`extends`, `super`)
- Real examples from robot code

## Prerequisites

- Classes and objects
- Interfaces
- Arrays and collections basics
- Lambda expressions (helpful but not required)

## Why This Matters for Robot Code

**Generics are used constantly in FRC code**:

- **Collections**: `ArrayList<Double>`, `HashMap<String, Command>`
- **WPILib APIs**: `Supplier<Double>`, `Command`, logging types
- **CTRE/REV APIs**: `StatusSignal<Angle>`, generic motor configs
- **Type safety**: Catch errors at compile time, not runtime

**Files that use generics** (from 2025-Bebop):
- [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80) - `StatusSignal<Angle>`, `ConcurrentLinkedQueue<Double>`, `ArrayList<Long>`
- [`DriveSubsystem.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/DriveSubsystem.java#L36-L120) - Arrays of generic types
- All subsystems use `Supplier<Double>` for command parameters

## Estimated Time

- **Read-through**: 35 minutes
- **With exercises**: 50 minutes

---

## The Problem: Working with Different Types

Before generics, you had to use `Object` for generic code:

```java
// Old way - using Object (BAD!)
public class Box {
    private Object item;

    public void set(Object item) {
        this.item = item;
    }

    public Object get() {
        return item;
    }
}

Box box = new Box();
box.set("hello");
String value = (String) box.get();  // Unsafe cast - could fail at runtime!
box.set(42);
String oops = (String) box.get();   // Runtime error! 💥
```

**Problems with this approach**:
- ❌ No type safety - can put anything in
- ❌ Requires casting - error-prone
- ❌ Bugs only caught at runtime
- ❌ No autocomplete help

## The Solution: Generics

Generics provide type safety at compile time:

```java
// New way - using generics (GOOD!)
public class Box<T> {
    private T item;

    public void set(T item) {
        this.item = item;
    }

    public T get() {
        return item;
    }
}

Box<String> stringBox = new Box<>();
stringBox.set("hello");
String value = stringBox.get();  // No cast needed!
stringBox.set(42);  // Compile error! ✅ Caught immediately
```

**Benefits**:
- ✅ Type-safe: Compiler enforces correct types
- ✅ No casting: Return type is known
- ✅ Bugs caught at compile time
- ✅ Better autocomplete and documentation

---

## Generic Collections

The most common use of generics in robot code is with collections.

### ArrayList with Generics

```java
// Without generics - uses Object (OLD, avoid this!)
ArrayList list = new ArrayList();
list.add("hello");
list.add(42);
String s = (String) list.get(0);  // Unsafe cast

// With generics - type-safe (MODERN, use this!)
ArrayList<String> names = new ArrayList<>();
names.add("hello");
names.add(42);  // Compile error! Can only add String
String s = names.get(0);  // No cast needed
```

### Real Example from Robot Code

From [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80):

```java
// Generic collections for buffering odometry data
private ArrayList<Double> yawPositionQueue = new ArrayList<>();
private ArrayList<Long> yawTimestampQueue = new ArrayList<>();

// Later, adding values - type-safe!
yawPositionQueue.add(yawPosition.getValueAsDouble());  // Must be Double
yawTimestampQueue.add(yawTimestamp.getValueAsDouble()); // Must be Long
```

**Why this is good**:
- Can only add `Double` values to `yawPositionQueue`
- Can only add `Long` values to `yawTimestampQueue`
- Getting values returns correct type automatically
- Compiler catches mistakes immediately

### HashMap with Generics

```java
// HashMap with two type parameters: <Key, Value>
HashMap<String, Double> speeds = new HashMap<>();
speeds.put("left", 2.5);
speeds.put("right", 3.0);

Double leftSpeed = speeds.get("left");  // Returns Double, not Object
```

### Queue with Generics

From [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80):

```java
// Thread-safe queue for odometry data
private ConcurrentLinkedQueue<Double> yawPositionQueue =
    new ConcurrentLinkedQueue<>();

// Adding and removing values
yawPositionQueue.offer(1.57);  // Only accepts Double
Double value = yawPositionQueue.poll();  // Returns Double or null
```

---

## Type Parameters

Type parameters are placeholders for actual types.

### Common Conventions

| Parameter | Meaning | Example |
|-----------|---------|---------|
| `T` | Type | `Box<T>`, generic type |
| `E` | Element | `ArrayList<E>`, collection element |
| `K` | Key | `HashMap<K, V>`, map key |
| `V` | Value | `HashMap<K, V>`, map value |
| `R` | Return | `Function<T, R>`, function return type |

### Creating a Generic Class

```java
public class Pair<T, U> {
    private T first;
    private U second;

    public Pair(T first, U second) {
        this.first = first;
        this.second = second;
    }

    public T getFirst() { return first; }
    public U getSecond() { return second; }
}

// Usage
Pair<String, Integer> nameAge = new Pair<>("Alice", 25);
String name = nameAge.getFirst();    // Returns String
Integer age = nameAge.getSecond();   // Returns Integer
```

### Generic Methods

You can also make individual methods generic:

```java
public class Utils {
    // Generic method - note <T> before return type
    public static <T> T getFirst(ArrayList<T> list) {
        if (list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
}

// Usage
ArrayList<String> names = new ArrayList<>();
names.add("Alice");
String first = Utils.getFirst(names);  // T is inferred as String

ArrayList<Double> numbers = new ArrayList<>();
numbers.add(3.14);
Double firstNum = Utils.getFirst(numbers);  // T is inferred as Double
```

---

## Generic Interfaces in Robot Code

### Supplier&lt;T&gt;

The `Supplier<T>` interface provides values:

```java
public interface Supplier<T> {
    T get();
}
```

**Used everywhere for command parameters**:

```java
// From DriveSubsystem - joystick inputs are Supplier<Double>
public Command driveCommand(
    Supplier<Double> xSupplier,
    Supplier<Double> ySupplier,
    Supplier<Double> rotSupplier
) {
    return run(() -> {
        double x = xSupplier.get();  // Get current joystick value
        double y = ySupplier.get();
        double rot = rotSupplier.get();
        drive(x, y, rot);
    });
}

// Usage with lambdas
driveCommand(
    () -> controller.getLeftX(),   // Supplier<Double>
    () -> controller.getLeftY(),   // Supplier<Double>
    () -> controller.getRightX()   // Supplier<Double>
);
```

**Why suppliers?** Commands need to read the *current* value each time, not a fixed value from when the command was created.

### BooleanSupplier

From [`BeamBreak.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/lib/hardware/BeamBreak.java#L12-L30):

```java
public class BeamBreak {
    private DigitalInput sensor;

    public BeamBreak(int channel) {
        sensor = new DigitalInput(channel);
    }

    // Returns a BooleanSupplier (functional interface)
    public BooleanSupplier getSupplier() {
        return () -> !sensor.get();
    }
}

// Usage
BeamBreak beamBreak = new BeamBreak(0);
BooleanSupplier isBlocked = beamBreak.getSupplier();

// Later, check current state
if (isBlocked.getAsBoolean()) {
    System.out.println("Beam is blocked!");
}
```

---

## CTRE/REV Generic Types

Motor controller libraries use generics for type safety.

### StatusSignal&lt;T&gt;

From CTRE Phoenix 6 (used in [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80)):

```java
import com.ctre.phoenix6.StatusSignal;
import com.ctre.phoenix6.hardware.Pigeon2;

public class GyroIOPigeon implements GyroIO {
    private final Pigeon2 pigeon;

    // Generic status signals with unit types
    private final StatusSignal<Angle> yaw;
    private final StatusSignal<AngularVelocity> yawVelocity;

    public GyroIOPigeon(int id) {
        pigeon = new Pigeon2(id);

        // Getting status signals - type parameter indicates units
        yaw = pigeon.getYaw();
        yawVelocity = pigeon.getAngularVelocityZWorld();
    }

    @Override
    public void updateInputs(GyroIOInputs inputs) {
        // Getting values - return type matches generic parameter
        inputs.yawPosition = yaw.getValueAsDouble();  // Returns angle in rotations
        inputs.yawVelocityRadPerSec =
            Units.rotationsToRadians(yawVelocity.getValueAsDouble());
    }
}
```

**Why generic StatusSignal?**
- Type parameter indicates what kind of measurement (Angle, Velocity, etc.)
- Self-documenting: `StatusSignal<Angle>` clearly indicates it's an angle
- Different signal types have different methods/properties

---

## Bounded Type Parameters

Sometimes you want to restrict what types can be used.

### Upper Bounds (extends)

```java
// T must be Number or a subclass (Integer, Double, etc.)
public class Stats<T extends Number> {
    private ArrayList<T> values = new ArrayList<>();

    public void add(T value) {
        values.add(value);
    }

    public double average() {
        double sum = 0;
        for (T value : values) {
            sum += value.doubleValue();  // Can call Number methods!
        }
        return sum / values.size();
    }
}

// Usage
Stats<Double> doubleStats = new Stats<>();  // OK - Double extends Number
Stats<Integer> intStats = new Stats<>();    // OK - Integer extends Number
Stats<String> stringStats = new Stats<>();  // Compile error! String not a Number
```

### Multiple Bounds

```java
// T must implement both Comparable and Serializable
public class SortedList<T extends Comparable<T> & Serializable> {
    private ArrayList<T> items = new ArrayList<>();

    public void add(T item) {
        items.add(item);
        items.sort(null);  // Works because T is Comparable
    }
}
```

---

## Wildcards

Wildcards (`?`) represent unknown types in method parameters.

### Upper Bounded Wildcard (? extends)

```java
// Can read from the list, but can't add to it
public double sumAll(ArrayList<? extends Number> numbers) {
    double sum = 0;
    for (Number num : numbers) {
        sum += num.doubleValue();
    }
    return sum;
}

// Can pass any ArrayList of Number subclasses
ArrayList<Integer> ints = new ArrayList<>();
ArrayList<Double> doubles = new ArrayList<>();
sumAll(ints);     // OK
sumAll(doubles);  // OK
```

### Lower Bounded Wildcard (? super)

```java
// Can add to the list, but reading returns Object
public void addIntegers(ArrayList<? super Integer> list) {
    list.add(1);
    list.add(2);
    list.add(3);
}

ArrayList<Integer> ints = new ArrayList<>();
ArrayList<Number> numbers = new ArrayList<>();
ArrayList<Object> objects = new ArrayList<>();

addIntegers(ints);     // OK - Integer
addIntegers(numbers);  // OK - Number is super of Integer
addIntegers(objects);  // OK - Object is super of Integer
```

### Unbounded Wildcard (?)

```java
// Can work with any ArrayList, but can't add or safely get typed elements
public void printSize(ArrayList<?> list) {
    System.out.println("Size: " + list.size());
    // Can't add anything: list.add(...) won't compile
    // Can only get Object: Object obj = list.get(0);
}
```

**Memory trick**:
- **PECS**: Producer Extends, Consumer Super
- If you're getting values OUT (producing), use `? extends T`
- If you're putting values IN (consuming), use `? super T`

---

## Type Erasure

Java generics use "type erasure" - generic type information is removed at runtime.

```java
ArrayList<String> strings = new ArrayList<>();
ArrayList<Integer> ints = new ArrayList<>();

// At runtime, both are just ArrayList - type info is erased!
System.out.println(strings.getClass() == ints.getClass());  // true!
```

**What this means**:
- Can't use `new T()` or `new T[]` inside generic class
- Can't check `instanceof` with generic types at runtime
- Type parameters only exist at compile time for type checking

**Why you care**: Explains some quirks and limitations of generics.

---

## Reading Generic Type Signatures

When reading robot code, you'll see complex generic signatures:

### Example 1: Command Factories

```java
public Command driveCommand(
    Supplier<Double> xSupplier,
    Supplier<Double> ySupplier,
    Supplier<Double> omegaSupplier
)
```

**Breaking it down**:
- `Supplier<Double>`: An interface that supplies `Double` values
- Method takes three suppliers as parameters
- Each supplier will be called to get current joystick values

### Example 2: Collections

```java
private final Queue<Double> yawPositionQueue;
private final Queue<Long> yawTimestampQueue;
```

**Breaking it down**:
- `Queue<Double>`: A queue (FIFO data structure) that holds `Double` values
- `Queue<Long>`: A queue that holds `Long` values
- Type parameters ensure you can't mix them up

### Example 3: CTRE Signals

```java
private final StatusSignal<Angle> yaw;
private final StatusSignal<AngularVelocity> yawVelocity;
```

**Breaking it down**:
- `StatusSignal<Angle>`: A status signal providing angle measurements
- `StatusSignal<AngularVelocity>`: A status signal providing angular velocity
- Type parameters document what kind of measurement each signal provides

---

## Common Patterns in Robot Code

### Pattern 1: Generic Collections for Data Buffering

From [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80):

```java
// Thread-safe queues for odometry data
private ConcurrentLinkedQueue<Double> yawPositionQueue =
    new ConcurrentLinkedQueue<>();
private ConcurrentLinkedQueue<Long> yawTimestampQueue =
    new ConcurrentLinkedQueue<>();

// Temporary lists for processing
private ArrayList<Double> yawPositionList = new ArrayList<>();
private ArrayList<Long> yawTimestampList = new ArrayList<>();

// Moving data from queue to array
yawPositionList.addAll(yawPositionQueue);
yawTimestampList.addAll(yawTimestampQueue);
```

**Why this pattern?**
- Queues collect data from sensor thread
- Lists process data in main thread
- Generics ensure type safety across threads

### Pattern 2: Suppliers for Dynamic Values

```java
// Don't do this - captures value at creation time
public Command intake(double speed) {
    return run(() -> setSpeed(speed));  // speed is fixed!
}

// Do this - gets current value each time
public Command intake(Supplier<Double> speedSupplier) {
    return run(() -> setSpeed(speedSupplier.get()));  // speed can change!
}

// Usage
intake(() -> controller.getTrigger());  // Gets current trigger value
```

### Pattern 3: Type-Safe Command Bindings

```java
// In RobotContainer.java - button bindings with suppliers
controller.a()
    .whileTrue(intake.runVolts(() -> 12.0));  // Supplier<Double>

controller.b()
    .whileTrue(shooter.runVelocity(() -> 5000.0));  // Supplier<Double>
```

---

## Practice Exercises

### Exercise 1: Create a Generic Pair Class

Create a `Pair` class that can hold two values of any types:

```java
public class Pair<F, S> {
    // Your code here
}

// Should work like:
Pair<String, Integer> nameAge = new Pair<>("Alice", 25);
Pair<Double, Double> coordinates = new Pair<>(3.14, 2.71);
```

<details>
<summary>Solution</summary>

```java
public class Pair<F, S> {
    private F first;
    private S second;

    public Pair(F first, S second) {
        this.first = first;
        this.second = second;
    }

    public F getFirst() {
        return first;
    }

    public S getSecond() {
        return second;
    }

    public void setFirst(F first) {
        this.first = first;
    }

    public void setSecond(S second) {
        this.second = second;
    }
}
```
</details>

### Exercise 2: Type-Safe Motor Group

Create a generic `MotorGroup` class that can work with any motor controller type:

```java
public class MotorGroup<T extends MotorController> {
    // Your code here
}

// Should work with any motor controller
MotorGroup<SparkMax> sparkGroup = new MotorGroup<>();
MotorGroup<TalonFX> talonGroup = new MotorGroup<>();
```

<details>
<summary>Solution</summary>

```java
import java.util.ArrayList;
import edu.wpi.first.wpilibj.motorcontrol.MotorController;

public class MotorGroup<T extends MotorController> {
    private ArrayList<T> motors = new ArrayList<>();

    public void add(T motor) {
        motors.add(motor);
    }

    public void setVoltage(double voltage) {
        for (T motor : motors) {
            motor.setVoltage(voltage);
        }
    }

    public void stop() {
        for (T motor : motors) {
            motor.stopMotor();
        }
    }
}
```
</details>

### Exercise 3: Sensor Data Buffer

Create a `SensorBuffer` class that stores the last N readings:

```java
public class SensorBuffer<T> {
    private int maxSize;
    // Your code here
}

// Should work like:
SensorBuffer<Double> gyroBuffer = new SensorBuffer<>(100);
gyroBuffer.add(1.57);
gyroBuffer.add(1.58);
Double average = gyroBuffer.getAverage();  // For Number types
```

<details>
<summary>Solution</summary>

```java
import java.util.ArrayList;

public class SensorBuffer<T extends Number> {
    private ArrayList<T> values;
    private int maxSize;

    public SensorBuffer(int maxSize) {
        this.maxSize = maxSize;
        this.values = new ArrayList<>();
    }

    public void add(T value) {
        values.add(value);
        if (values.size() > maxSize) {
            values.remove(0);  // Remove oldest
        }
    }

    public T getLatest() {
        if (values.isEmpty()) {
            return null;
        }
        return values.get(values.size() - 1);
    }

    public double getAverage() {
        if (values.isEmpty()) {
            return 0.0;
        }
        double sum = 0;
        for (T value : values) {
            sum += value.doubleValue();
        }
        return sum / values.size();
    }

    public int size() {
        return values.size();
    }
}
```
</details>

---

## Quick Reference

### Creating Generic Classes

```java
public class ClassName<T> {
    private T field;

    public T method(T param) {
        return field;
    }
}
```

### Creating Generic Methods

```java
public <T> T methodName(T param) {
    return param;
}
```

### Common Generic Types

| Type | Meaning | Example |
|------|---------|---------|
| `ArrayList<E>` | List of E elements | `ArrayList<String>` |
| `HashMap<K, V>` | Map from K keys to V values | `HashMap<String, Double>` |
| `Queue<E>` | Queue of E elements | `Queue<Integer>` |
| `Supplier<T>` | Supplies T values | `Supplier<Double>` |
| `Consumer<T>` | Consumes T values | `Consumer<String>` |
| `Function<T, R>` | Function from T to R | `Function<Double, String>` |

### Wildcards

| Wildcard | Meaning | Use Case |
|----------|---------|----------|
| `<?>` | Unknown type | When you don't care about type |
| `<? extends T>` | T or subclass | Reading values (producer) |
| `<? super T>` | T or superclass | Writing values (consumer) |

---

## Key Takeaways

1. **Generics provide compile-time type safety** - catch errors early
2. **Collections almost always use generics** - `ArrayList<String>`, not raw `ArrayList`
3. **Suppliers are everywhere in robot code** - `Supplier<Double>` for dynamic values
4. **Type parameters are placeholders** - `T`, `E`, `K`, `V` represent actual types
5. **Bounded types restrict what's allowed** - `<T extends Number>` limits options
6. **Wildcards for flexibility** - `<? extends T>` for reading, `<? super T>` for writing

---

## Next Steps

**You're ready to**:
- ✅ Read and understand generic types in robot code
- ✅ Use ArrayList, HashMap with proper type parameters
- ✅ Understand Supplier and other generic interfaces
- ✅ Read CTRE/REV API documentation with generics

**Continue learning**:
- Practice reading files with generics: [`GyroIOPigeon.java`](https://github.com/frc1076/2025-Bebop/blob/main/src/main/java/frc/robot/subsystems/drive/GyroIOPigeon.java#L18-L80)
- Experiment with different collection types
- Try the Guided Code Tours (next section!)

**Related modules**:
- [Module 07: Interfaces](../module-07-interfaces/) - Generic interfaces
- [Module 08: Arrays & Collections](../module-08-arrays-collections/) - ArrayList, HashMap in depth
- [Module 10: Lambda Expressions](../module-10-lambdas/) - Supplier, Consumer, Function

---

:::success You've Learned Generics!
You now understand how to work with generic types, the most important tool for type-safe, reusable code in Java and robot programming.
:::
