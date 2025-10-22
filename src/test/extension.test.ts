import * as assert from 'assert';
import * as vscode from 'vscode';
import { getDefaultConfig, setTestConfigOverride } from '../config';
import { loadFixturePair } from './utils/fixtures';

suite('RST Title Extension Tests', () => {
    vscode.window.showInformationMessage('Start RST Title extension tests.');

    setup(() => {
        setTestConfigOverride(getDefaultConfig());
    });

    teardown(() => {
        setTestConfigOverride(undefined);
    });


    async function testCorrection(fixtureName: string): Promise<void> {

        const { before, after } = await loadFixturePair(`headers/${fixtureName}`);

        const doc = await vscode.workspace.openTextDocument({ content: before, language: 'restructuredtext' });
        const editor = await vscode.window.showTextDocument(doc);
        await vscode.commands.executeCommand('rst-fix.correctHeaders');

        await new Promise(resolve => setTimeout(resolve, 100));  // Wait for the command to finish

        assert.strictEqual(editor.document.getText(), after);
    }

    test('Correct underline', async () => {
        await testCorrection('correct-underline');
    });

    test('Incorrect underline length (too long)', async () => {
        await testCorrection('incorrect-underline-length');
    });

    test('Correct overline and underline', async () => {
        await testCorrection('correct-overline');
    });

    test('Incorrect overline length', async () => {
        await testCorrection('incorrect-overline-length');
    });

    test('Incorrect underline character', async () => {
        await testCorrection('incorrect-underline-character');
    });

    test('Multiple titles', async () => {
        await testCorrection('multiple-titles');
    });

    test('Honours configured adornment characters', async () => {
        const override = getDefaultConfig();
        override.allowedAdornmentCharacters = ['~'];
        setTestConfigOverride(override);

        await testCorrection('tilde-adornment');
    });
});

suite('RST Bullet Spacing Extension Tests', () => {
    vscode.window.showInformationMessage('Start RST Bullet Spacing extension tests.');

    setup(() => {
        setTestConfigOverride(getDefaultConfig());
    });

    teardown(() => {
        setTestConfigOverride(undefined);
    });

    async function testBulletSpacing(fixtureName: string): Promise<void> {
        const { before, after } = await loadFixturePair(`bullets/${fixtureName}`);
        const doc = await vscode.workspace.openTextDocument({ content: before, language: 'restructuredtext' });
        await vscode.window.showTextDocument(doc);
        await vscode.commands.executeCommand('rst-fix.correctBulletSpacing');

        await new Promise(resolve => setTimeout(resolve, 100));

        const actual = doc.getText();
        assert.strictEqual(actual, after);
    }

    test('Inserts blank line before nested unordered bullet', async () => {
        await testBulletSpacing('nested-unordered');
    });

    test('Handles unordered with nested ordered items and return to top level', async () => {
        await testBulletSpacing('unordered-with-ordered');
    });

    test('Respects configuration when spacing enforcement disabled', async () => {
        const override = getDefaultConfig();
        override.ensureBlankLineBetweenIndentLevels = false;
        setTestConfigOverride(override);

        const { before } = await loadFixturePair('bullets/nested-unordered');
        const doc = await vscode.workspace.openTextDocument({ content: before, language: 'restructuredtext' });
        await vscode.window.showTextDocument(doc);
        await vscode.commands.executeCommand('rst-fix.correctBulletSpacing');
        await new Promise(resolve => setTimeout(resolve, 100));

        assert.strictEqual(doc.getText(), before);
    });
});
