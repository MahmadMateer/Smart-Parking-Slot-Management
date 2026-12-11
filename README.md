# 🅿️ ParkEase – Smart Parking Slot Management System

A modern web-based parking management system designed to make finding, booking, and managing parking spaces easier and more convenient.

ParkEase helps users explore parking locations, check available slots, select vehicle types, and manage their parking bookings through a user-friendly interface.

---

## 📌 Project Overview

Finding available parking spaces in busy cities can be difficult and time-consuming. ParkEase aims to simplify this process by providing a digital platform where users can explore parking locations and select suitable parking slots.

The system includes separate interfaces for users and administrators to make parking management more organized and efficient.

## ✨ Features

### 👤 User Features
- User registration and login interface.
- User dashboard with parking information.
- Interactive parking map using OpenStreetMap.
- Browse parking locations in different cities.
- Vehicle-based parking selection.
- Support for multiple vehicle types:
  - Bike
  - Car
  - SUV
  - Auto Rickshaw
  - Mini Truck
  - Heavy Truck
  - Bus
  - Electric Car
- View available parking slots.
- Select parking slots.
- Calculate estimated parking charges.
- View booking history.
- Payment and transaction interface.
- Manage profile and account settings.

### 🛡️ Admin Features
- Admin dashboard.
- Parking slot management.
- Booking management.
- User management.
- Reports and statistics.
- Admin profile and settings.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router | Page navigation |
| Lucide React | Icons |
| Leaflet | Interactive maps |
| OpenStreetMap | Map data |
| Node.js | Backend |
| Express.js | Backend API |
| MySQL | Database |
| JWT | Authentication |
| bcrypt | Password hashing |
| Postman | API testing |

## 📂 Project Structure

```text
Smart-Parking-Slot-Management/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── Parking.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   ├── Payments.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Settings.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminParkingSlots.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   ├── AdminReports.jsx
│   │   │   └── AdminSettings.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── Home.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MahmadMateer/Smart-Parking-Slot-Management.git
```

### 2. Navigate to the Frontend Folder

```bash
cd Smart-Parking-Slot-Management/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

Open the local URL displayed in your terminal to view the application.

## 👥 Team Members

| Name | Responsibility |
|---|---|
| Mahmad | Team Leader & Frontend Development |
| Mahesh | Backend Development |
| Mahadevi | Database Management |
| Laxmi | Testing & Integration |

## 🎯 Project Objectives

- Make parking discovery easier.
- Reduce the time spent searching for parking.
- Provide an organized parking slot management system.
- Support different vehicle categories.
- Improve the parking booking experience.
- Provide administrators with better management tools.

## 🚀 Future Enhancements

- Backend API integration.
- MySQL database connectivity.
- Secure user and admin authentication.
- Real-time parking slot availability.
- Online payment gateway integration.
- GPS-based location services.
- Booking confirmation and notifications.
- Live parking occupancy updates.

## 📌 Current Project Status

The frontend includes the main user and administrator interfaces, interactive parking map, vehicle selection, and demonstration booking features.

Some features currently use sample data and local frontend state. Backend, database, authentication, and real payment integration are planned for the complete system.

## 📄 License

This project is developed for academic purposes as part of a student team project.