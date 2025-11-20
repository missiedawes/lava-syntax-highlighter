# Lava Syntax Highlighter

This VS Code extension provides custom syntax highlighting for `.lava` files (Lava language).

## Features
- Block comments (`/- ... -/`) can be styled green with the included theme

## Usage
1. Install the extension in VS Code ("Extensions: Install from VSIX").
2. Open any `.lava` file to see syntax highlighting. Make sure the selected language is Lava, not Liquid.

## Development
- `lava.tmLanguage.json` defines syntax highlighting rules. It tells VS Code how to recognize keywords, comments, strings, etc., and assigns scopes for coloring.

- `language-configuration.json` sets language behaviors, like comment styles, bracket matching, auto-closing pairs, and indentation rules. It does not affect syntax coloring.
