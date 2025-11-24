---
sidebar_position: 8
---

# 7. What's Next?

## Congratulations! 🎉

You've learned enough Java to read and understand robot code! Let's celebrate what you've accomplished:

### What You Can Do Now

You can now:
- ✅ **Read robot code** - Open any file and understand the structure
- ✅ **Follow code organization** - Navigate packages and understand architecture
- ✅ **Recognize patterns** - Spot the IO pattern, constructors, getters/setters
- ✅ **Make simple changes** - Modify constants, parameters, and simple logic
- ✅ **Ask better questions** - When stuck, you can identify specific concepts
- ✅ **Learn robot concepts** - You have the Java foundation needed!

:::success You Did It!
You went from knowing nothing about Java to reading actual FRC robot code. That's an incredible achievement! Many students spend weeks or months getting to this point.
:::

## Where Do You Go From Here?

You have three main paths forward. Choose based on your goals!

### Option 1: Start Learning Robot Concepts ⚡

**Best if**: You want to start contributing to robot code ASAP

You now have enough Java to learn FRC-specific concepts:
- WPILib framework and robot lifecycle
- Command-based programming
- Subsystem architecture
- Motor controllers and sensors
- Autonomous routines
- Swerve drive kinematics

**Next Steps**:
1. Complete WPILib's [Zero to Robot](https://docs.wpilib.org/en/stable/docs/zero-to-robot/introduction.html) tutorial
2. Work through [Command-Based Programming](https://docs.wpilib.org/en/stable/docs/software/commandbased/index.html) guide
3. Read [What is Command-Based Programming?](https://docs.wpilib.org/en/stable/docs/software/commandbased/what-is-command-based.html) to understand the paradigm
4. Learn about [Subsystems](https://docs.wpilib.org/en/stable/docs/software/commandbased/subsystems.html) and [Commands](https://docs.wpilib.org/en/stable/docs/software/commandbased/commands.html)
5. Ask your team's experienced programmers for guided projects
6. Start with simple tasks like adjusting constants or adding dashboard displays

:::tip Recommended Approach
Most students choose this path! You can always come back to Deep Dive modules when you encounter Java concepts you don't understand.
:::

### Option 2: Deepen Your Java Knowledge 📚

**Best if**: You want to master Java before moving to robot concepts

Explore the Deep Dive modules to thoroughly understand Java:
- Gain professional-level Java skills
- Master concepts used in complex robot code
- Complete optional exercises and projects
- Build a strong programming foundation

**Next Steps**:
1. Start with **[high-priority modules](#high-priority-modules)** (below)
2. Work through modules that interest you
3. Complete optional exercises for practice
4. Build the sample projects

:::info Reference Material
The Deep Dive modules also serve as reference documentation. You can return to them any time you need to look something up!
:::

### Option 3: Both! 🚀

**Best if**: You're ambitious and have the time

Many successful students do both simultaneously:
- Learn robot concepts as your main focus
- Use Deep Dive modules as a reference when needed
- Deep dive into specific Java topics when they become relevant
- Build both robot skills and Java mastery together

**Example Weekly Plan**:
- **Monday-Wednesday**: Work on robot code with your team
- **Thursday**: Deep dive into one Java concept you encountered
- **Friday-Saturday**: Continue robot projects
- **Sunday**: Complete a practice exercise or mini-project

## High-Priority Modules

If you choose to deepen your Java knowledge, start with these modules. They cover concepts used frequently in robot code:

### Module 07: Interfaces 🔥

**Priority**: HIGHEST

**Why**: The IO pattern (which uses interfaces) is everywhere in modern FRC code.

**What You'll Learn**:
- How to design good interfaces
- Multiple interface implementation
- Interface vs abstract classes
- Default methods
- Why the IO pattern is so powerful

**Time**: 60-75 minutes

**Start here**: [Module 07: Interfaces](../deep-dive/module-07-interfaces/)

---

### Module 08: Arrays & Collections 🔥

**Priority**: HIGH

**Why**: Drive code uses arrays for swerve modules, sensor data is stored in collections.

**What You'll Learn**:
- Arrays vs ArrayList vs HashMap
- When to use each collection type
- Iterating over collections
- Array operations in swerve drive

**Time**: 45-60 minutes

**Start here**: [Module 08: Arrays & Collections](../deep-dive/module-08-arrays-collections/)

---

### Module 09: Enums 🔥

**Priority**: HIGH

**Why**: Robot states (arm positions, intake states, auto modes) use enums everywhere.

**What You'll Learn**:
- Creating enums with fields and constructors
- Enums in switch statements
- State machines with enums
- Why enums are better than constants

**Time**: 30-45 minutes

**Start here**: [Module 09: Enums](../deep-dive/module-09-enums/)

---

### Module 10: Lambda Expressions 🔥

**Priority**: HIGH

**Why**: Command factories use lambdas heavily. Understanding `() -> ...` syntax is essential.

**What You'll Learn**:
- Lambda syntax variations
- Functional interfaces (Supplier, Consumer, etc.)
- Method references (`::` syntax)
- Lambdas in command creation

**Time**: 45-60 minutes

**Start here**: [Module 10: Lambda Expressions](../deep-dive/module-10-lambdas/)

---

## Medium-Priority Modules

These are useful but not critical for basic robot programming:

- **Module 06: Inheritance** - Deep dive into extends, super, polymorphism
- **Module 10: Generics** - Understanding `<T>` type parameters in collections
- **Module 15: Design Patterns** - Singleton, factory, builder patterns

## Lower-Priority Modules

These cover advanced topics you'll rarely need:

- **Module 12: Streams** - Functional data processing (`.map()`, `.filter()`)
- **Module 16: Concurrency** - Threading for odometry (very advanced)
- **Module 17: Annotations** - Understanding `@Override`, `@AutoLog`, etc.

## Reference Section

The **[Reference](../reference/)** section is your quick-lookup guide:

### [File Index](../reference/file-index.md)
All files from the codebase, rated by complexity and organized by difficulty level.

### [Concept Index](../reference/concept-index.md)
"Where can I see X in the code?" - search by Java concept to find real examples in robot code.

:::tip Bookmark the Reference Section
When you want to find examples of specific concepts in real robot code, the Reference section has you covered. Use the File Index to browse by complexity, or Concept Index to search for specific Java concepts!
:::

## Guided Code Tours

Want to see how complete files work together? Check out the **[Guided Code Tours](../tours/)** section:

- **Tour 01**: Simple Subsystem (IndexSubsystem)
- **Tour 02**: IO Pattern Deep Dive
- **Tour 03**: State Machine (Superstructure)
- **Tour 04**: Swerve Drive System
- **Tour 05**: Complete Mechanism (Arm)

Each tour walks you through a complete system, explaining both Java concepts and how they work together.

## Practice Exercises (Optional)

If you learn by doing, check out the **[Practice](../practice/)** section:

- Exercises for each module (5-10 per module)
- Three hands-on projects
- Solutions provided (but try first!)
- Optional quizzes to test your knowledge

:::note No Pressure
Remember: All practice exercises and quizzes are **optional**. They're there if you want extra practice, but you can skip them entirely!
:::

## Tips for Continued Learning

### 1. Read Code Daily
Spend 15-30 minutes a day reading robot code. The more you read, the more patterns you'll recognize.

### 2. Make Small Changes
Start by modifying existing code:
- Change a constant
- Add a print statement
- Adjust a parameter

### 3. Ask Questions
When you don't understand something:
1. Try to identify the specific concept (class? method? interface?)
2. Look it up in the Reference section or Deep Dive modules
3. Ask a teammate or mentor for clarification
4. Search the concept + "java" online

### 4. Write Code
The only way to truly learn programming is by writing code:
- Complete the practice exercises
- Build small programs outside of robotics
- Contribute to your team's robot code

### 5. Use the Right Resources

**For Java**:
- This tutorial and Deep Dive modules
- [Oracle Java Tutorials](https://docs.oracle.com/javase/tutorial/)
- [Java Documentation](https://docs.oracle.com/en/java/javase/17/)

**For FRC**:
- [WPILib Documentation](https://docs.wpilib.org) - Official FRC programming docs
- [FRC Java API](https://github.wpilib.org/allwpilib/docs/release/java/index.html) - Complete WPILib Java reference
- [Command-Based Programming](https://docs.wpilib.org/en/stable/docs/software/commandbased/index.html) - Learn the command paradigm
- [Hardware APIs](https://docs.wpilib.org/en/stable/docs/software/hardware-apis/index.html) - Working with motors and sensors
- [Chief Delphi Forums](https://www.chiefdelphi.com) - Community Q&A
- Your team's experienced programmers

## Final Thoughts

You've completed the Quick Start track, which means you have the foundation to:
- **Read and understand** any Java file in the robot codebase
- **Recognize and identify** common Java patterns and structures
- **Make informed decisions** about what to learn next
- **Contribute meaningfully** to your team's software efforts

:::success You're a Programmer Now
Whether you realize it or not, you're now a Java programmer. You might not know everything, but you know enough to keep learning and contributing. The rest is just practice and building on this foundation.
:::

## Your Next Action

Pick one of these and do it today:

1. ⚡ **Robot Path**: Start the [WPILib Zero to Robot](https://docs.wpilib.org/en/stable/docs/zero-to-robot/introduction.html) tutorial
2. 📚 **Java Path**: Begin [Module 07: Interfaces](../deep-dive/module-07-interfaces/)
3. 🚀 **Hybrid Path**: Join a team programming session and refer to modules as needed
4. 📖 **Explorer Path**: Browse the [File Index](../reference/file-index.md) and read files rated "Beginner"

Whatever you choose, keep going! The hardest part (getting started) is behind you.

---

## Need Help?

- **Questions about the tutorial**: Open an issue on [GitHub](https://github.com/frc1076/frc-software-handbook)
- **FRC questions**: Ask on [Chief Delphi](https://www.chiefdelphi.com)
- **Team questions**: Talk to your team's programming mentors

Good luck, and have fun building amazing robots! 🤖✨
