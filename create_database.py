import sqlite3

DATABASE = "students.db"
SCHEMA_FILE = "database/schema.sql"

conn = sqlite3.connect(DATABASE)

with open(SCHEMA_FILE, "r") as file:
    schema = file.read()

conn.executescript(schema)

conn.commit()
conn.close()

print("Database Created Successfully")