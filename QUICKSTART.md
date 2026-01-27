# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

### Step 2: Set Up MongoDB

**Option A: MongoDB Atlas (Recommended for deployment)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Create a database user
5. Whitelist your IP (or use 0.0.0.0/0 for development)
6. Get your connection string

**Option B: Local MongoDB**
- Install MongoDB locally
- Use connection string: `mongodb://localhost:27017/taskmanager`

### Step 3: Configure Environment Variables

**Backend:**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

**Frontend (Optional):**
```bash
cp .env.example .env
```

Edit `.env` (only if backend is not on localhost:5000):
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 4: Start the Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Step 5: Open the App

Open your browser and navigate to:
```
http://localhost:5173
```

## ✅ Verify It's Working

1. You should see the "Student Task Manager" header
2. Click "Add Task" to create your first task
3. Fill in the form and submit
4. Your task should appear in the list!

## 🐛 Troubleshooting

**Backend won't start:**
- Check if MongoDB connection string is correct
- Ensure MongoDB is accessible (check firewall/network)
- Check if port 5000 is available

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify `VITE_API_BASE_URL` in `.env` (if set)

**Tasks not saving:**
- Check MongoDB connection
- Check backend console for errors
- Verify CORS is enabled (it should be by default)

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Deploy to Vercel (frontend) and Render (backend)
- Add optional features like authentication

Happy coding! 🎉
