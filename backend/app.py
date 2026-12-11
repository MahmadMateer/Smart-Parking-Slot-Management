import os
from datetime import datetime, timezone, date
from functools import wraps

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from werkzeug.security import generate_password_hash, check_password_hash


# ==========================================
# INITIALIZE FLASK APPLICATION
# ==========================================

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///smart_parking.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

app.config["SECRET_KEY"] = os.environ.get(
    "SECRET_KEY", "change-this-development-secret"
)

db = SQLAlchemy(app)
CORS(app)

serializer = URLSafeTimedSerializer(app.config["SECRET_KEY"])

ADMIN_EMAIL = os.environ.get(
    "ADMIN_EMAIL", "admin@parkease.com"
).strip().lower()

ADMIN_PASSWORD = os.environ.get(
    "ADMIN_PASSWORD", "Admin@123"
)


# ==========================================
# DATABASE MODELS
# ==========================================

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

    phone = db.Column(db.String(20), nullable=True)
    city = db.Column(db.String(100), nullable=True)

    status = db.Column(
        db.String(20), nullable=False, default="ACTIVE"
    )


class ParkingSlot(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    slot_number = db.Column(
        db.String(20), unique=True, nullable=False
    )

    vehicle_type = db.Column(
        db.String(30), nullable=False, default="CAR"
    )

    status = db.Column(
        db.String(20), nullable=False, default="AVAILABLE"
    )


class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer, db.ForeignKey("user.id"), nullable=False
    )

    slot_id = db.Column(
        db.Integer, db.ForeignKey("parking_slot.id"), nullable=False
    )

    vehicle_number = db.Column(
        db.String(20), nullable=False
    )

    booked_at = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.now(timezone.utc)
    )

    status = db.Column(
        db.String(20), nullable=False, default="ACTIVE"
    )

    user = db.relationship("User")
    slot = db.relationship("ParkingSlot")


# ==========================================
# PAYMENT MODEL
# ==========================================

class Payment(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    transaction_id = db.Column(
        db.String(50), unique=True, nullable=False
    )

    booking_id = db.Column(
        db.Integer,
        db.ForeignKey("booking.id"),
        nullable=False
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("user.id"),
        nullable=False
    )

    amount = db.Column(
        db.Float, nullable=False
    )

    payment_method = db.Column(
        db.String(30), nullable=False
    )

    status = db.Column(
        db.String(20), nullable=False, default="SUCCESSFUL"
    )

    paid_at = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.now(timezone.utc)
    )

    booking = db.relationship("Booking")
    user = db.relationship("User")


# ==========================================
# RESPONSE HELPERS
# ==========================================

def error(message, status=400):
    return jsonify({
        "success": False,
        "message": message
    }), status


def user_to_dict(user):
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "phone": user.phone or "",
        "city": user.city or "",
        "status": user.status
    }


def payment_to_dict(payment):
    return {
        "id": payment.id,
        "transactionId": payment.transaction_id,
        "bookingId": f"BK{payment.booking_id:04d}",
        "bookingDatabaseId": payment.booking_id,
        "userId": payment.user_id,
        "customer": payment.user.name,
        "email": payment.user.email,
        "slotNumber": payment.booking.slot.slot_number,
        "location": payment.user.city or "Not specified",
        "date": payment.paid_at.isoformat(),
        "method": payment.payment_method,
        "amount": payment.amount,
        "status": payment.status
    }


# ==========================================
# ADMIN AUTHENTICATION
# ==========================================

def create_admin_token():
    return serializer.dumps({
        "role": "admin",
        "email": ADMIN_EMAIL
    }, salt="admin-auth")


def require_admin(function):

    @wraps(function)
    def decorated(*args, **kwargs):

        auth_header = request.headers.get("Authorization", "")

        if not auth_header.startswith("Bearer "):
            return error("Admin authentication required.", 401)

        token = auth_header.split(" ", 1)[1].strip()

        try:
            data = serializer.loads(
                token,
                salt="admin-auth",
                max_age=8 * 60 * 60
            )

        except SignatureExpired:
            return error("Admin session expired. Please log in again.", 401)

        except BadSignature:
            return error("Invalid admin authentication token.", 401)

        if data.get("role") != "admin":
            return error("Admin access required.", 403)

        return function(*args, **kwargs)

    return decorated


