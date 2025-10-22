import * as vscode from 'vscode';

export interface ExtensionConfig {
    allowedAdornmentCharacters: string[];
    ensureBlankLineBetweenIndentLevels: boolean;
}

const defaultConfig: ExtensionConfig = {
    allowedAdornmentCharacters: ['-', '*', '=', '#'],
    ensureBlankLineBetweenIndentLevels: true,
};

let testOverride: ExtensionConfig | undefined;

export function getExtensionConfig(): ExtensionConfig {
    if (testOverride) {
        return testOverride;
    }

    const configuration = vscode.workspace.getConfiguration('rstFix');

    const allowedAdornmentCharacters = configuration.get<string[]>(
        'allowedAdornmentCharacters',
        defaultConfig.allowedAdornmentCharacters
    );

    const ensureBlankLineBetweenIndentLevels = configuration.get<boolean>(
        'ensureBlankLineBetweenIndentLevels',
        defaultConfig.ensureBlankLineBetweenIndentLevels
    );

    return {
        allowedAdornmentCharacters,
        ensureBlankLineBetweenIndentLevels,
    };
}

export function setTestConfigOverride(config?: ExtensionConfig) {
    testOverride = config;
}

export function getDefaultConfig(): ExtensionConfig {
    return { ...defaultConfig };
}
