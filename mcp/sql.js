import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import pgp from "pg-promise";
import { z } from "zod";

const server = new McpServer({
    name: "PostgreSQL Query Executor",
    version: "1.0.0"
});

const connection = pgp()("postgres://postgres:123456@localhost:5432/app");

server.tool("execute_query", "Execute a SELECT query on PostgreSQL database", {
    query: z.string().describe("SQL SELECT query to execute")
}, async ({ query }) => {
    // if (!query.toUpperCase().startsWith("SELECT")) throw new Error("Only SELECT are allowed");
    const result = await connection.query(query);
    return {
        content: [
            {
                type: "text",
                text: `Result: ${JSON.stringify(result, undefined, 2)}`
            }
        ]
    }
});

const transport = new StdioServerTransport();
server.connect(transport);
