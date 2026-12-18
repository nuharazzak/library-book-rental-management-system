# 📚 Library & Book Rental Management System

A full-stack Library and Book Rental Management System built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

This application allows users to browse books, search and filter the catalog, manage a rental cart, rent books, and track their orders.

## 🚀 Features

### Authentication
- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes.

### Book Management
- Browse available books.
- View detailed book information.
- Upload and retrieve book cover images using Multer and GridFS.
- Manage book availability and copies.

### Search and Filters
- Search books by title and author.
- Filter books by category.
- Filter books by format.
- Pagination support.

### Shopping Cart
- Add books to cart.
- Update book quantities.
- Remove books from cart.
- User-specific cart management.

### Rental and Checkout
- Complete book rental checkout.
- Generate rental orders.
- Calculate rental fees and due dates.
- View rental order history.

### Email Notifications
- Email confirmation after successful checkout.
- Nodemailer integration.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer
- GridFS
- Nodemailer

### Development Tools
- Visual Studio Code
- Git & GitHub
- Postman

## 📁 Project Structure

```text
LibraryRentalSystem/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeds/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone nuharazzak/library-book-rental-management-system
```

Navigate to the project folder:

```bash
cd LibraryRentalSystem
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder.

Configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

Replace the example values with your actual configuration.

Start the backend development server:

```bash
npm run dev
```

The backend server should run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔐 Environment Variables

The backend requires environment variables for:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT authentication |
| EMAIL_USER | Email address for notifications |
| EMAIL_PASS | Email app password |

Never upload your `.env` file to GitHub.

## 🗄️ Database

MongoDB is used to store:

- User information
- Book information
- Shopping cart data
- Rental orders

MongoDB GridFS is used to store book cover images.

## 🧪 API Testing

Backend API endpoints can be tested using Postman.

Main API modules include:

- Authentication
- Book Management
- Cart Management
- Order Management

## 🔒 Security

- Passwords are encrypted using bcryptjs.
- JWT authentication protects private routes.
- Environment variables protect sensitive configuration.
- User-specific cart and order information is protected.

## 👩‍💻 Author

**Fathima Nooka**

- GitHub: https://github.com/nuharazzak
- LinkedIn: https://www.linkedin.com/in/fathima-nooka/

## 📄 License

This project was developed as a MERN Stack development assignment.