# ==========================================
# HOME API
# ==========================================

@app.get("/")
def home():
    return jsonify({
        "name": "Smart Parking Slot Management API",
        "status": "running",
        "endpoints": [
            "/api/health",
            "/api/auth/register",
            "/api/auth/login",
            "/api/admin/login",
            "/api/slots",
            "/api/bookings",
            "/api/payments",
            "/api/dashboard",
            "/api/admin/users",
            "/api/admin/users/stats",
            "/api/admin/users/<id>/status",
            "/api/admin/bookings",
            "/api/admin/bookings/<id>/status",
            "/api/admin/payments",
            "/api/admin/revenue"
        ]
    })


# ==========================================
# HEALTH CHECK
# ==========================================

@app.get("/api/health")
def health():
    return jsonify({
        "success": True,
        "message": "Backend is running"
    })


# ==========================================
# USER REGISTRATION
# ==========================================

@app.post("/api/auth/register")
def register():

    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or not email or len(password) < 6:
        return error(
            "Enter name, valid email and password (at least 6 characters)."
        )

    if User.query.filter_by(email=email).first():
        return error("Email is already registered.", 409)

    user = User(
        name=name,
        email=email,
        password_hash=generate_password_hash(password),
        phone=str(data.get("phone", "")).strip() or None,
        city=str(data.get("city", "")).strip() or None
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Registration successful",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }), 201


# ==========================================
# USER LOGIN
# ==========================================

@app.post("/api/auth/login")
def login():

    data = request.get_json(silent=True) or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(
        user.password_hash, password
    ):
        return error("Invalid email or password.", 401)

    if user.status != "ACTIVE":
        return error(
            "Your account is inactive. Contact the administrator.",
            403
        )

    return jsonify({
        "success": True,
        "message": "Login successful",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    })


# ==========================================
# ADMIN LOGIN
# ==========================================

@app.post("/api/admin/login")
def admin_login():

    data = request.get_json(silent=True) or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if email != ADMIN_EMAIL or password != ADMIN_PASSWORD:
        return error("Invalid administrator credentials.", 401)

    return jsonify({
        "success": True,
        "message": "Admin login successful",
        "token": create_admin_token(),
        "admin": {
            "name": "Administrator",
            "email": ADMIN_EMAIL,
            "role": "ADMIN"
        }
    })


# ==========================================
# GET PARKING SLOTS
# ==========================================

@app.get("/api/slots")
def get_slots():

    status = request.args.get("status")

    query = ParkingSlot.query

    if status:
        query = query.filter_by(status=status.upper())

    slots = query.order_by(
        ParkingSlot.slot_number
    ).all()

    return jsonify({
        "success": True,
        "slots": [
            {
                "id": s.id,
                "slotNumber": s.slot_number,
                "vehicleType": s.vehicle_type,
                "status": s.status
            }
            for s in slots
        ]
    })


# ==========================================
# CREATE PARKING SLOT
# ==========================================

@app.post("/api/slots")
def create_slot():

    data = request.get_json(silent=True) or {}

    number = str(
        data.get("slotNumber", "")
    ).strip().upper()

    vehicle_type = str(
        data.get("vehicleType", "CAR")
    ).strip().upper()

    if not number:
        return error("slotNumber is required.")

    if vehicle_type not in {"CAR", "BIKE", "EV"}:
        return error("vehicleType must be CAR, BIKE or EV.")

    if ParkingSlot.query.filter_by(
        slot_number=number
    ).first():
        return error("Slot number already exists.", 409)

    slot = ParkingSlot(
        slot_number=number,
        vehicle_type=vehicle_type
    )

    db.session.add(slot)
    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Slot created",
        "slotId": slot.id
    }), 201


# ==========================================
# CREATE BOOKING
# ==========================================

