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

export async function activate(context: vscode.ExtensionContext) {
    try {
        console.log('RST title extension is now active');

        const disposable = vscode.commands.registerCommand(
            'rst-title.correctHeaders', 
            async () => await correctHeaders()
        );

        context.subscriptions.push(disposable);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        console.error('Error activating extension:', errorMessage);
        throw error; // Re-throw to ensure VS Code knows activation failed
    }
}

export function deactivate() {}