import * as vscode from 'vscode';
import { ExtensionConfig } from '../config';

export function buildBulletSpacingWorkspaceEdit(document: vscode.TextDocument, config: ExtensionConfig): vscode.WorkspaceEdit {
    const edit = new vscode.WorkspaceEdit();

    if (!config.ensureBlankLineBetweenIndentLevels) {
        return edit;
    }

    const text = document.getText();
    const lines = text.split('\n');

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

            if (i > 0) {
                for (let j = i - 1; j >= 0; j--) {
                    const prevLine = lines[j].trim();
                    if (prevLine) {
                        prevLineWasOrdered = /^\d+\.\s/.test(prevLine);
                        break;
                    }
                }
            }

            if ((prevLineWasBullet && indentLevel !== prevIndentLevel) ||
                (currentIsUnordered && prevLineWasOrdered && indentLevel > prevIndentLevel)) {
                if (i > 0 && lines[i - 1].trim() !== '') {
                    edit.insert(document.uri, new vscode.Position(i, 0), '\n');
                    lines.splice(i, 0, '');
                    prevIndentLevel = indentLevel;
                    prevLineWasBullet = true;
                    continue;
                }
            }

            prevIndentLevel = indentLevel;
            prevLineWasBullet = true;
        } else {
            if (trimmedLine) {
                prevLineWasBullet = false;
                prevIndentLevel = -1;
            }
        }
    }

    return edit;
}
