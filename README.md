# GitHub MCP Server

A Model Context Protocol (MCP) server that provides tools, resources, and prompts for interacting with GitHub.

## Features

This server exposes the following MCP primitives:

### Tools
- **`search-repos`**: Search for GitHub repositories by keywords.
  - **Input**: `query` (string) - The search term.
  - **Returns**: A list of repository full names matching the query.

### Resources
- **`github-file`**: Read the contents of a specific file from a GitHub repository.
  - **URI Pattern**: `github://{owner}/{repo}/{path}`
  - **Example**: `github://modelcontextprotocol/typescript-sdk/README.md`

### Prompts
- **`analyze-repo`**: A pre-defined workflow to summarize a repository.
  - **Input**: `repo` (string) - The `owner/repo` name.
  - **Action**: Reads the `README.md` of the specified repository and asks the AI to provide a 3-bullet point technical summary.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Installation

1. Clone the repository or navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```

## Building

The project is written in TypeScript and needs to be compiled before running.

```bash
npm run build
```

This will compile the TypeScript code in `index.ts` to JavaScript in the `build/` directory.

## Running

To run the server directly (e.g., for testing or debugging):

```bash
npm start
```

## Configuration

To use this server with an MCP client (like Claude Desktop or an IDE extension), add it to your MCP configuration file (e.g., `mcp_config.json` or `claude_desktop_config.json`).

```json
{
  "mcpServers": {
    "github-server": {
      "command": "node",
      "args": [
        "path/to/github-mcp-server/build/index.js"
      ]
    }
  }
}
```

Make sure to replace `path/to/github-mcp-server` with the actual absolute path to your project directory.

## Development

- **Index File**: `index.ts` contains the main server implementation.
- **Dependencies**: Uses `@modelcontextprotocol/sdk` for MCP communication and `zod` for schema validation.
