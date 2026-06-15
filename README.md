# Responsive Canvas – Mastering useEffect

This project demonstrates how to use React’s **useEffect** hook to synchronize a component with the browser window’s size in real time. The component listens for window resize events, updates state on every change, and cleans up its event listener properly to prevent memory leaks.

## 🚀 Features
- Tracks `window.innerWidth` and `window.innerHeight` in real time  
- Responsive layout that switches between **Mobile** and **Desktop** modes  
- Dynamic background color based on breakpoint  
- Smooth transitions  
- Fully implemented `useEffect` with:
  - Resize handler
  - Event listener setup
  - Cleanup function
  - Dependency array explanation (required by assignment)

## 📂 Project Structure
src/
ResponsiveCard.jsx
App.jsx
main.jsx


## 🧪 Test Cases

### ✅ Normal Test Cases
1. **Initial Render** – Displays correct width, height, and mode  
2. **Resize to Desktop** – Width updates, background turns green, mode = Desktop  
3. **Resize to Mobile** – Width updates, background turns blue, mode = Mobile  

### ⚠️ Edge Test Cases
1. **Rapid Resize** – No lag or console errors  
2. **Unmount Cleanup** – Removing the component produces no memory leak warnings  
3. **Extreme Window Sizes** – Layout remains stable at very small or very large dimensions  

## ▶️ Running the Project
Install dependencies and start the dev server:

```bash
npm install
npm run dev

Open the app at:
http://localhost:5173

🎥 Demonstration Video
The video shows:

Real-time resizing behavior

All normal and edge test cases

Cleanup behavior and dependency explanation

📘 Assignment Context
Created for the Mastering useEffect with a Responsive Canvas assignment at North Seattle College.

🎥 Demonstration Video
The video shows:

Real-time resizing behavior

All normal and edge test cases

Cleanup behavior and dependency explanation

📘 Assignment Context
Created for the Mastering useEffect with a Responsive Canvas assignment at North Seattle College.

