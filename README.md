# Student Task Manager

A full-stack task management web application built with React (Vite) and Node.js/Express, featuring CRUD operations, filtering, sorting, and responsive design.

## 🚀 Features

### Core Features
- ✅ **Add Task** - Create tasks with title, description, due date, and priority (low/medium/high)
- ✅ **Edit Task** - Update existing tasks
- ✅ **Mark Complete/Uncomplete** - Toggle task completion status
- ✅ **Delete Task** - Remove tasks with confirmation
- ✅ **Filter Tasks** - View All, Pending, or Completed tasks
- ✅ **Sort Tasks** - Sort by Created Date, Priority, or Due Date
- ✅ **Responsive UI** - Works seamlessly on mobile and desktop
- ✅ **Persistent Storage** - MongoDB integration for data persistence
- ✅ **Overdue Indicators** - Visual indicators for overdue tasks

## 🛠️ Tech Stack

- **Frontend:**
  - React 19.2.0 (with Vite)
  - Axios for API calls
  - Plain CSS (responsive design)
  
- **Backend:**
  - Node.js with Express
  - MongoDB with Mongoose
  - CORS enabled
  
- **Deployment:**
  - Frontend: Vercel (recommended)
  - Backend: Render / Heroku

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd fsd1
```

### 2. Backend Setup

```bash
cd backend
npm install
```

**⚠️ IMPORTANT: MongoDB is REQUIRED for this application to work.**

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**MongoDB Setup:**
- See detailed instructions in [`backend/SETUP_MONGODB.md`](./backend/SETUP_MONGODB.md)
- Quick setup:
  1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
  2. Create a new cluster (M0 Free Tier)
  3. Create a database user
  4. Whitelist your IP (or use 0.0.0.0/0 for development)
  5. Get your connection string
  6. Add it to `.env` file

Example `.env`:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager?retryWrites=true&w=majority
```

**Note:** The server will NOT start without a valid MongoDB connection string. Make sure your `.env` file is properly configured.

Start the backend server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

You should see: `✅ Connected to MongoDB successfully` when it starts correctly.

### 3. Frontend Setup

```bash
# From the root directory
npm install
```

Create a `.env` file in the root directory (optional, defaults to localhost):

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
fsd1/
├── backend/
│   ├── models/
│   │   └── Task.js          # Task MongoDB model
│   ├── routes/
│   │   └── taskRoutes.js    # API routes
│   ├── .env.example          # Environment variables template
│   ├── package.json
│   └── server.js             # Express server
├── src/
│   ├── api/
│   │   └── taskApi.js        # API client functions
│   ├── components/
│   │   ├── Header.jsx        # App header with title and add button
│   │   ├── AddTaskForm.jsx   # Form to create new tasks
│   │   ├── TaskList.jsx      # Container for task cards
│   │   ├── TaskCard.jsx      # Individual task display
│   │   ├── FilterBar.jsx     # Filter and sort controls
│   │   ├── Modal.jsx         # Modal component
│   │   └── EditTaskForm.jsx  # Form to edit tasks
│   ├── App.jsx               # Main app component
│   ├── App.css               # Application styles
│   └── index.css             # Global styles
├── package.json
└── README.md
```

## 🔌 API Endpoints

Base URL: `/api`

- `GET /api/tasks` - Get all tasks (optional query: `?status=pending|completed`)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
  ```json
  {
    "title": "Task title",
    "description": "Task description",
    "priority": "low|medium|high",
    "dueDate": "2024-01-25T10:00:00"
  }
  ```
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/health` - Health check endpoint

## 🚀 Deployment

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Add environment variable: `VITE_API_BASE_URL` (your backend URL)
7. Deploy!

### Backend Deployment (Render)

1. Push your code to GitHub
2. Go to [Render](https://render.com)
3. Create a new Web Service
4. Connect your repository
5. Set build command: `cd backend && npm install`
6. Set start command: `cd backend && npm start`
7. Add environment variables:
   - `PORT` (usually auto-set)
   - `MONGO_URI` (your MongoDB connection string)
8. Deploy!

**Important:** After deploying the backend, update the frontend's `VITE_API_BASE_URL` environment variable in Vercel to point to your deployed backend URL.

## 🧪 Testing

### Manual Testing with Postman

1. Start the backend server
2. Import the following endpoints in Postman:
   - `POST http://localhost:5000/api/tasks` - Create task
   - `GET http://localhost:5000/api/tasks` - Get all tasks
   - `GET http://localhost:5000/api/tasks/:id` - Get single task
   - `PUT http://localhost:5000/api/tasks/:id` - Update task
   - `DELETE http://localhost:5000/api/tasks/:id` - Delete task

### Frontend Validation

- Forms include required field validation
- Date validation for due dates
- Confirmation dialogs for destructive actions

## 📸 Screenshots

*Add screenshots of your application here after deployment*

## 🎯 Future Enhancements (Optional Features)

- [ ] User authentication (JWT) - tasks per user
- [ ] Search functionality (client-side)
- [ ] Drag-and-drop task ordering
- [ ] Notifications for overdue tasks
- [ ] Task categories/tags
- [ ] Export tasks to CSV/PDF

## 📝 License

This project is created for educational purposes.

## 👤 Author

Created as part of Full Stack Development Project 1.

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the database solution
- Vercel and Render for deployment platforms

---

**Note:** Make sure to update the MongoDB connection string and API URLs according to your deployment setup.
