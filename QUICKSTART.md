# Quick Start Guide

## 🚀 Get the App Running in 3 Steps

### Step 1: Start the Backend

Open a terminal in the `backend` folder and run:

```bash
# Create virtual environment (first time only)
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies (first time only)
pip install -r requirements.txt

# Start the server
python app.py
```

You should see: `Running on http://127.0.0.1:5000`

### Step 2: Start the Frontend

Open a NEW terminal in the `frontend` folder and run:

```bash
# Install dependencies (first time only)
npm install

# Start the dev server
npm run dev
```

Your browser should open automatically to `http://localhost:5173`

### Step 3: Use the App!

- Type a task and press Enter or click "Add"
- Click the checkbox to mark tasks as complete
- Click "Delete" to remove tasks
- View all data at `http://127.0.0.1:5000/`

## 🎯 That's it! The app is now running.

## 📝 Making Your First Change

Want to change the app title? Edit `frontend/src/App.jsx` line 61:

```jsx
<div className="brand">Todo App</div>  // Change "Todo App" to whatever you want!
```

Want to change colors? Edit `frontend/src/styles.css` line 2-8:

```css
:root {
  --accent: #22d3ee;     // Change this to any color you like!
  --bg: #0f172a;         // Change background color
}
```

## 🆘 Troubleshooting

**Blank screen?** Make sure both backend AND frontend are running in separate terminals.

**Can't connect?** Make sure backend is on `http://127.0.0.1:5000` and frontend on `http://localhost:5173`

**Port already in use?** Close other programs using ports 5000 or 5173, or change the ports in the config files.

For more help, see the main README.md file!

