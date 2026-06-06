# Table Management — Backend

Flask + MySQL REST API for the Host Table Management frontend.

---

## Setup

### 1. Install Python dependencies
```bash
pip install -r requirements.txt
```

### 2. Create the database & seed data
```bash
mysql -u root -p < schema.sql
```

### 3. Configure environment variables (optional)
The app reads these env vars; defaults shown:
```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_USER=root
export DB_PASSWORD=yourpassword
export DB_NAME=table_management
```

### 4. Run the server
```bash
python app.py
```
Server starts on **http://localhost:5000**.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tables` | List all tables (supports filters) |
| GET | `/api/tables/:id` | Get a single table |
| PATCH | `/api/tables/:id/status` | Update table status |
| PUT | `/api/tables/:id` | Full table update |
| GET | `/api/tables/summary` | Occupancy counts by status |

### Query-string filters for `GET /api/tables`

| Param | Values | Example |
|-------|--------|---------|
| `status` | available, occupied, reserved, cleaning, all | `?status=available` |
| `tableType` | standard, vip, bar, patio, all | `?tableType=vip` |
| `capacity` | 2, 4, 6, 8, 6+, all | `?capacity=4` |
| `search` | partial table number | `?search=T0` |

### PATCH `/api/tables/:id/status`
```json
{ "status": "occupied" }
```

### PUT `/api/tables/:id` — allowed fields
```json
{
  "table_number": "T01",
  "capacity": 4,
  "table_type": "standard",
  "section": "indoor",
  "status": "available",
  "x_position": 60,
  "y_position": 80,
  "notes": "Near window",
  "shape": "circle"
}
```

---

## Connecting the Frontend

Replace mock data in `lib/mock-data.ts` and the `useState` in `app/page.tsx`
with real API calls. Example using `fetch`:

```ts
// lib/api.ts
const BASE = 'http://localhost:5000/api'

export async function fetchTables(filters = {}) {
  const params = new URLSearchParams(
    Object.entries(filters).filter(([, v]) => v && v !== 'all')
  )
  const res = await fetch(`${BASE}/tables?${params}`)
  return res.json()
}

export async function updateTableStatus(id: number, status: string) {
  const res = await fetch(`${BASE}/tables/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
  return res.json()
}

export async function fetchSummary() {
  const res = await fetch(`${BASE}/tables/summary`)
  return res.json()
}
```
