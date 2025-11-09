# Todo App - Complete Full-Stack Application

A complete, working todo application with a React frontend and Flask backend. This app is designed to be easy to modify and extend.

## 🚀 Quick Start

### Prerequisites
- Python 3.8+ installed
- Node.js 18+ and npm installed

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **Mac/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Run the backend server:
   ```bash
   python app.py
   ```
   
   The backend will run on `http://127.0.0.1:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the frontend development server:
   ```bash
   npm run dev
   ```
   
   The frontend will run on `http://localhost:5173` and should open automatically in your browser.

## 📁 Project Structure

### Backend (`/backend`)
```
backend/
├── app.py              # Main Flask application (routes and API)
├── models.py           # Database models (Task model)
├── requirements.txt    # Python dependencies
└── tasks.db           # SQLite database (created automatically)
```

**Easy to modify:**
- `app.py` - Add new API endpoints or modify existing ones
- `models.py` - Add new fields to the Task model or create new models

### Frontend (`/frontend`)
```
frontend/
├── src/
│   ├── App.jsx              # Main app component (controls app flow)
│   ├── main.jsx             # Entry point (renders the app)
│   ├── api.js               # API client configuration
│   ├── styles.css           # All styling (colors, layout, etc.)
│   └── components/
│       ├── TaskForm.jsx     # Form for adding tasks
│       ├── TaskList.jsx     # List of tasks
│       ├── TaskItem.jsx     # Individual task item
│       └── TaskStats.jsx    # Statistics display
├── index.html              # HTML template
├── package.json            # Node dependencies
└── vite.config.js          # Vite configuration
```

**Easy to modify:**
- `src/App.jsx` - Main app logic and state management
- `src/styles.css` - All styling (change colors, fonts, layout)
- `src/components/` - Individual UI components (modify one at a time)

## 🎨 Making Changes

### Change Colors
Edit `frontend/src/styles.css` and modify the CSS variables at the top:
```css
:root {
  --accent: #22d3ee;     /* Change primary color */
  --accent-2: #60a5fa;   /* Change secondary color */
  --bg: #0f172a;         /* Change background */
  --text: #e5e7eb;       /* Change text color */
}
```

### Add a New Field to Tasks
1. **Backend:** Edit `backend/models.py` and add a new column to the Task model
2. **Backend:** Run the app to update the database schema
3. **Frontend:** Update `src/App.jsx` to handle the new field
4. **Frontend:** Update `src/components/TaskItem.jsx` to display the new field

### Change Task Appearance
Edit `frontend/src/components/TaskItem.jsx` - this controls how each task looks.

### Change Form Fields
Edit `frontend/src/components/TaskForm.jsx` - add new inputs, validation, etc.

### Modify API Endpoints
Edit `backend/app.py` - add new routes or modify existing ones.

## 🔧 Features

- ✅ Add tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ View all tasks
- ✅ Task statistics (completed/total count)
- ✅ Backend data view at `http://127.0.0.1:5000/`
- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states

## 🛠️ Technology Stack

**Backend:**
- Flask (Python web framework)
- SQLAlchemy (ORM for database)
- SQLite (database)

**Frontend:**
- React (UI library)
- Vite (build tool)
- Axios (HTTP client)
- CSS (styling)

## 📝 API Endpoints

- `GET /tasks` - Get all tasks
- `POST /tasks` - Create a new task
- `PUT /tasks/<id>` - Update a task
- `DELETE /tasks/<id>` - Delete a task
- `GET /` - View tasks in browser (backend view)

## 🐛 Troubleshooting

**Backend won't start:**
- Make sure Python virtual environment is activated
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Make sure port 5000 is not in use

**Frontend won't start:**
- Make sure Node.js is installed: `node --version`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check that port 5173 is not in use

**Frontend can't connect to backend:**
- Make sure backend is running on `http://127.0.0.1:5000`
- Check `frontend/src/api.js` has the correct backend URL
- Check browser console for CORS errors

**Blank screen:**
- Check browser console for errors
- Make sure both backend and frontend are running
- Try refreshing the page

## 📚 Next Steps

Once the app is working, you can easily:
1. Change colors and styling in `styles.css`
2. Add new features by modifying `App.jsx`
3. Create new components in the `components/` folder
4. Add new API endpoints in `app.py`
5. Extend the database model in `models.py`

## 📄 License

This is a learning project. Feel free to modify and use as you wish!
