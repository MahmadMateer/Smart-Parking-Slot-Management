# Smart Parking Slot Management - Backend

A starter REST API built with Python Flask and SQLite.

## Requirements
- Python 3.10+
- pip

## Run on Windows (PowerShell or VS Code terminal)

```powershell
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The API runs at `http://127.0.0.1:5000`. The SQLite database is created automatically and 12 demo slots are inserted on first run.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API welcome |
| GET | `/api/health` | Check server |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/slots` | List all slots |
| GET | `/api/slots?status=AVAILABLE` | Filter slots |
| POST | `/api/slots` | Add a slot |
| POST | `/api/bookings` | Book a slot |
| GET | `/api/bookings` | List bookings |
| GET | `/api/bookings?userId=1` | List a user's bookings |
| PATCH | `/api/bookings/1/cancel` | Cancel booking |
| GET | `/api/dashboard` | Slot summary |

### Example request bodies

Register (`POST /api/auth/register`):
```json
{"name":"Demo User","email":"demo@example.com","password":"secret123"}
```

Login (`POST /api/auth/login`):
```json
{"email":"demo@example.com","password":"secret123"}
```

Add slot (`POST /api/slots`):
```json
{"slotNumber":"C01","vehicleType":"CAR"}
```

Book slot (`POST /api/bookings`):
```json
{"userId":1,"slotId":1,"vehicleNumber":"KA01AB1234"}
```

Cancel booking (`PATCH /api/bookings/1/cancel`): no body required.

## Important integration note
This is a runnable starter backend using its own SQLite database. It is not yet connected to a teammate's database or frontend. Before final integration, agree on endpoint names, JSON field names, and database schema with the database and frontend teammates. Login is a simple demo login and does not issue production authentication tokens. Do not deploy this as a production system without adding proper authorization, validation, migrations, and security controls.
