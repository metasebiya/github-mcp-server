import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
// 1. Initialize the Server
const server = new McpServer({
    name: "github-unified-server",
    version: "1.0.0",
});
/**
 * TOOL: Search Repositories
 * Allows the AI to perform a "Search" action.
 */
server.tool("search-repos", "Search for GitHub repositories by keywords", { query: z.string().describe("Search term") }, async ({ query }) => {
    const res = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&per_page=3`, {
        headers: { "User-Agent": "mcp-server" }
    });
    const data = await res.json();
    return {
        content: [{ type: "text", text: JSON.stringify(data.items.map((i) => i.full_name)) }]
    };
});
/**
 * RESOURCE: File Reader
 * Provides a URI-based way to read a specific file (e.g. github://owner/repo/path).
 */
server.resource("github-file", new ResourceTemplate("github://{owner}/{repo}/{path}", { list: undefined }), async (uri, { owner, repo, path }) => {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
        headers: { "User-Agent": "mcp-server" }
    });
    const data = await res.json();
    const content = Buffer.from(data.content, 'base64').toString();
    return {
        contents: [{
                uri: uri.href,
                text: content,
                mimeType: "text/plain"
            }]
    };
});
/**
 * PROMPT: Repository Summary
 * A pre-defined workflow template for the AI.
 */
server.prompt("analyze-repo", "A template to help the AI summarize a repository", { repo: z.string().describe("The owner/repo name") }, (args) => ({
    messages: [{
            role: "user",
            content: {
                type: "text",
                text: `Please use the 'github-file' resource to read the README.md of ${args.repo} and provide a 3-bullet point technical summary.`
            }
        }]
}));
// 2. Main Entry Point
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("GitHub MCP Server running...");
}
main().catch(console.error);
//# sourceMappingURL=index.js.map