@app.post("/api/bookings")
def create_booking():

    data = request.get_json(silent=True) or {}

    try:
        user_id = int(data.get("userId"))
        slot_id = int(data.get("slotId"))

    except (TypeError, ValueError):
        return error("userId and slotId must be valid numbers.")

    vehicle_number = str(
        data.get("vehicleNumber", "")
    ).strip().upper()

    if not vehicle_number:
        return error("vehicleNumber is required.")

    user = db.session.get(User, user_id)

    if not user:
        return error("User not found.", 404)

    if user.status != "ACTIVE":
        return error("This user account is inactive.", 403)

    slot = db.session.get(ParkingSlot, slot_id)

    if not slot:
        return error("Parking slot not found.", 404)

    if slot.status != "AVAILABLE":
        return error("This parking slot is not available.", 409)

    slot.status = "OCCUPIED"

    booking = Booking(
        user_id=user_id,
        slot_id=slot_id,
        vehicle_number=vehicle_number
    )

    db.session.add(booking)
    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Parking slot booked",
        "booking": {
            "id": booking.id,
            "slotId": slot.id,
            "slotNumber": slot.slot_number,
            "vehicleNumber": vehicle_number,
            "status": booking.status
        }
    }), 201


# ==========================================
# GET USER BOOKINGS
# ==========================================

@app.get("/api/bookings")
def get_bookings():

    user_id = request.args.get("userId", type=int)

    if not user_id:
        return error("userId is required.", 400)

    bookings = Booking.query.filter_by(
        user_id=user_id
    ).order_by(
        Booking.booked_at.desc()
    ).all()

    return jsonify({
        "success": True,
        "bookings": [
            {
                "id": b.id,
                "userId": b.user_id,
                "slotId": b.slot_id,
                "slotNumber": b.slot.slot_number,
                "vehicleNumber": b.vehicle_number,
                "status": b.status,
                "bookedAt": b.booked_at.isoformat()
            }
            for b in bookings
        ]
    })


# ==========================================
# CANCEL USER BOOKING
# ==========================================

@app.patch("/api/bookings/<int:booking_id>/cancel")
def cancel_booking(booking_id):

    booking = db.session.get(Booking, booking_id)

    if not booking:
        return error("Booking not found.", 404)

    if booking.status != "ACTIVE":
        return error("Only active bookings can be cancelled.", 409)

    booking.status = "CANCELLED"

    other_active_booking = Booking.query.filter(
        Booking.slot_id == booking.slot_id,
        Booking.status == "ACTIVE",
        Booking.id != booking.id
    ).first()

    if not other_active_booking:
        booking.slot.status = "AVAILABLE"

    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Booking cancelled; slot is available again."
    })


# ==========================================
# CREATE DEMO PAYMENT
# ==========================================

@app.post("/api/payments")
def create_payment():

    data = request.get_json(silent=True) or {}

    try:
        user_id = int(data.get("userId"))
        booking_id = int(data.get("bookingId"))
        amount = float(data.get("amount"))

    except (TypeError, ValueError):
        return error(
            "Valid userId, bookingId and amount are required."
        )

    method = str(
        data.get("paymentMethod", "")
    ).strip().upper()

    if amount <= 0:
        return error("Amount must be greater than zero.")

    if method not in {"UPI", "CREDIT CARD", "DEBIT CARD", "CASH"}:
        return error("Invalid payment method.")

    booking = db.session.get(Booking, booking_id)

    if not booking:
        return error("Booking not found.", 404)

    if booking.user_id != user_id:
        return error("This booking does not belong to this user.", 403)

    if booking.status != "ACTIVE":
        return error("Payment is only allowed for active bookings.", 409)

    existing_payment = Payment.query.filter_by(
        booking_id=booking_id,
        status="SUCCESSFUL"
    ).first()

    if existing_payment:
        return error("This booking has already been paid.", 409)

    transaction_id = (
        f"TXN{datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S')}"
        f"{booking_id}"
    )

    payment = Payment(
        transaction_id=transaction_id,
        booking_id=booking_id,
        user_id=user_id,
        amount=amount,
        payment_method=method,
        status="SUCCESSFUL"
    )

    db.session.add(payment)
    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Demo payment recorded successfully.",
        "payment": payment_to_dict(payment)
    }), 201


# ==========================================
# GET USER PAYMENT HISTORY
# ==========================================

@app.get("/api/payments")
def get_user_payments():

    user_id = request.args.get("userId", type=int)

    if not user_id:
        return error("userId is required.")

    payments = Payment.query.filter_by(
        user_id=user_id
    ).order_by(
        Payment.paid_at.desc()
    ).all()

    total_spent = sum(
        p.amount for p in payments
        if p.status == "SUCCESSFUL"
    )

    return jsonify({
        "success": True,
        "totalSpent": round(total_spent, 2),
        "successfulPayments": sum(
            1 for p in payments if p.status == "SUCCESSFUL"
        ),
        "payments": [
            payment_to_dict(p) for p in payments
        ]
    })


