import { MCP_SERVER_URL } from '@/config/index';
import { experimental_createMCPClient as createMCPClient } from 'ai';

export const mcpClient = await createMCPClient({
  transport: {
    type: "sse",
    url: `${MCP_SERVER_URL}`
  }
})
