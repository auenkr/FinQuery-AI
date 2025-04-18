// Configuration Variable
export const DATABASE_URL = process.env.DATABASE_URL || "postgresql://postgres:mysecretpassword@localhost:5432/research"

export const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || "Your Google Api Key"

export const CACHE_EXPIRE_TIME = process.env.CACHE_EXPIRE_TIME || 100

export const ROWS_LIMIT = parseInt(process.env.ROWS_LIMIT || "100")

export const MCP_SERVER_URL = process.env.MCP_SERVER_URL || "http://localhost:3001/sse"
