import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
export async function runStdioTransport(server) {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Notion MCP server running on stdio');
}
