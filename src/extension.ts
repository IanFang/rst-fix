import * as vscode from 'vscode';

const ALLOWED_CHARS = ['-', '*', '=', '#'];

interface TitleBlock {
    startLine: number;
    titleLine: number;
    endLine: number;
    hasOverline: boolean;
}

async function correctHeaders() {
    try {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('Please open a file to correct headers');
            return;
        }

        // Check if it's an RST file
        if (editor.document.languageId !== 'restructuredtext') {
            vscode.window.showInformationMessage('This command only works with RST files');
            return;
        }

        const document = editor.document;
        const text = document.getText();
        const lines = text.split('\n');
        const edit = new vscode.WorkspaceEdit();

        // Find all title blocks in the document
        const titleBlocks = findTitleBlocks(lines);

        // Process each title block
        for (const block of titleBlocks) {
            const titleText = lines[block.titleLine].trim();
            const correctLength = titleText.length;

            if (block.hasOverline) {
                // Handle overline
                const overline = lines[block.startLine];
                const underline = lines[block.endLine];
                const symbol = underline[0];  // Use underline symbol as the standard

                // Fix overline
                if (overline.length !== correctLength || overline[0] !== symbol) {
                    const correctLine = symbol.repeat(correctLength);
                    const range = new vscode.Range(block.startLine, 0, block.startLine, overline.length);
                    edit.replace(document.uri, range, correctLine);
                }

                // Fix underline
                if (underline.length !== correctLength) {
                    const correctLine = symbol.repeat(correctLength);
                    const range = new vscode.Range(block.endLine, 0, block.endLine, underline.length);
                    edit.replace(document.uri, range, correctLine);
                }
            } else {
                // Handle underline only
                const underline = lines[block.endLine];
                if (underline.length !== correctLength) {
                    const correctLine = underline[0].repeat(correctLength);
                    const range = new vscode.Range(block.endLine, 0, block.endLine, underline.length);
                    edit.replace(document.uri, range, correctLine);
                }
            }
        }

        const success = await vscode.workspace.applyEdit(edit);
        if (success) {
            vscode.window.showInformationMessage('Headers corrected successfully');
        }
        return success; // Return the result
    } catch (error) {
        console.error('Error in correctHeaders:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        vscode.window.showErrorMessage('Error correcting headers: ' + errorMessage);
        return false;
    }
}

function findTitleBlocks(lines: string[]): TitleBlock[] {
    const blocks: TitleBlock[] = [];

    try {
        for (let i = 0; i < lines.length; i++) {
            const currentLine = lines[i];

            // Skip empty lines
            if (!currentLine.trim()) {
                continue;
            }

            // Check for overline + title + underline pattern
            if (i < lines.length - 2 &&
                isHeaderLine(currentLine) &&
                isTitleLine(lines[i + 1]) &&
                isHeaderLine(lines[i + 2])) {

                blocks.push({
                    startLine: i,
                    titleLine: i + 1,
                    endLine: i + 2,
                    hasOverline: true
                });
                i += 2; // Skip processed lines
                continue;
            }

            // Check for title + underline pattern
            if (i < lines.length - 1 &&
                isTitleLine(currentLine) &&
                isHeaderLine(lines[i + 1])) {

                blocks.push({
                    startLine: i,
                    titleLine: i,
                    endLine: i + 1,
                    hasOverline: false
                });
                i += 1; // Skip processed line
            }
        }
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        console.error('Error in findTitleBlocks:', errorMessage);
    }

    return blocks;
}

function isHeaderLine(line: string): boolean {
    try {
        if (!line?.trim()) {
            return false;
        }
        const char = line[0];
        const trimmed = line.trim();
        return ALLOWED_CHARS.includes(char) &&
               trimmed.length > 0 &&
               trimmed.split('').every(c => c === char);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        console.error('Error in isHeaderLine:', errorMessage);
        return false;
    }
}

function isTitleLine(line: string): boolean {
    try {
        const trimmed = line?.trim() || '';
        return trimmed.length > 0 && !isHeaderLine(line);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        console.error('Error in isTitleLine:', errorMessage);
        return false;
    }
}

async function correctBulletSpacing() {
    try {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('Please open a file to correct bullet spacing');
            return;
        }

        // Check if it's an RST file
        if (editor.document.languageId !== 'restructuredtext') {
            vscode.window.showInformationMessage('This command only works with RST files');
            return;
        }

        const document = editor.document;
        const text = document.getText();
        const lines = text.split('\n');
        const edit = new vscode.WorkspaceEdit();

        let prevIndentLevel = -1;
        let prevLineWasBullet = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmedLine = line.trimStart();
            const indentLevel = line.length - trimmedLine.length;
            const isUnorderedList = /^[-+*]\s/.test(trimmedLine);
            const isOrderedList = /^\d+\.\s/.test(trimmedLine);

            if (isUnorderedList || isOrderedList) {
                const currentIsUnordered = isUnorderedList;
                let prevLineWasOrdered = false;

                // Check the previous non-empty line to see if it was an ordered list item
                if (i > 0) {
                    for (let j = i - 1; j >= 0; j--) {
                        const prevLine = lines[j].trim();
                        if (prevLine) {  // Found the previous non-empty line
                            prevLineWasOrdered = /^\d+\.\s/.test(prevLine);
                            break;
                        }
                    }
                }

                // If this is a bullet point with different indentation than previous
                // OR if this is an unordered list item nested under an ordered list item
                if ((prevLineWasBullet && indentLevel !== prevIndentLevel) ||
                    (currentIsUnordered && prevLineWasOrdered && indentLevel > prevIndentLevel)) {
                    // Check if there's no empty line before this bullet
                    if (i > 0 && lines[i - 1].trim() !== '') {
                        // Insert empty line before bullet point
                        edit.insert(document.uri, new vscode.Position(i, 0), '\n');
                    }
                }
                prevIndentLevel = indentLevel;
                prevLineWasBullet = true;
            } else {
                // Only reset if the line isn't empty
                if (trimmedLine) {
                    prevLineWasBullet = false;
                    prevIndentLevel = -1;
                }
            }
        }

        const success = await vscode.workspace.applyEdit(edit);
        if (success) {
            vscode.window.showInformationMessage('Bullet point spacing corrected successfully');
        }
        return success;
    } catch (error) {
        console.error('Error in correctBulletSpacing:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        vscode.window.showErrorMessage('Error correcting bullet spacing: ' + errorMessage);
        return false;
    }
}

export async function activate(context: vscode.ExtensionContext) {
    try {
        console.log('RST fixes extension is now active');

        const headerDisposable = vscode.commands.registerCommand(
            'rst-fix.correctHeaders',
            async () => await correctHeaders()
        );

        const spacingDisposable = vscode.commands.registerCommand(
            'rst-fix.correctBulletSpacing',
            async () => await correctBulletSpacing()
        );

        context.subscriptions.push(headerDisposable, spacingDisposable);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        console.error('Error activating extension:', errorMessage);
        throw error; // Re-throw to ensure VS Code knows activation failed
    }
}

export function deactivate() {}