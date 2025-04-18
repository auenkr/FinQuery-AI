import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";
import { MCP_SERVER_URL } from "./config";

console.log("Server Running on", MCP_SERVER_URL);
const transport = new SSEClientTransport(new URL(MCP_SERVER_URL));

const client = new Client(
  {
    name: "example-client",
    version: "1.0.0"
  },
  {
    capabilities: {
      prompts: {},
      resources: {},
      tools: {}
    }
  }
);

await client.connect(transport);
console.log("Client connected to MCP server");


let toolResult = await client.callTool({
  name: "echo",
  arguments: {
    message: "Hello, world!"
  }
})
console.log(toolResult);

console.log("Testing Caching at MCP Server");

const query = "SELECT * FROM daily_records;";

let start = Date.now();
toolResult = await client.callTool({
  name: "run_sql_query",
  arguments: {
    sqlQuery: query
  }
})
let end = Date.now();
console.log("Time taken: ", end - start);
// console.log(toolResult);


console.log("Query from cache");
start = Date.now();
toolResult = await client.callTool({
  name: "run_sql_query",
  arguments: {
    sqlQuery: query
  }
})
end = Date.now();
console.log("Time taken(cache): ", end - start);

await client.close();
