import express, { type Request, type Response } from "express";
import { PORT } from "./config";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { mcpServer } from "./mcp";
import dbClient from "./db";

// HTTP + SSE MCP Server
const app = express();

const transports: { [sessionId: string]: SSEServerTransport } = {};

app.get("/sse", async (_: Request, res: Response) => {
  const transport = new SSEServerTransport('/messages', res);
  transports[transport.sessionId] = transport;
  res.on("close", () => {
    delete transports[transport.sessionId];
  });
  await mcpServer.connect(transport);
});

app.post("/messages", async (req: Request, res: Response) => {
  const sessionId = req.query.sessionId as string;
  const transport = transports[sessionId];
  if (transport) {
    await transport.handlePostMessage(req, res);
  } else {
    res.status(400).send('No transport found for sessionId');
  }
});

app.get("/all", async (req: Request, res: Response) => {
  const result = dbClient.query("Select count(*) from daily_records;");
  res.json(result);
})

app.listen(PORT, () => {
  console.log("MCP Server running at port", PORT);
});