# ==========================================
# ADMIN: GET ALL USERS
# ==========================================

@app.get("/api/admin/users")
@require_admin
def admin_get_users():

    users = User.query.order_by(User.id.desc()).all()

    result = []

    for user in users:

        total_bookings = Booking.query.filter_by(
            user_id=user.id
        ).count()

        user_data = user_to_dict(user)
        user_data["bookings"] = total_bookings
        user_data["userId"] = f"USR{user.id:04d}"

        result.append(user_data)

    return jsonify({
        "success": True,
        "total": len(result),
        "users": result
    })


# ==========================================
# ADMIN: USER STATISTICS
# ==========================================

@app.get("/api/admin/users/stats")
@require_admin
def admin_user_stats():

    total_users = User.query.count()

    active_users = User.query.filter_by(
        status="ACTIVE"
    ).count()

    inactive_users = User.query.filter_by(
        status="INACTIVE"
    ).count()

    total_bookings = Booking.query.count()

    return jsonify({
        "success": True,
        "totalUsers": total_users,
        "activeUsers": active_users,
        "inactiveUsers": inactive_users,
        "totalBookings": total_bookings
    })


# ==========================================
# ADMIN: ACTIVATE / DEACTIVATE USER
# ==========================================

@app.patch("/api/admin/users/<int:user_id>/status")
@require_admin
def admin_update_user_status(user_id):

    data = request.get_json(silent=True) or {}

    status = str(
        data.get("status", "")
    ).strip().upper()

    if status not in {"ACTIVE", "INACTIVE"}:
        return error("Status must be ACTIVE or INACTIVE.")

    user = db.session.get(User, user_id)

    if not user:
        return error("User not found.", 404)

    user.status = status
    db.session.commit()

    return jsonify({
        "success": True,
        "message": f"User account updated to {status}.",
        "user": user_to_dict(user)
    })


# ==========================================
# ADMIN: GET ALL BOOKINGS
# ==========================================

@app.get("/api/admin/bookings")
@require_admin
def admin_get_bookings():

    bookings = Booking.query.order_by(
        Booking.booked_at.desc()
    ).all()

    result = []

    for booking in bookings:

        result.append({
            "id": booking.id,
            "bookingId": f"BK{booking.id:04d}",
            "userId": booking.user_id,
            "customer": booking.user.name,
            "email": booking.user.email,
            "slotId": booking.slot_id,
            "slotNumber": booking.slot.slot_number,
            "vehicle": booking.slot.vehicle_type,
            "vehicleNumber": booking.vehicle_number,
            "bookedAt": booking.booked_at.isoformat(),
            "status": booking.status
        })

    return jsonify({
        "success": True,
        "total": len(result),
        "bookings": result
    })


# ==========================================
# ADMIN: UPDATE BOOKING STATUS
# ==========================================

@app.patch("/api/admin/bookings/<int:booking_id>/status")
@require_admin
def admin_update_booking_status(booking_id):

    data = request.get_json(silent=True) or {}

    status = str(
        data.get("status", "")
    ).strip().upper()

    allowed_statuses = {
        "ACTIVE",
        "COMPLETED",
        "CANCELLED"
    }

    if status not in allowed_statuses:
        return error(
            "Status must be ACTIVE, COMPLETED or CANCELLED."
        )

    booking = db.session.get(Booking, booking_id)

    if not booking:
        return error("Booking not found.", 404)

    if status == "ACTIVE":

        other_active_booking = Booking.query.filter(
            Booking.slot_id == booking.slot_id,
            Booking.status == "ACTIVE",
            Booking.id != booking.id
        ).first()

        if other_active_booking:
            return error(
                "This slot already has another active booking.",
                409
            )

        booking.slot.status = "OCCUPIED"

    else:

        other_active_booking = Booking.query.filter(
            Booking.slot_id == booking.slot_id,
            Booking.status == "ACTIVE",
            Booking.id != booking.id
        ).first()

        if not other_active_booking:
            booking.slot.status = "AVAILABLE"

    booking.status = status

    db.session.commit()

    return jsonify({
        "success": True,
        "message": f"Booking status updated to {status}.",
        "booking": {
            "id": booking.id,
            "status": booking.status,
            "slotNumber": booking.slot.slot_number
        }
    })


