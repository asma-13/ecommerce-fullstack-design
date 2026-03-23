# Fullstack E-Commerce Platform

A complete, responsive, and modern full-stack e-commerce web application built using the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS to match a professional Figma design.

![Project Preview](https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1200)

## 🌟 Features

### For Users 🛍️
*   **Modern UI/UX**: Pixel-perfect design matching professional Figma mockups.
*   **Responsive Design**: Fully functional and beautiful on mobile, tablet, and desktop devices.
*   **Authentication Flow**: Secure Login and Registration using JWT (JSON Web Tokens).
*   **Product Discovery**: Browse products, filter by category, and search by keyword.
*   **Shopping Cart**: Add/remove items, update quantities, and view live subtotal calculations.
*   **Secure Checkout**: Complete simulated checkout process to create an order.
*   **User Profile**: Manage personal information, update passwords, and view complete order history.

### For Administrators ⚙️
*   **Admin Dashboard**: Dedicated secure portal for store management.
*   **Product Management (CRUD)**: Add new products, edit existing details, update stock numbers, and manage pricing.
*   **Order Tracking**: View all incoming orders from customers across the platform.

## 🛠️ Tech Stack

*   **Frontend**: React (Vite), React Router, Tailwind CSS, Context API (State Management)
*   **Backend**: Node.js, Express.js, JWT Authentication, bcryptjs
*   **Database**: MongoDB (Mongoose) with a dynamic "In-Memory" fallback for simple local development.

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation & Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Usmansarwar13/ecommerce-fullstack-design.git
   cd ecommerce-fullstack-design
   ```

2. **Run the project instantly (Windows)**
   If you are on Windows, simply double-click the `run_project.bat` file. It will automatically:
   * Install backend dependencies
   * Install frontend dependencies
   * Start the backend server on port `5000`
   * Start the frontend server on port `5173`
   * Open your default browser

3. **Manual Setup (Mac/Linux/Windows)**
   
   *Start the Backend API:*
   ```bash
   cd server
   npm install
   node index.js
   ```
   
   *Start the Frontend React App:*
   ```bash
   # Open a new terminal tab
   cd client
   npm install
   npm run dev
   ```

### 🧪 Demo Accounts

When the application boots up for the first time, it automatically seeds the database with initial products, categories, and test users so you have a fully populated store immediately.

*   **Admin Access:** `admin@shop.com` / password: `admin123`
*   **User Access:** `user@shop.com` / password: `user123`

## 📦 Deployment Guide

### Database (MongoDB Atlas)
By default, the app spins up a temporary in-memory database. **For production, you must use a real database.**
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Get your connection string URI.

### Deploying the Backend (Render)
1. Push your repository to GitHub.
2. Go to [Render](https://render.com) and create a new "Web Service".
3. Connect your GitHub repository. (Render will automatically detect the included `render.yaml` file).
4. In your Render Dashboard Environment Variables, add:
   * `MONGODB_URI` = `your_atlas_connection_string`
   * `JWT_SECRET` = `any_secure_random_string`

### Deploying the Frontend (Vercel)
1. In `client/vite.config.js` or your API base url config, update your backend URL to point to your live Render API URL instead of `localhost`.
2. Go to [Vercel](https://vercel.com) and create a new project.
3. Select your GitHub repository.
4. **Important**: Under "Build and Output Settings" -> "Root Directory", click Edit and select the `client` folder.
5. Click **Deploy**.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
