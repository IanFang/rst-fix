import * as vscode from 'vscode';
import { ExtensionConfig } from '../config';

export interface TitleBlock {
    startLine: number;
    titleLine: number;
    endLine: number;
    hasOverline: boolean;
}

export function buildHeaderWorkspaceEdit(document: vscode.TextDocument, config: ExtensionConfig): vscode.WorkspaceEdit {
    const text = document.getText();
    const lines = text.split('\n');
    const edit = new vscode.WorkspaceEdit();

    const titleBlocks = findTitleBlocks(lines, config.allowedAdornmentCharacters);

    for (const block of titleBlocks) {
        const titleText = lines[block.titleLine]?.trim() ?? '';
        const correctLength = titleText.length;

        if (correctLength === 0) {
            continue;
        }

        if (block.hasOverline) {
            const overline = lines[block.startLine] ?? '';
            const underline = lines[block.endLine] ?? '';
            const symbol = (underline[0] || overline[0]) ?? config.allowedAdornmentCharacters[0] ?? '-';

            if (overline.length !== correctLength || overline[0] !== symbol) {
                const correctLine = symbol.repeat(correctLength);
                const range = new vscode.Range(block.startLine, 0, block.startLine, overline.length);
                edit.replace(document.uri, range, correctLine);
            }

            if (underline.length !== correctLength || underline[0] !== symbol) {
                const correctLine = symbol.repeat(correctLength);
                const range = new vscode.Range(block.endLine, 0, block.endLine, underline.length);
                edit.replace(document.uri, range, correctLine);
            }
        } else {
            const underline = lines[block.endLine] ?? '';
            const symbol = underline[0] ?? config.allowedAdornmentCharacters[0] ?? '-';
            if (underline.length !== correctLength || underline[0] !== symbol) {
                const correctLine = symbol.repeat(correctLength);
                const range = new vscode.Range(block.endLine, 0, block.endLine, underline.length);
                edit.replace(document.uri, range, correctLine);
            }
        }
    }

    return edit;
}

export function findTitleBlocks(lines: string[], allowedChars: string[]): TitleBlock[] {
    const blocks: TitleBlock[] = [];

    try {
        for (let i = 0; i < lines.length; i++) {
            const currentLine = lines[i];

            if (!currentLine.trim()) {
                continue;
            }

            if (i < lines.length - 2 &&
                isHeaderLine(currentLine, allowedChars) &&
                isTitleLine(lines[i + 1], allowedChars) &&
                isHeaderLine(lines[i + 2], allowedChars)) {
                blocks.push({
                    startLine: i,
                    titleLine: i + 1,
                    endLine: i + 2,
                    hasOverline: true,
                });
                i += 2;
                continue;
            }

            if (i < lines.length - 1 &&
                isTitleLine(currentLine, allowedChars) &&
                isHeaderLine(lines[i + 1], allowedChars)) {
                blocks.push({
                    startLine: i,
                    titleLine: i,
                    endLine: i + 1,
                    hasOverline: false,
                });
                i += 1;
            }
        }
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error in findTitleBlocks:', message);
    }

    return blocks;
}

export function isHeaderLine(line: string, allowedChars: string[]): boolean {
    try {
        if (!line?.trim()) {
            return false;
        }
        const char = line[0];
        const trimmed = line.trim();
        return allowedChars.includes(char) &&
               trimmed.length > 0 &&
               trimmed.split('').every(c => c === char);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error in isHeaderLine:', message);
        return false;
    }
}

export function isTitleLine(line: string, allowedChars: string[]): boolean {
    try {
        const trimmed = line?.trim() ?? '';
        if (trimmed.length === 0) {
            return false;
        }
        return !isHeaderLine(line, allowedChars);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error in isTitleLine:', message);
        return false;
    }
}
