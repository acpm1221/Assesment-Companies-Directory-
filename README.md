# 🏢 Companies Directory – React App

A responsive and modular **React application** that allows users to **search, filter, sort, and paginate** through a list of companies.  
Built using **React Hooks, reusable components, and pure CSS styling**.

---

## 🚀 Live Demo

👉 [View Deployed App]([https://your-deployment-link.com](https://profound-bunny-06381b.netlify.app/))  

---

## 🧠 Overview

This project demonstrates core React concepts — including **state management**, **component composition**, and **conditional rendering** — in a clean, production-style layout.  
The app fetches data from a local `companies.json` file and enables users to:

✅ Search companies by name  
✅ Filter by **location** and **industry**  
✅ Sort results (ascending/descending)  
✅ Navigate results with **pagination**  
✅ Enjoy a **fully responsive** design

---

## 📂 Folder Structure

src/
│
├── components/
│ ├── Filters.jsx
│ ├── CompanyTable.jsx
│ ├── Pagination.jsx
│ └── LoaderError.jsx
│
├── utils/
│ └── fetchCompanies.js
│
├── App.jsx
├── App.css
└── index.js


---

## 🧩 Component Details

### **App.jsx**
- Manages all core states: `companies`, `filtered`, `search`, `location`, `industry`, `sortKey`, `page`, etc.  
- Fetches data using the `fetchCompanies()` utility.  
- Handles filtering, sorting, and pagination logic using `useEffect` hooks.  

### **Filters.jsx**
- Contains input fields and dropdowns for filtering and sorting.  
- Fully controlled through props from `App.jsx`.

### **CompanyTable.jsx**
- Displays company data in a responsive table format.  
- Shows a “No companies found” message when no results match filters.

### **Pagination.jsx**
- Manages navigation between pages.  
- Disables previous/next buttons when at boundaries.

### **LoaderError.jsx**
- Displays “Loading…” or error messages based on fetch status.

### **fetchCompanies.js**
- Utility function that fetches JSON data and handles errors gracefully.

---

## 💻 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React** | Component-based UI |
| **JavaScript (ES6)** | Logic & state management |
| **CSS** | Styling & responsiveness |
| **JSON** | Mock data source |

---

## 🧾 Sample Data (`companies.json`)

```json
[
  { "id": 1, "name": "TechNova", "location": "Bangalore", "industry": "IT" },
  { "id": 2, "name": "GreenWorks", "location": "Delhi", "industry": "Energy" },
  { "id": 3, "name": "FinPro", "location": "Mumbai", "industry": "Finance" },
  { "id": 4, "name": "EduSmart", "location": "Chennai", "industry": "Education" },
  { "id": 5, "name": "HealthCorp", "location": "Hyderabad", "industry": "Healthcare" },
  { "id": 6, "name": "AeroLink", "location": "Pune", "industry": "Aerospace" }
]


# Clone repository
git clone https://github.com/acpm1221/Assesment-Companies-Directory-

# Navigate to project folder
cd companies-directory

# Install dependencies
npm install

# Start the development server
npm start

🧑‍💻 Author

Anmol Kumar
Frontend Developer | React Enthusiast
📧 anmol.kumar.fsd@gmail.com