# ==========================================
# ADMIN: GET PAYMENT HISTORY
# ==========================================

@app.get("/api/admin/payments")
@require_admin
def admin_get_payments():

    payments = Payment.query.order_by(
        Payment.paid_at.desc()
    ).all()

    return jsonify({
        "success": True,
        "total": len(payments),
        "payments": [
            payment_to_dict(p) for p in payments
        ]
    })


# ==========================================
# ADMIN: REVENUE OVERVIEW
# ==========================================

@app.get("/api/admin/revenue")
@require_admin
def admin_revenue():

    successful_payments = Payment.query.filter_by(
        status="SUCCESSFUL"
    ).all()

    today = date.today()

    today_revenue = sum(
        p.amount for p in successful_payments
        if p.paid_at.date() == today
    )

    total_revenue = sum(
        p.amount for p in successful_payments
    )

    monthly_revenue = {}

    for payment in successful_payments:

        month_key = payment.paid_at.strftime("%Y-%m")

        if month_key not in monthly_revenue:
            monthly_revenue[month_key] = 0

        monthly_revenue[month_key] += payment.amount

    monthly_data = [
        {
            "month": month,
            "revenue": round(amount, 2)
        }
        for month, amount in sorted(monthly_revenue.items())
    ]

    current_month = datetime.now(timezone.utc).strftime("%Y-%m")

    current_month_revenue = monthly_revenue.get(
        current_month, 0
    )

    return jsonify({
        "success": True,
        "totalRevenue": round(total_revenue, 2),
        "todayRevenue": round(today_revenue, 2),
        "monthlyRevenue": round(current_month_revenue, 2),
        "successfulPayments": len(successful_payments),
        "monthlyHistory": monthly_data
    })


# ==========================================
# DASHBOARD STATISTICS
# ==========================================

@app.get("/api/dashboard")
def dashboard():

    total = ParkingSlot.query.count()

    available = ParkingSlot.query.filter_by(
        status="AVAILABLE"
    ).count()

    occupied = ParkingSlot.query.filter_by(
        status="OCCUPIED"
    ).count()

    active_bookings = Booking.query.filter_by(
        status="ACTIVE"
    ).count()

    return jsonify({
        "success": True,
        "totalSlots": total,
        "availableSlots": available,
        "occupiedSlots": occupied,
        "activeBookings": active_bookings
    })


# ==========================================
# INSERT SAMPLE PARKING SLOTS
# ==========================================

def seed_slots():

    if ParkingSlot.query.count() == 0:

        for i in range(1, 6):
            db.session.add(
                ParkingSlot(
                    slot_number=f"A{i:02}",
                    vehicle_type="CAR"
                )
            )

        for i in range(1, 6):
            db.session.add(
                ParkingSlot(
                    slot_number=f"B{i:02}",
                    vehicle_type="BIKE"
                )
            )

        for i in range(1, 3):
            db.session.add(
                ParkingSlot(
                    slot_number=f"E{i:02}",
                    vehicle_type="EV"
                )
            )

        db.session.commit()


# ==========================================
# DATABASE MIGRATION
# ==========================================

def migrate_database():

    columns = db.session.execute(
        db.text("PRAGMA table_info(user)")
    ).fetchall()

    existing_columns = {
        column[1] for column in columns
    }

    migrations = {
        "phone": "ALTER TABLE user ADD COLUMN phone VARCHAR(20)",
        "city": "ALTER TABLE user ADD COLUMN city VARCHAR(100)",
        "status": (
            "ALTER TABLE user ADD COLUMN status "
            "VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'"
        )
    }

    for column_name, sql in migrations.items():

        if column_name not in existing_columns:
            db.session.execute(db.text(sql))

    db.session.commit()


# ==========================================
# DATABASE INITIALIZATION
# ==========================================

with app.app_context():

    db.create_all()
    migrate_database()
    seed_slots()


# ==========================================
# RUN SERVER
# ==========================================

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )