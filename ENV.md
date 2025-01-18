# Development Environment Setup for macOS

Follow these steps to set up the development environment for the rst-title VS Code extension on macOS:

1. **Install Node.js and npm:**
   - Open your terminal.
   - You can install Node.js and npm using Homebrew:
     ```bash
     brew install node
     ```
   - Alternatively, you can download the installer from the official Node.js website: [https://nodejs.org/](https://nodejs.org/)
   - Verify the installation by running the following commands in your terminal:
     ```bash
     node -v
     npm -v
     ```

2. **Install Visual Studio Code:**
   - Download and install Visual Studio Code from the official website: [https://code.visualstudio.com/](https://code.visualstudio.com/)

3. **Install the Yeoman and VS Code Extension Generator:**
   - Open your terminal.
   - Run the following command to install Yeoman and the VS Code extension generator globally:
     ```bash
     npm install -g yo generator-code
     ```

4. **Clone the Repository:**
   - If you haven't already, clone the extension's repository to your local machine.
   - Navigate to the project directory in your terminal:
     ```bash
     cd path/to/rst-title
     ```

5. **Install Dependencies:**
   - Run the following command to install the project's dependencies:
     ```bash
     npm install
     ```

6. **Open the Project in VS Code:**
   - Open Visual Studio Code.
   - Go to **File** > **Open Folder...** and select the `rst-title` directory.

7. **Run the Extension in Development:**
   - Press `F5` to start the extension in a new VS Code window with the extension loaded.
   - Alternatively, go to **Run** > **Start Debugging**.

## Debugging the Extension

1. **Set Breakpoints:** Open the `src/extension.ts` file and click in the gutter (the space between the line numbers and the code) next to the lines where you want to pause execution. This will add a red dot, indicating a breakpoint.

2. **Start Debugging:** Press `F5` or go to **Run** > **Start Debugging**. This will launch a new VS Code window with your extension running.

3. **Execute the Command:** In the new VS Code window, open a reStructuredText file. Then, execute the command you defined (in this case, "Correct RST Headers"). You can do this by pressing `Cmd + Shift + P` (or `Ctrl + Shift + P` on Windows/Linux) to open the Command Palette, and then typing "Correct RST Headers".

4. **Step Through the Code:** When the execution reaches your breakpoint, it will pause. You can then use the debugging controls at the top of the window to step through your code:
   - **Continue (F5):** Resumes execution until the next breakpoint.
   - **Step Over (F10):** Executes the current line and moves to the next line.
   - **Step Into (F11):** If the current line is a function call, it will step into that function.
   - **Step Out (Shift + F11):** Steps out of the current function.
   - **Restart (Ctrl + Shift + F5):** Restarts the debugging session.
   - **Stop (Shift + F5):** Stops the debugging session.

5. **Inspect Variables:** While paused at a breakpoint, you can inspect the values of variables in the "Variables" panel on the left side of the window. You can also hover over variables in the editor to see their values.

## Making Changes and Testing

- Modify the code in the `src/extension.ts` file.
- To test your changes, reload the VS Code window (`Cmd + R` on macOS) or stop and start the debugger again (`F5`).

## Building and Packaging the Extension

- To create a `.vsix` package for distribution, run the following command in the terminal:
  ```bash
  vsce package
  ```
  - Make sure you have the `vsce` tool installed (`npm install -g vsce`).

This completes the setup of the development environment for the rst-title VS Code extension.