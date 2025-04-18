import dotenv from "dotenv"
dotenv.config()

export const DATABASE_URL = process.env.DATABASE_URL || "postgresql://postgres:mysecretpassword@localhost:5432/researchdb"

export const CACHE_EXPIRE_TIME = process.env.CACHE_EXPIRE_TIME || 100

export const PORT = process.env.PORT || 3001;

export const MCP_SERVER_URL = process.env.MCP_SERVER_URL || "http://localhost:3000/sse";

export const SQL_QUERY = {
  DB_SCHEMA: `
SELECT
  isc.table_schema AS schema_name,
  isc.table_name AS table_name,
  isc.column_name AS column_name,
  format_type(a.atttypid, a.atttypmod) AS data_type, -- Handles array types
  CASE
    WHEN pk.contype = 'p' THEN 'PRIMARY KEY'
    WHEN fk.contype = 'f' THEN 'FOREIGN KEY'
    ELSE ''
  END AS constraint_type
FROM
  information_schema.columns isc
LEFT JOIN
  pg_catalog.pg_namespace n ON isc.table_schema = n.nspname
LEFT JOIN
  pg_catalog.pg_class c ON isc.table_name = c.relname AND n.oid = c.relnamespace
LEFT JOIN
  pg_catalog.pg_attribute a ON c.oid = a.attrelid AND isc.column_name = a.attname
LEFT JOIN
  pg_catalog.pg_constraint pk ON c.oid = pk.conrelid AND a.attnum = ANY(pk.conkey) AND pk.contype = 'p'
LEFT JOIN
  pg_catalog.pg_constraint fk ON c.oid = fk.conrelid AND a.attnum = ANY(fk.conkey) AND fk.contype = 'f'
WHERE
  isc.table_schema = 'public'
ORDER BY
  isc.table_schema,
  isc.table_name,
  isc.ordinal_position;
`
}
