{
  "name": "lava-syntax-highlighter",
  "displayName": "Lava Syntax Highlighter",
  "description": "VS Code extension for custom syntax highlighting of .lava files (Lava language)",
  "version": "0.0.1",
  "publisher": "your-publisher-name",
  "engines": {
    "vscode": "^1.80.0"
  },
  "categories": ["Programming Languages"],
  "main": "./extension.js",
  "contributes": {
    "languages": [
      {
        "id": "lava",
        "aliases": ["Lava", "lava"],
        "extensions": [".lava"],
        "configuration": "./language-configuration.json"
      }
    ],
    "grammars": [
      {
        "language": "lava",
        "scopeName": "source.lava",
        "path": "./syntaxes/lava.tmLanguage.json"
      }
    ]
  },
  "activationEvents": [
    "onLanguage:lava"
  ],
  "scripts": {
    "vscode:prepublish": "npm run compile",
    "compile": "echo 'No compilation needed'"
  },
  "devDependencies": {}
}
