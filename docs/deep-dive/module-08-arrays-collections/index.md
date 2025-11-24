---
sidebar_position: 8
---

# Module 08: Arrays & Collections

## What You'll Learn

Arrays and collections are how Java stores multiple related values. In this module, you'll learn:

- Arrays - fixed-size collections of values
- ArrayList - dynamic lists that can grow
- HashMap - key-value pair storage
- Queue - first-in-first-out data structures
- When to use each type
- How robot code uses collections (swerve modules, sensor data, odometry)

## Prerequisites

- Classes and objects
- Loops (for, enhanced for)
- Generics (basic understanding - we'll explain as we go)

## Why This Matters for Robot Code

**Collections are everywhere in robot code:**

- **Arrays**: Swerve drive modules (`Module[] modules = new Module[4]`)
- **ArrayList**: Odometry samples, trajectory points
- **HashMap**: State transitions, command maps
- **Queue**: Thread-safe odometry data

**Files that use collections**:
- `DriveSubsystem.java` - Array of swerve modules
- `GyroIOPigeon.java` - Queue for odometry data
- `Superstructure.java` - HashMap for state machine
- `Constants.java` - Arrays of configuration values


---

## Arrays: Fixed-Size Collections

An **array** is a container that holds a fixed number of values of the same type.

### Array Basics

```java
// Declare an array of integers
int[] numbers;

// Create an array with 5 slots
numbers = new int[5];

// Or do both at once
int[] scores = new int[10];

// Initialize with values
int[] ages = {14, 15, 16, 14, 15};  // 5 elements
```

### Accessing Array Elements

Arrays use **zero-based indexing** - the first element is at index 0:

```java
int[] scores = {100, 95, 87, 92, 88};

int first = scores[0];   // 100 (first element)
int third = scores[2];   // 87 (third element)
int last = scores[4];    // 88 (last element)

// Modify an element
scores[1] = 98;  // Change second element from 95 to 98
```

:::warning Array Index Out of Bounds
Arrays have a fixed size. Accessing an index that doesn't exist causes an error:
```java
int[] numbers = {1, 2, 3};
int x = numbers[5];  // ERROR! Only indices 0, 1, 2 exist
```
:::

### Array Length

Get the number of elements with `.length`:

```java
int[] scores = {100, 95, 87, 92, 88};
int count = scores.length;  // 5

// Common pattern: loop through entire array
for (int i = 0; i < scores.length; i++) {
    System.out.println(scores[i]);
}
```

### Arrays of Objects

Arrays can hold objects, not just primitives:

```java title="DriveSubsystem.java (excerpt)"
// Array of Module objects
private final Module[] modules;

public DriveSubsystem() {
    modules = new Module[] {
        new Module(frontLeft),
        new Module(frontRight),
        new Module(backLeft),
        new Module(backRight)
    };
}
```

### Enhanced For Loop

A cleaner way to iterate over arrays:

```java
Module[] modules = {...};

// Regular for loop
for (int i = 0; i < modules.length; i++) {
    modules[i].updateInputs();
}

// Enhanced for loop (cleaner!)
for (Module module : modules) {
    module.updateInputs();
}
```

Read as: "For each module in modules..."

### Real Robot Example

```java title="DriveSubsystem.java (simplified)" showLineNumbers
public class DriveSubsystem {
    private final Module[] modules;  // Array of 4 swerve modules

    public DriveSubsystem() {
        modules = new Module[4];
        modules[0] = new Module(frontLeftIO);
        modules[1] = new Module(frontRightIO);
        modules[2] = new Module(backLeftIO);
        modules[3] = new Module(backRightIO);
    }

    public void updateInputs() {
        // Loop through all modules
        for (Module module : modules) {
            module.updateInputs();
        }
    }
}
```

---

## ArrayList: Dynamic Lists

**ArrayList** is like an array that can grow and shrink automatically.

### Why ArrayList Over Arrays?

| Array | ArrayList |
|-------|-----------|
| Fixed size | Dynamic size |
| `int[] arr = new int[5]` | `ArrayList<Integer> list = new ArrayList<>()` |
| Access: `arr[0]` | Access: `list.get(0)` |
| Length: `arr.length` | Size: `list.size()` |
| Can't add/remove | Can add/remove easily |

### Creating an ArrayList

```java
import java.util.ArrayList;

// ArrayList of Strings
ArrayList<String> names = new ArrayList<>();

// ArrayList of Doubles
ArrayList<Double> positions = new ArrayList<>();

// ArrayList of custom objects
ArrayList<OdometrySample> samples = new ArrayList<>();
```

:::info Generics: The `<>` Syntax
The angle brackets specify what type the ArrayList holds:
- `ArrayList<String>` - can only hold Strings
- `ArrayList<Double>` - can only hold Doubles
- `ArrayList<Module>` - can only hold Module objects

The `<>` on the right (diamond operator) can be empty - Java infers the type.
:::

### ArrayList Methods

```java
ArrayList<String> names = new ArrayList<>();

// Add elements
names.add("Alice");      // [Alice]
names.add("Bob");        // [Alice, Bob]
names.add("Charlie");    // [Alice, Bob, Charlie]

// Get elements (like array indexing)
String first = names.get(0);   // "Alice"
String second = names.get(1);  // "Bob"

// Size (like array.length)
int count = names.size();  // 3

// Remove elements
names.remove(1);  // Remove "Bob" -> [Alice, Charlie]
names.remove("Alice");  // Remove by value -> [Charlie]

// Check if contains
boolean hasAlice = names.contains("Alice");  // false

// Clear all elements
names.clear();  // []

// Check if empty
boolean empty = names.isEmpty();  // true
```

### Looping Over ArrayList

```java
ArrayList<Double> positions = new ArrayList<>();
positions.add(45.0);
positions.add(90.0);
positions.add(180.0);

// Enhanced for loop (most common)
for (Double position : positions) {
    System.out.println(position);
}

// Regular for loop with index
for (int i = 0; i < positions.size(); i++) {
    System.out.println(positions.get(i));
}
```

### Real Robot Example

```java title="GyroIOPigeon.java (simplified)" showLineNumbers
import java.util.ArrayList;

public class GyroIOPigeon implements GyroIO {
    private ArrayList<Double> yawPositions = new ArrayList<>();

    @Override
    public void updateInputs(GyroIOInputs inputs) {
        // Clear previous data
        yawPositions.clear();

        // Read new samples from hardware
        pigeon.getYaw().getValueAsDouble();
        // ... more samples

        // Add to list
        yawPositions.add(yaw);
    }
}
```

---

## HashMap: Key-Value Storage

**HashMap** stores pairs of data: a key and a value. Like a dictionary where you look up a definition by a word.

### Creating a HashMap

```java
import java.util.HashMap;

// Map from String keys to Integer values
HashMap<String, Integer> ages = new HashMap<>();

// Map from enum keys to Command values
HashMap<MechanismState, Command> stateCommands = new HashMap<>();
```

### HashMap Methods

```java
HashMap<String, Integer> scores = new HashMap<>();

// Put key-value pairs
scores.put("Alice", 95);
scores.put("Bob", 87);
scores.put("Charlie", 92);

// Get values by key
int aliceScore = scores.get("Alice");  // 95

// Check if key exists
boolean hasBob = scores.containsKey("Bob");  // true

// Get with default value if key doesn't exist
int daveScore = scores.getOrDefault("Dave", 0);  // 0 (not found)

// Remove a key
scores.remove("Bob");

// Size
int count = scores.size();  // 2 (Alice and Charlie remain)
```

### Looping Over HashMap

```java
HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alice", 95);
scores.put("Bob", 87);

// Loop over keys
for (String name : scores.keySet()) {
    System.out.println(name);
}

// Loop over values
for (Integer score : scores.values()) {
    System.out.println(score);
}

// Loop over entries (key-value pairs)
for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}
```

### Real Robot Example

```java title="Superstructure.java (simplified)" showLineNumbers
import java.util.HashMap;

public class Superstructure {
    private HashMap<MechanismState, Command> stateMap = new HashMap<>();

    public Superstructure() {
        // Map states to commands
        stateMap.put(MechanismState.IDLE, Commands.none());
        stateMap.put(MechanismState.INTAKING, intakeCommand());
        stateMap.put(MechanismState.SHOOTING, shootCommand());
    }

    public void requestState(MechanismState state) {
        Command command = stateMap.getOrDefault(state, Commands.none());
        command.schedule();
    }
}
```

---

## Queue: First-In-First-Out

**Queue** stores elements in the order they're added, and removes them in the same order (like a line at a store).

### Creating a Queue

```java
import java.util.Queue;
import java.util.ArrayDeque;

Queue<Double> samples = new ArrayDeque<>();
```

### Queue Methods

```java
Queue<String> line = new ArrayDeque<>();

// Add to end of queue
line.add("Alice");
line.add("Bob");
line.add("Charlie");

// Peek at front (doesn't remove)
String first = line.peek();  // "Alice"

// Remove from front
String served = line.poll();  // "Alice" (removed)
served = line.poll();         // "Bob" (removed)

// Size
int remaining = line.size();  // 1 (only Charlie)

// Check if empty
boolean empty = line.isEmpty();  // false
```

### Real Robot Example

```java title="GyroIOPigeon.java (excerpt)" showLineNumbers
import java.util.Queue;
import java.util.concurrent.ArrayBlockingQueue;

public class GyroIOPigeon implements GyroIO {
    // Thread-safe queue for odometry data
    private final Queue<Double> yawPositionQueue = new ArrayBlockingQueue<>(20);

    @Override
    public void updateInputs(GyroIOInputs inputs) {
        // Add new samples to queue
        yawPositionQueue.offer(pigeon.getYaw().getValueAsDouble());

        // Get from queue (removes oldest)
        Double[] yawArray = yawPositionQueue.toArray(new Double[0]);
        // Process array...
    }
}
```

---

## When to Use Each Type

### Decision Tree

```
Do you need to store multiple values?
│
├─ Yes, and I know the exact number of items
│  └─ Use Array: `Type[] array = new Type[size]`
│
├─ Yes, and the number will change
│  │
│  ├─ Need to access by position (index)?
│  │  └─ Use ArrayList: `ArrayList<Type> list = new ArrayList<>()`
│  │
│  ├─ Need to look up by key?
│  │  └─ Use HashMap: `HashMap<KeyType, ValueType> map = new HashMap<>()`
│  │
│  └─ Need first-in-first-out order?
│     └─ Use Queue: `Queue<Type> queue = new ArrayDeque<>()`
│
└─ No, just one value
   └─ Use a simple variable: `Type variable`
```

### Common Use Cases in Robot Code

| Situation | Best Choice | Example |
|-----------|-------------|---------|
| 4 swerve modules | Array | `Module[] modules = new Module[4]` |
| Variable number of trajectory points | ArrayList | `ArrayList<Pose2d> points` |
| State machine transitions | HashMap | `HashMap<State, Command> map` |
| Odometry samples (threading) | Queue | `Queue<Double> samples` |
| Fixed sensor values | Array | `double[] sensorValues = new double[3]` |

---

## Practice Exercises

<details>
<summary>Exercise 1: Create and Use an Array (Easy)</summary>

Create an array of 5 motor speeds, set each to a different value, then print them all.

**Solution**:
```java
double[] speeds = {100.0, 200.0, 150.0, 175.0, 125.0};

for (double speed : speeds) {
    System.out.println("Speed: " + speed);
}
```

</details>

<details>
<summary>Exercise 2: Use ArrayList for Dynamic Data (Medium)</summary>

Create an ArrayList to store sensor readings. Add 5 readings, remove the first one, then print the remaining readings.

**Solution**:
```java
ArrayList<Double> readings = new ArrayList<>();

// Add readings
readings.add(1.5);
readings.add(2.3);
readings.add(1.8);
readings.add(2.1);
readings.add(1.9);

// Remove first
readings.remove(0);

// Print remaining
for (Double reading : readings) {
    System.out.println(reading);
}
```

</details>

<details>
<summary>Exercise 3: Create a State Map (Challenging)</summary>

Create a HashMap that maps robot states (Strings) to speeds (Doubles). Add 3 states, then retrieve the speed for a given state.

**Solution**:
```java
HashMap<String, Double> stateSpeed = new HashMap<>();

// Add state-speed pairs
stateSpeed.put("IDLE", 0.0);
stateSpeed.put("INTAKING", 50.0);
stateSpeed.put("SHOOTING", 100.0);

// Get speed for a state
double intakeSpeed = stateSpeed.getOrDefault("INTAKING", 0.0);
System.out.println("Intake speed: " + intakeSpeed);  // 50.0
```

</details>

---

## Key Takeaways

You now understand Java collections:

- ✅ **Arrays** - fixed-size, fast access by index
- ✅ **ArrayList** - dynamic size, can grow/shrink
- ✅ **HashMap** - key-value pairs for lookups
- ✅ **Queue** - first-in-first-out ordering
- ✅ **When to use each** type based on your needs
- ✅ **How robot code uses collections** for modules, states, and data

## What's Next?

- **[Module 09: Enums](../module-09-enums/)** - Learn about robot states and mechanism positions
- **[Module 10: Lambda Expressions](../module-10-lambdas/)** - Process collections with functional programming
- **Module 11: Generics** (coming soon) - Understanding type parameters in collections
- **Module 12: Streams** (coming soon) - Advanced collection processing
