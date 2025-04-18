export const GetTablesQuery = () => `
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public';
`;

export const GetTableSchemaQuery = (tableName: string) => `
SELECT
    column_name,
    data_type,
    CASE
        WHEN character_maximum_length IS NOT NULL THEN 'VARCHAR(' || character_maximum_length || ')'
        WHEN numeric_precision IS NOT NULL AND numeric_scale IS NOT NULL THEN 'NUMERIC(' || numeric_precision || ',' || numeric_scale || ')'
        WHEN numeric_precision IS NOT NULL THEN 'NUMERIC(' || numeric_precision || ')'
        WHEN datetime_precision IS NOT NULL THEN data_type || '(' || datetime_precision || ')'
        ELSE data_type
    END AS column_definition,
    CASE is_nullable
        WHEN 'YES' THEN 'NULL'
        ELSE 'NOT NULL'
    END AS nullable,
    column_default,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM information_schema.table_constraints tc
            JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
            WHERE tc.constraint_type = 'PRIMARY KEY'
              AND kcu.table_schema = current_schema() -- Or specify your schema
              AND kcu.table_name = 'your_table_name' -- Replace with your table name
              AND kcu.column_name = c.column_name
        ) THEN 'PRIMARY KEY'
        ELSE ''
    END AS primary_key,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM information_schema.table_constraints tc
            JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
            WHERE tc.constraint_type = 'UNIQUE'
              AND kcu.table_schema = current_schema() -- Or specify your schema
              AND kcu.table_name = 'your_table_name' -- Replace with your table name
              AND kcu.column_name = c.column_name
        ) AND NOT EXISTS ( -- Exclude primary keys which are also unique
            SELECT 1
            FROM information_schema.table_constraints tc
            JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
            WHERE tc.constraint_type = 'PRIMARY KEY'
              AND kcu.table_schema = current_schema() -- Or specify your schema
              AND kcu.table_name = 'your_table_name' -- Replace with your table name
              AND kcu.column_name = c.column_name
        ) THEN 'UNIQUE'
        ELSE ''
    END AS unique_constraint,
    (SELECT pg_catalog.col_description(oid, ordinal_position::int)
     FROM pg_catalog.pg_class pc
     WHERE pc.relname = c.table_name
    ) AS column_comment
FROM
    information_schema.columns c
WHERE
    table_schema = current_schema() -- Or specify your schema name like 'public'
    AND table_name = '${tableName}'
ORDER BY
    ordinal_position;
`

export const GetAllTableSchema = () => `
SELECT
    table_name,
    column_name,
    data_type,
    CASE
        WHEN character_maximum_length IS NOT NULL THEN 'VARCHAR(' || character_maximum_length || ')'
        WHEN numeric_precision IS NOT NULL AND numeric_scale IS NOT NULL THEN 'NUMERIC(' || numeric_precision || ',' || numeric_scale || ')'
        WHEN numeric_precision IS NOT NULL THEN 'NUMERIC(' || numeric_precision || ')'
        WHEN datetime_precision IS NOT NULL THEN data_type || '(' || datetime_precision || ')'
        ELSE data_type
    END AS column_definition,
    CASE is_nullable
        WHEN 'YES' THEN 'NULL'
        ELSE 'NOT NULL'
    END AS nullable,
    column_default,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM information_schema.table_constraints tc
            JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
            WHERE tc.constraint_type = 'PRIMARY KEY'
              AND kcu.table_schema = current_schema() -- Or specify your schema
              AND kcu.table_name = c.table_name
              AND kcu.column_name = c.column_name
        ) THEN 'PRIMARY KEY'
        ELSE ''
    END AS primary_key,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM information_schema.table_constraints tc
            JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
            WHERE tc.constraint_type = 'UNIQUE'
              AND kcu.table_schema = current_schema() -- Or specify your schema
              AND kcu.table_name = c.table_name
              AND kcu.column_name = c.column_name
        ) AND NOT EXISTS ( -- Exclude primary keys which are also unique
            SELECT 1
            FROM information_schema.table_constraints tc
            JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
            WHERE tc.constraint_type = 'PRIMARY KEY'
              AND kcu.table_schema = current_schema() -- Or specify your schema
              AND kcu.table_name = c.table_name
              AND kcu.column_name = c.column_name
        ) THEN 'UNIQUE'
        ELSE ''
    END AS unique_constraint,
    (SELECT pg_catalog.col_description(oid, ordinal_position::int)
     FROM pg_catalog.pg_class pc
     WHERE pc.relname = c.table_name
    ) AS column_comment
FROM
    information_schema.columns c
WHERE
    table_schema = current_schema() -- Or specify your schema name like 'public'
ORDER BY
    table_name,
    ordinal_position;
`;
