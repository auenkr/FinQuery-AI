import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { executeSqlQuery } from "../utils/sql";
import { SQL_QUERY } from "../config";

const server = new McpServer({
  name: "MCP Server for Postgres and data analysis",
  version: "1.0.0",
})

// Echo Test Tool
server.tool(
  "echo",
  "Test tool to echo back the message. Only for testing do not run until exempliy asked by user",
  { message: z.string() },
  async ({ message }) => ({
    content: [{ type: "text", text: `Tool echo: ${message}` }]
  })
);

// Execute sql Query
server.tool(
  "run_sql_query",
  "run read only sql query in postgres db",
  {
    sqlQuery: z.string().describe("Only read only sql query")
  },
  async (params) => {
    try {
      const { sqlQuery } = params;
      console.log("Query: ", sqlQuery);
      let start = Date.now();
      const result = await executeSqlQuery(sqlQuery) as unknown as any;
      let end = Date.now();
      console.log("Time Taken for query execution", end - start);
      start = Date.now();
      const data = JSON.stringify(result.rows);
      end = Date.now();
      console.log("Time Taken for JSON.stringify", end - start);
      return {
        content: [{
          type: "text",
          text: data
        }],
        isError: false
      }
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Error executing SQL query: ${error.message}: ${JSON.stringify(error)}`
        }],
        isError: true
      }
    }
  }
)

// Get DB Schema
server.tool(
  "get_db_schema",
  "get database schema for connected database",
  {},
  async () => {
    try {
      const sqlQuery = SQL_QUERY.DB_SCHEMA;
      const result = await executeSqlQuery(sqlQuery) as unknown as any;
      return {
        content: [{
          type: "text",
          text: JSON.stringify(result.rows)
        }],
        isError: false
      }
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Error executing SQL query: ${error.message}: ${JSON.stringify(error)}`
        }],
        isError: true
      }
    }
  }
)

// Get Time
server.tool(
  "get_time",
  "get current time",
  {},
  async () => {
    const date = new Date();
    return {
      content: [{ type: "text", text: `${date.toISOString()}` }]
    };
  }
);

// Perform mathematical operations
server.tool(
  "math_calculation",
  "Perform mathematical operations using js eval",
  {
    expression: z.string().describe("Mathematical expression to evaluate")
  },
  async (params) => {
    const { expression } = params;
    try {
      const result = eval(expression);
      return {
        content: [{ type: "text", text: result.toString() }],
        isError: false
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Error evaluating expression: ${error.message}: ${JSON.stringify(error)}`
        }],
        isError: true
      };
    }
  }
)

export { server as mcpServer };
