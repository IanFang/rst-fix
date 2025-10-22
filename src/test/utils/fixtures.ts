import * as path from 'path';
import { promises as fs } from 'fs';
import * as vscode from 'vscode';

export interface FixturePair {
    before: string;
    after: string;
}

let cachedFixturesRoot: string | undefined;

function getFixturesRoot(): string {
    if (cachedFixturesRoot) {
        return cachedFixturesRoot;
    }

    const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
    if (workspaceFolder) {
        cachedFixturesRoot = path.join(workspaceFolder, 'src', 'test', 'fixtures');
    } else {
        cachedFixturesRoot = path.join(__dirname, '../../../src/test/fixtures');
    }
    return cachedFixturesRoot;
}

export async function loadFixturePair(name: string): Promise<FixturePair> {
    const fixturesRoot = getFixturesRoot();
    const beforePath = path.join(fixturesRoot, `${name}.before.rst`);
    const afterPath = path.join(fixturesRoot, `${name}.after.rst`);

    const [before, after] = await Promise.all([
        fs.readFile(beforePath, 'utf8'),
        fs.readFile(afterPath, 'utf8'),
    ]);

    return { before, after };
}

export async function loadFixture(name: string): Promise<string> {
    const fixturesRoot = getFixturesRoot();
    const filePath = path.join(fixturesRoot, `${name}.rst`);
    return fs.readFile(filePath, 'utf8');
}
