# GetRemote 🚀

**GetRemote** is a premium, high-performance job board platform built for the modern remote workforce. It features a stunning "VectorShift" aesthetic, real-time job management, and a robust admin dashboard.

## ✨ Features

*   **🎨 Premium Design**: Custom "VectorShift" UI with deep gradients, glassmorphism, and smooth Framer Motion animations.
*   **👮‍♂️ Admin Dashboard**: Complete control to Post, Edit, and Delete jobs continuously.
*   **⚡ Real-Time Updates**: Instant reflection of admin actions on the public job board (State Managed).
*   **🔍 Advanced Search**: Filter by Category, Level, and Keywords with instant results.
*   **🔐 Secure Authentication**: NextAuth.js integration with Role-Based Access Control (Admin/User).
*   **📱 Fully Responsive**: Optimized for Mobile, Tablet, and Desktop.

## 🛠️ Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Styling**: Tailwind CSS v4
*   **UI Components**: Shadcn/UI + Lucide Icons
*   **State Management**: Zustand
*   **Animation**: Framer Motion
*   **Auth**: NextAuth.js

## 🚀 Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/om-prakash16/remotejob.git
    cd remotejob
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open the app**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Admin Access

To access the Admin Panel:

*   **URL**: Click "Sign In" on the Navbar.
*   **Email**: `admin@example.com` (Any email containing "admin")
*   **Password**: Any password (Mock Auth)

## 📂 Project Structure

*   `src/app/(public)`: Public facing pages (Home, Jobs, About).
*   `src/app/(admin)`: Protected Admin dashboard.
*   `src/components`: Reusable UI components.
*   `src/lib`: Utilities, Store, and Auth configuration.

---

Built with ❤️ by Om Prakash.
