# Library & Book Rental Management System 

This is a full-stack Library and Book Rental Management System I developed using the MERN stack as part of a development assignment.

The main goal of this project is to make it easier for users to explore books, search for their favorite titles, add books to a cart, and complete the rental process. Users can also view their rental history and keep track of their orders.

While building this project, I worked on both the frontend and backend, including authentication, API development, database management, and connecting everything into a working application.

## What can you do with this application?

- Create an account and log in securely.
- Browse available books and view their details.
- Search for books by title or author.
- Filter books by category and format.
- View book cover images.
- Add books to a shopping cart.
- Update quantities or remove books from the cart.
- Rent books through the checkout process.
- View previous rental orders.
- Receive email confirmation after placing an order.

## Technologies I Used

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer
- GridFS
- Nodemailer

## Getting Started

If you want to run this project on your computer, follow the steps below.

### Requirements

Before getting started, make sure you have installed:

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone nuharazzak/library-book-rental-management-system
```

Move into the project folder:

```bash
cd LibraryRentalSystem
```

### 2. Set Up the Backend

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Install the required packages:

```bash
npm install
```

Create a `.env` file inside the backend folder and add your configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

Replace these example values with your own credentials.

Start the backend server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

## Database

I used MongoDB to manage the application's data, including users, books, shopping carts, and rental orders.

GridFS is used to store book cover images, allowing the application to upload and retrieve images through the backend.

## A Little About the Development

Building this project gave me practical experience working with the MERN stack and understanding how the frontend and backend communicate.

I worked on implementing authentication, designing REST APIs, managing MongoDB data, handling book images, developing cart functionality, and implementing the checkout process.

It also helped me improve my problem-solving skills by identifying and fixing issues during development.

## Developer

**Fathima Nooka**

- GitHub: [nuharazzak](https://github.com/nuharazzak)
- LinkedIn: [Fathima Nooka](https://www.linkedin.com/in/fathima-nooka/)

---

*Developed as a MERN Stack Library & Book Rental Management System assignment.*