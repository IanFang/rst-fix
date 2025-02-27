# RST Fix

A Visual Studio Code extension that helps correct common formatting issues in
ReStructuredText (RST) documents. This extension provides tools to
automatically fix header formatting and bullet point spacing.

## Features

This extension adds commands to fix common RST formatting issues directly from
your editor:

### Header Formatting
* Right-click in any RST file to access the "Fix RST Headers" command
* Available in the Command Palette under "RST: Fix RST Headers"
* Automatically fixes header underline/overline lengths to match title text

### Bullet Point Spacing
* Right-click in any RST file to access the "Fix RST Bullet Spacing" command
* Available in the Command Palette under "RST: Fix RST Bullet Spacing"
* Automatically adds required blank lines between bullet points of different
  indentation levels
* Example:
  ```rst
  Before:
  1. First level
     - Bullet with no spacing
     - Another bullet

  After:
  1. First level

     - Bullet with proper spacing
     - Another bullet
  ```

## Requirements

* Visual Studio Code version 1.96.0 or higher
* Documents must be identified as ReStructuredText files

## Usage

1. Open any .rst file in VS Code
2. Access the header correction feature in one of two ways:
   * Right-click and select "Fix RST Headers" from the context menu
   * Open the Command Palette (Ctrl+Shift+P / Cmd+Shift+P) and search for "Fix
     RST Headers"
3. Access the bullet spacing correction feature in one of two ways:
   * Right-click and select "Fix RST Bullet Spacing" from the context menu
   * Open the Command Palette (Ctrl+Shift+P / Cmd+Shift+P) and search for "Fix
     RST Bullet Spacing"

## Testing the Extension

You can test the extension by creating an RST file with the following content:

```rst
Test Document
==========

Header Testing
-----------
This section tests header formatting.

Bullet Point Testing
----------------
Here's a list without proper spacing:

1. First level
   - Point one without spacing
   - Point two
2. Second level
   - Another point without spacing

After fixing, it should look like:

1. First level

   - Point one with proper spacing
   - Point two

2. Second level

   - Another point with proper spacing
```

Save this as `test.rst` and try both commands:

1. For header fixes:
   - Notice the title underlines have incorrect lengths
   - Run "Fix RST Headers" command
   - The underlines will be adjusted to match the text length

2. For bullet point fixes:
   - Notice there are no blank lines between different indentation levels
   - Run "Fix RST Bullet Spacing" command
   - Blank lines will be added between parent and child bullet points

## Known Issues

No known issues at this time. If you encounter any problems, please report them
on our issue tracker.

## Release Notes

### 0.0.2

* Project renamed from rst-title to rst-fix to better reflect broader
  functionality
* Added new bullet point spacing correction feature that adds blank lines
  between different indentation levels
* Updated context menu and command palette with new commands

### 0.0.1

* Initial release
* Basic header correction functionality
* Context menu integration for RST files
* Command palette support

---

## Development

### Installing from Source

1. Clone or download this repository
2. Open the project folder in VS Code
3. Install dependencies:
   ```bash
   npm install
   ```
4. Press F5 or choose "Debug > Start Debugging" to:
   - Compile the extension
   - Launch a new VS Code window with the extension loaded
   - Any changes you make will be reloaded automatically

### Testing the Extension During Development

1. In the Extension Development Host window (the new VS Code window that
   opens):
   - Create a new file with .rst extension
   - Save it as `test.rst`
   - Copy the test content from the Testing section above
   - Try both commands:
     * Right-click and select "Fix RST Headers" or "Fix RST Bullet Spacing"
     * Or use the Command Palette (Ctrl+Shift+P / Cmd+Shift+P)

2. Make changes to the extension:
   - Edit the code in the original VS Code window
   - The extension will automatically reload in the development window
   - Test your changes with the test file

### Building the Extension

To build a VSIX package for manual installation:

```bash
npm install -g @vscode/vsce
vsce package
```

This will create a .vsix file that you can install in VS Code by:
1. Opening VS Code
2. Going to the Extensions view (Ctrl+Shift+X / Cmd+Shift+X)
3. Clicking the ... menu at the top
4. Selecting "Install from VSIX..."
5. Choosing the .vsix file you created

## Contributing

Contributions are welcome! Feel free to submit pull requests or open issues to
improve the extension.

**Enjoy writing better RST documents!**
