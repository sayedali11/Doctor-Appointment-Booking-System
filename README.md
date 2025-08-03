# 🏥 Doctor Appointment Booking System

A full-stack appointment booking system for patients, doctors, and admins. Features include authentication, scheduling, payments, and dashboards for each role.

---

## 👥 User Features

### 🔐 Authentication

- User registration and login via API.
- Session management with JWT.

### 🩺 Doctor Browsing

- Browse and filter doctors by specialty.
- View doctor profile and available slots.

### 📅 Appointment Booking

- Select doctor, date, and time slot.
- Book appointment and confirm availability.

### 💳 Payment

- Pay with Stripe.
- Display payment status.

### 👤 Profile & Appointments

- Update user profile.
- View, pay for, or cancel appointments.

### 📄 UI & Pages

- Home, About, and Contact pages.
- Responsive UI using Tailwind CSS.
- Toast notifications with React Toastify.

---

## 🩻 Doctor Features

### 🔐 Authentication

- Doctor login via API.

### 📊 Dashboard

- Overview of earnings, patients, and bookings.

### 📅 Appointment Management

- Complete or cancel appointments.
- View patient and payment details.

### 🛠️ Profile Settings

- Edit doctor profile and available hours.

### 📚 Sidebar Navigation

- Quick access to dashboard, appointments, and profile.

---

## 🛡️ Admin Features

### 🔐 Authentication

- Admin login via API.

### 📊 Dashboard

- Stats on doctors, patients, and appointments.

### 🧑‍⚕️ Doctor Management

- Add or update doctors.
- Manage doctor availability.

### 📅 Appointment Oversight

- View and cancel appointments.
- See full appointment details.

### 📚 Sidebar Navigation

- Fast access to dashboard, doctors, and appointments.

---

## ⚙️ Backend Features

### 🌐 API & Auth

- RESTful APIs for users, doctors, and admins.
- JWT-based authentication.

### 📁 Models & Logic

- Mongoose models for doctors and appointments.
- Prevent double booking with slot logic.

### 💳 Payment Integration

- Stripe payments and verification.

### 📈 Dashboard Stats

- Aggregate stats for admin and doctor panels.

### ❌ Cancellations

- Update appointment status and remove slots.

---

## 🧩 Other Features

- `.env` configuration for frontend and backend.
- Clear project structure (frontend, backend, admin).
- Image upload with Cloudinary & Multer.
- Consistent styling with Tailwind CSS.

---

## 🛠️ Technologies Used

### Frontend (User & Admin Panels)

- **React.js** – UI Library
- **React Router DOM** – Routing
- **Vite** – Build tool
- **Tailwind CSS** – Styling
- **Axios** – API requests
- **React Toastify** – Notifications
- **Stripe.js** – Payment integration

### Backend (API Server)

- **Node.js**, **Express.js**
- **MongoDB** + **Mongoose**
- **JWT**, **bcrypt**
- **Stripe**, **Razorpay**
- **Cloudinary**, **Multer**
- **dotenv**, **CORS**

### Development Tools

- **Nodemon**, **ESLint**, **PostCSS**, **ES Modules**
