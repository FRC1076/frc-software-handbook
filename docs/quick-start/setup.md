---
sidebar_position: 2
---

# 1. Setup

Before we can start learning Java, we need to set up your development environment. For FRC programming, we'll use the **WPILib Suite** which includes everything you need in one installation!

## What You'll Install

**WPILib Suite 2025** - This includes everything you need:
- ✅ Java Development Kit (JDK) 17
- ✅ VS Code customized for FRC development
- ✅ WPILib framework and tools
- ✅ Vendor libraries (CTRE, REV, etc.)
- ✅ Simulation tools
- ✅ All necessary Java extensions

:::tip One Installation Does It All
Instead of installing Java and VS Code separately, the WPILib installer sets up everything you need for FRC programming in one go!
:::

## Step 1: Install WPILib Suite

### Download the Installer

Visit the [WPILib Releases page](https://github.com/wpilibsuite/allwpilib/releases) and download the **2025.3.2** installer for your operating system:

- **Windows**: `WPILib_Windows-2025.3.2.iso`
- **macOS**: `WPILib_macOS-2025.3.2.dmg`
- **Linux**: `WPILib_Linux-2025.3.2.tar.gz`

:::info Why This Version?
The 2025-Bebop robot code uses WPILib 2025.3.2, so we'll install the same version to ensure compatibility.
:::

### Run the Installer

**Windows**:
1. Mount the `.iso` file (double-click it)
2. Run `WPILibInstaller.exe`
3. Select "Install for this User" (recommended)
4. Choose installation location (default is fine)
5. Check "Download VS Code" option
6. Click "Execute Install"

**macOS**:
1. Open the `.dmg` file
2. Run the installer
3. Follow the prompts
4. The installer will download VS Code automatically

**Linux**:
1. Extract the `.tar.gz` file
2. Run the installer script
3. Follow the prompts

:::tip Detailed Instructions
For step-by-step screenshots and troubleshooting, see the official [WPILib Installation Guide](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-2/wpilib-setup.html).
:::

### What Gets Installed

The WPILib installer creates a folder (typically `~/wpilib/2025` on Mac/Linux or `C:\Users\Public\wpilib\2025` on Windows) containing:

- **WPILib VS Code** - Custom VS Code build with FRC extensions pre-configured
- **JDK 17** - Java compiler and runtime
- **WPILib Libraries** - Robot framework code
- **Gradle** - Build system
- **Tools** - Robot simulator, imaging tool, etc.

### Launch WPILib VS Code

After installation, launch **WPILib VS Code** (not regular VS Code!):

- **Windows**: Start menu → "FRC VS Code 2025"
- **macOS**: Applications → "FRC VS Code 2025"
- **Linux**: `~/wpilib/2025/vscode/bin/Code`

:::warning Use WPILib VS Code!
Make sure to always use the **WPILib VS Code** installed by the WPILib suite, not regular VS Code. The WPILib version has all the necessary extensions and configurations pre-installed.
:::

### Verify Installation

1. The WPILib icon should appear in the top-right corner (looks like a "W" in a hexagon)

2. Press **Ctrl+Shift+P** (Windows/Linux) or **Cmd+Shift+P** (macOS) to open the command palette

3. Type "WPILib" - you should see many WPILib commands available

4. Open a terminal (Terminal → New Terminal) and run:

```bash
java -version
```

You should see:

```
openjdk version "17.0.X" ...
```

If you see version 17, you're all set!

:::info Learn More About WPILib VS Code
Check out the [WPILib VS Code Overview](https://docs.wpilib.org/en/stable/docs/software/vscode-overview/index.html) to learn about all the features available.
:::

## Step 2: Verify Your Setup with Hello World

Let's write a simple Java program to make sure everything works!

### Create a Folder

Create a new folder on your computer called `java-practice`.

### Open in WPILib VS Code

1. Open **WPILib VS Code**
2. Click **File > Open Folder**
3. Select the `java-practice` folder you just created

### Create a Java File

1. In VS Code, click the **New File** icon (or press `Ctrl+N` / `Cmd+N`)
2. Save it as `HelloWorld.java` (capitalization matters!)

### Write Your First Java Program

Type this code exactly as shown:

```java title="HelloWorld.java"
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello from Java!");
    }
}
```

### Run the Program

1. Right-click anywhere in the editor
2. Select **Run Java**

You should see output in the terminal:

```
Hello from Java!
```

:::tip Success!
If you see "Hello from Java!" printed in the terminal, congratulations! Your Java development environment is working perfectly.
:::

## Step 3: Get the Robot Code

Now let's get the actual robot code we'll be learning from. There are two ways to do this:

### Option A: Clone Using VS Code GUI (Recommended for Beginners)

This method uses VS Code's built-in Git interface - no command line needed!

1. In WPILib VS Code, press **Ctrl+Shift+P** (Windows/Linux) or **Cmd+Shift+P** (macOS) to open the command palette

2. Type **"Git: Clone"** and select it from the list

3. Paste this URL when prompted:
   ```
   https://github.com/frc1076/2025-Bebop.git
   ```

4. Choose where to save the repository on your computer (your Documents folder is a good choice)

5. When asked "Would you like to open the cloned repository?", click **Open**

6. VS Code will open the robot project and may download additional dependencies (vendor libraries like CTRE Phoenix and REV). This is normal and may take a few minutes!

:::tip GUI Method is Easier!
This method is perfect if you're new to Git or prefer using menus instead of the command line. It does exactly the same thing as the command line method below.
:::

### Option B: Clone Using Command Line (Alternative)

If you prefer using the terminal:

1. Open a terminal in WPILib VS Code (Terminal > New Terminal)

2. Navigate to where you want to save the code (e.g., your Documents folder):
   ```bash
   cd ~/Documents    # macOS/Linux
   cd %USERPROFILE%\Documents    # Windows
   ```

3. Clone the repository:
   ```bash
   git clone https://github.com/frc1076/2025-Bebop.git
   cd 2025-Bebop
   ```

4. Open the folder in VS Code:
   - Click **File > Open Folder**
   - Navigate to the `2025-Bebop` folder you just cloned
   - Click **Select Folder**

### Option C: Download as ZIP (No Git Required)

If you don't have Git installed or prefer a simple download:

1. Visit [https://github.com/frc1076/2025-Bebop](https://github.com/frc1076/2025-Bebop)
2. Click the green **Code** button
3. Select **Download ZIP**
4. Extract the ZIP file to a folder
5. Open the extracted folder in WPILib VS Code (**File > Open Folder**)

:::warning ZIP Method Limitation
If you download as ZIP, you won't be able to use Git features (like pulling updates or creating branches). For learning purposes this is fine, but for team development, use one of the cloning methods.
:::

### Explore the Structure

You should see a project structure like this:

```
2025-Bebop/
├── src/
│   └── main/
│       └── java/
│           ├── frc/
│           │   └── robot/
│           └── lib/
├── build.gradle
├── vendordeps/
└── ...
```

The Java code lives in `src/main/java/`. This is where we'll spend most of our time!

:::tip Understanding the Structure
- `src/main/java/frc/robot/` - Main robot code (subsystems, commands, etc.)
- `src/main/java/lib/` - Team utility libraries
- `build.gradle` - Build configuration
- `vendordeps/` - Third-party library configurations (CTRE, REV, etc.)

Learn more about [project structure](https://docs.wpilib.org/en/stable/docs/software/vscode-overview/creating-robot-program.html) in the WPILib docs.
:::

## What's Next?

Great work! You now have:
- ✅ WPILib Suite 2025 installed
- ✅ WPILib VS Code configured for FRC development
- ✅ Java 17 verified and working
- ✅ Verified Java works with Hello World
- ✅ The 2025-Bebop robot code ready to explore

In the next section, we'll start learning **[Java Basics](./java-basics.md)** - variables, types, and operators - all using real examples from the robot code!

---

## Additional Resources

- **[WPILib Installation Guide](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-2/wpilib-setup.html)** - Official installation instructions with screenshots
- **[WPILib VS Code Overview](https://docs.wpilib.org/en/stable/docs/software/vscode-overview/index.html)** - Learn about the WPILib VS Code features
- **[Known Issues](https://docs.wpilib.org/en/stable/docs/yearly-overview/known-issues.html)** - Common installation problems and solutions
- **[Zero to Robot](https://docs.wpilib.org/en/stable/docs/zero-to-robot/introduction.html)** - Complete FRC software setup guide

:::tip Already Have Regular VS Code?
That's fine! You can have both regular VS Code and WPILib VS Code installed. Just make sure to use **WPILib VS Code** for robot programming. They're completely separate installations and won't interfere with each other.
:::
