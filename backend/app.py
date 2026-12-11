from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///smart_parking.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)
CORS(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

class ParkingSlot(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    slot_number = db.Column(db.String(20), unique=True, nullable=False)
    vehicle_type = db.Column(db.String(30), nullable=False, default="CAR")
    status = db.Column(db.String(20), nullable=False, default="AVAILABLE")

class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    slot_id = db.Column(db.Integer, db.ForeignKey("parking_slot.id"), nullable=False)
    vehicle_number = db.Column(db.String(20), nullable=False)
    booked_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    status = db.Column(db.String(20), nullable=False, default="ACTIVE")

    user = db.relationship("User")
    slot = db.relationship("ParkingSlot")

def error(message, status=400):
    return jsonify({"success": False, "message": message}), status

@app.get("/")
def home():
    return jsonify({
        "name": "Smart Parking Slot Management API",
        "status": "running",
        "endpoints": ["/api/health", "/api/auth/register", "/api/auth/login",
                      "/api/slots", "/api/bookings", "/api/dashboard"]
    })

@app.get("/api/health")
def health():
    return jsonify({"success": True, "message": "Backend is running"})

@app.post("/api/auth/register")
def register():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    if not name or not email or len(password) < 6:
        return error("Enter name, valid email and password (at least 6 characters).")
    if User.query.filter_by(email=email).first():
        return error("Email is already registered.", 409)
    user = User(name=name, email=email, password_hash=generate_password_hash(password))
    db.session.add(user)
    db.session.commit()
    return jsonify({"success": True, "message": "Registration successful",
                    "user": {"id": user.id, "name": user.name, "email": user.email}}), 201

@app.post("/api/auth/login")
def login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password_hash, password):
        return error("Invalid email or password.", 401)
    return jsonify({"success": True, "message": "Login successful",
                    "user": {"id": user.id, "name": user.name, "email": user.email}})

@app.get("/api/slots")
def get_slots():
    status = request.args.get("status")
    query = ParkingSlot.query
    if status:
        query = query.filter_by(status=status.upper())
    slots = query.order_by(ParkingSlot.slot_number).all()
    return jsonify({"success": True, "slots": [
        {"id": s.id, "slotNumber": s.slot_number, "vehicleType": s.vehicle_type, "status": s.status}
        for s in slots
    ]})

@app.post("/api/slots")
def create_slot():
    data = request.get_json(silent=True) or {}
    number = str(data.get("slotNumber", "")).strip().upper()
    vehicle_type = str(data.get("vehicleType", "CAR")).strip().upper()
    if not number:
        return error("slotNumber is required.")
    if vehicle_type not in {"CAR", "BIKE", "EV"}:
        return error("vehicleType must be CAR, BIKE or EV.")
    if ParkingSlot.query.filter_by(slot_number=number).first():
        return error("Slot number already exists.", 409)
    slot = ParkingSlot(slot_number=number, vehicle_type=vehicle_type)
    db.session.add(slot)
    db.session.commit()
    return jsonify({"success": True, "message": "Slot created", "slotId": slot.id}), 201

@app.post("/api/bookings")
def create_booking():
    data = request.get_json(silent=True) or {}
    try:
        user_id = int(data.get("userId"))
        slot_id = int(data.get("slotId"))
    except (TypeError, ValueError):
        return error("userId and slotId must be valid numbers.")
    vehicle_number = str(data.get("vehicleNumber", "")).strip().upper()
    if not vehicle_number:
        return error("vehicleNumber is required.")
    if not User.query.get(user_id):
        return error("User not found.", 404)
    slot = ParkingSlot.query.get(slot_id)
    if not slot:
        return error("Parking slot not found.", 404)
    if slot.status != "AVAILABLE":
        return error("This parking slot is not available.", 409)
    slot.status = "OCCUPIED"
    booking = Booking(user_id=user_id, slot_id=slot_id, vehicle_number=vehicle_number)
    db.session.add(booking)
    db.session.commit()
    return jsonify({"success": True, "message": "Parking slot booked",
                    "booking": {"id": booking.id, "slotId": slot.id,
                                "slotNumber": slot.slot_number, "vehicleNumber": vehicle_number,
                                "status": booking.status}}), 201

@app.get("/api/bookings")
def get_bookings():
    user_id = request.args.get("userId", type=int)
    query = Booking.query
    if user_id:
        query = query.filter_by(user_id=user_id)
    bookings = query.order_by(Booking.booked_at.desc()).all()
    return jsonify({"success": True, "bookings": [
        {"id": b.id, "userId": b.user_id, "slotId": b.slot_id,
         "slotNumber": b.slot.slot_number, "vehicleNumber": b.vehicle_number,
         "status": b.status, "bookedAt": b.booked_at.isoformat()}
        for b in bookings
    ]})

@app.patch("/api/bookings/<int:booking_id>/cancel")
def cancel_booking(booking_id):
    booking = db.session.get(Booking, booking_id)
    if not booking:
        return error("Booking not found.", 404)
    if booking.status != "ACTIVE":
        return error("Only active bookings can be cancelled.", 409)
    booking.status = "CANCELLED"
    booking.slot.status = "AVAILABLE"
    db.session.commit()
    return jsonify({"success": True, "message": "Booking cancelled; slot is available again."})

@app.get("/api/dashboard")
def dashboard():
    total = ParkingSlot.query.count()
    available = ParkingSlot.query.filter_by(status="AVAILABLE").count()
    occupied = ParkingSlot.query.filter_by(status="OCCUPIED").count()
    active_bookings = Booking.query.filter_by(status="ACTIVE").count()
    return jsonify({"success": True, "totalSlots": total, "availableSlots": available,
                    "occupiedSlots": occupied, "activeBookings": active_bookings})

def seed_slots():
    if ParkingSlot.query.count() == 0:
        for i in range(1, 6):
            db.session.add(ParkingSlot(slot_number=f"A{i:02}", vehicle_type="CAR"))
        for i in range(1, 6):
            db.session.add(ParkingSlot(slot_number=f"B{i:02}", vehicle_type="BIKE"))
        for i in range(1, 3):
            db.session.add(ParkingSlot(slot_number=f"E{i:02}", vehicle_type="EV"))
        db.session.commit()

with app.app_context():
    db.create_all()
    seed_slots()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
