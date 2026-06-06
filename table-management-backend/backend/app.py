from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector
import os

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# ── DB config ────────────────────────────────────────────────────────────────
DB_CONFIG = {
    "host":     os.getenv("DB_HOST", "localhost"),
    "port":     int(os.getenv("DB_PORT", 3306)),
    "user":     os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", "pass123"),
    "database": os.getenv("DB_NAME", "table_management"),
}

# Original seed positions/statuses for reset
SEED_DATA = [
    (1,  'available'), (2,  'occupied'),  (3,  'available'), (4,  'reserved'),
    (5,  'available'), (6,  'cleaning'),  (7,  'occupied'),  (8,  'available'),
    (9,  'occupied'),  (10, 'reserved'),  (11, 'available'), (12, 'occupied'),
    (13, 'reserved'),  (14, 'occupied'),  (15, 'available'), (16, 'available'),
    (17, 'available'), (18, 'occupied'),  (19, 'cleaning'),  (20, 'available'),
    (21, 'reserved'),
]

def get_db():
    return mysql.connector.connect(**DB_CONFIG)


# ── snake_case → camelCase mapping ───────────────────────────────────────────
SNAKE_TO_CAMEL = {
    "table_number": "tableNumber",
    "table_type":   "tableType",
    "x_position":   "xPosition",
    "y_position":   "yPosition",
    "created_at":   "createdAt",
    "updated_at":   "updatedAt",
}

def row_to_dict(cursor, row):
    columns = [col[0] for col in cursor.description]
    result  = {}
    for col, val in zip(columns, row):
        key = SNAKE_TO_CAMEL.get(col, col)
        # Convert non-serialisable types
        if hasattr(val, 'isoformat'):
            val = val.isoformat()
        result[key] = val
    return result


# ── Routes ───────────────────────────────────────────────────────────────────

@app.get("/api/tables")
def get_tables():
    status    = request.args.get("status")
    capacity  = request.args.get("capacity")
    tableType = request.args.get("tableType")
    search    = request.args.get("search")

    query  = "SELECT * FROM tables WHERE 1=1"
    params = []

    if status and status != "all":
        query += " AND status = %s"
        params.append(status)
    if tableType and tableType != "all":
        query += " AND table_type = %s"
        params.append(tableType)
    if capacity and capacity != "all":
        if capacity == "6+":
            query += " AND capacity >= 6"
        else:
            query += " AND capacity = %s"
            params.append(int(capacity))
    if search:
        query += " AND table_number LIKE %s"
        params.append(f"%{search}%")

    conn = get_db()
    cur  = conn.cursor()
    cur.execute(query, params)
    rows = [row_to_dict(cur, r) for r in cur.fetchall()]
    cur.close()
    conn.close()
    return jsonify(rows)


@app.get("/api/tables/summary")
def occupancy_summary():
    conn = get_db()
    cur  = conn.cursor()
    cur.execute("SELECT status, COUNT(*) AS count FROM tables GROUP BY status")
    summary = {row[0]: row[1] for row in cur.fetchall()}
    cur.execute("SELECT COUNT(*) FROM tables")
    summary["total"] = cur.fetchone()[0]
    cur.close()
    conn.close()
    return jsonify(summary)


@app.get("/api/tables/<int:table_id>")
def get_table(table_id):
    conn = get_db()
    cur  = conn.cursor()
    cur.execute("SELECT * FROM tables WHERE id = %s", (table_id,))
    row = cur.fetchone()
    if not row:
        cur.close(); conn.close()
        return jsonify({"error": "Table not found"}), 404
    result = row_to_dict(cur, row)
    cur.close()
    conn.close()
    return jsonify(result)


@app.patch("/api/tables/<int:table_id>/status")
def update_status(table_id):
    body   = request.get_json(silent=True) or {}
    status = body.get("status")

    VALID = {"available", "occupied", "reserved", "cleaning"}
    if status not in VALID:
        return jsonify({"error": f"status must be one of {sorted(VALID)}"}), 400

    conn = get_db()
    cur  = conn.cursor()
    cur.execute("UPDATE tables SET status = %s WHERE id = %s", (status, table_id))
    conn.commit()
    if cur.rowcount == 0:
        cur.close(); conn.close()
        return jsonify({"error": "Table not found"}), 404

    cur.execute("SELECT * FROM tables WHERE id = %s", (table_id,))
    updated = row_to_dict(cur, cur.fetchone())
    cur.close()
    conn.close()
    return jsonify(updated)


@app.post("/api/tables/reset")
def reset_tables():
    """Restore all table statuses to the original seed values."""
    conn = get_db()
    cur  = conn.cursor()
    for table_id, status in SEED_DATA:
        cur.execute("UPDATE tables SET status = %s WHERE id = %s", (status, table_id))
    conn.commit()

    cur.execute("SELECT * FROM tables")
    rows = [row_to_dict(cur, r) for r in cur.fetchall()]
    cur.close()
    conn.close()
    return jsonify(rows)


@app.put("/api/tables/<int:table_id>")
def update_table(table_id):
    body = request.get_json(silent=True) or {}
    allowed = {"table_number", "capacity", "table_type", "section",
               "status", "x_position", "y_position", "notes", "shape"}
    updates = {k: v for k, v in body.items() if k in allowed}
    if not updates:
        return jsonify({"error": "No valid fields provided"}), 400

    set_clause = ", ".join(f"{k} = %s" for k in updates)
    values     = list(updates.values()) + [table_id]

    conn = get_db()
    cur  = conn.cursor()
    cur.execute(f"UPDATE tables SET {set_clause} WHERE id = %s", values)
    conn.commit()
    if cur.rowcount == 0:
        cur.close(); conn.close()
        return jsonify({"error": "Table not found"}), 404

    cur.execute("SELECT * FROM tables WHERE id = %s", (table_id,))
    updated = row_to_dict(cur, cur.fetchone())
    cur.close()
    conn.close()
    return jsonify(updated)


if __name__ == "__main__":
    app.run(debug=True, port=5000)