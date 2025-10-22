import * as vscode from 'vscode';
import { getExtensionConfig } from './config';
import { buildHeaderWorkspaceEdit } from './lib/headers';
import { buildBulletSpacingWorkspaceEdit } from './lib/bullets';

async function correctHeaders() {
    try {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('Please open a file to correct headers');
            return;
        }

        if (editor.document.languageId !== 'restructuredtext') {
            vscode.window.showInformationMessage('This command only works with RST files');
            return;
        }

        const config = getExtensionConfig();
        const edit = buildHeaderWorkspaceEdit(editor.document, config);

        const success = await vscode.workspace.applyEdit(edit);
        if (success) {
            vscode.window.showInformationMessage('Headers corrected successfully');
        }
        return success;
    } catch (error) {
        console.error('Error in correctHeaders:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        vscode.window.showErrorMessage('Error correcting headers: ' + errorMessage);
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

        if (editor.document.languageId !== 'restructuredtext') {
            vscode.window.showInformationMessage('This command only works with RST files');
            return;
        }

        const config = getExtensionConfig();
        const edit = buildBulletSpacingWorkspaceEdit(editor.document, config);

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
        throw error;
    }
}

export function deactivate() {}
