import * as assert from 'assert';
import * as vscode from 'vscode';

suite('RST Title Extension Tests', () => {
    vscode.window.showInformationMessage('Start RST Title extension tests.');


    
    async function testCorrection(input: string, expectedOutput: string): Promise<void> {

        const doc = await vscode.workspace.openTextDocument({ content: input, language: 'restructuredtext' });
        const editor = await vscode.window.showTextDocument(doc);
        await vscode.commands.executeCommand('rst-title.correctHeaders');

        await new Promise(resolve => setTimeout(resolve, 100));  // Wait for the command to finish

        assert.strictEqual(editor.document.getText(), expectedOutput);
    }

    test('Correct underline', async () => {
        const input = `Title\n---`;
        const expectedOutput = `Title\n-----`;
        await testCorrection(input, expectedOutput);
    });

    test('Incorrect underline length (too long)', async () => {
        const input = `Title\n------`;
        const expectedOutput = `Title\n-----`;
        await testCorrection(input, expectedOutput);
    });

    test('Correct overline and underline', async () => {
        const input = `*****\nTitle\n*****`;
        const expectedOutput = `*****\nTitle\n*****`;
        await testCorrection(input, expectedOutput);
    });

    test('Incorrect overline length', async () => {
        const input = `***\nTitle\n*****`;
        const expectedOutput = `*****\nTitle\n*****`;
        await testCorrection(input, expectedOutput);
    });

    test('Incorrect underline character', async () => {
        const input = `Title\n====`;
        const expectedOutput = `Title\n=====`;
        await testCorrection(input, expectedOutput);
    });

    test('Multiple titles', async () => {
        const input = `Title1\n---\n\nTitle2\n======`;
        const expectedOutput = `Title1\n------\n\nTitle2\n======`;
        await testCorrection(input, expectedOutput);
    });
});
