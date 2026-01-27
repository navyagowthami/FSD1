# MongoDB Setup Guide

## Quick Setup for MongoDB Atlas (Recommended)

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account (M0 Free Tier)

### Step 2: Create a Cluster
1. Click "Create" or "Build a Database"
2. Choose the **FREE** (M0) tier
3. Select a cloud provider and region (choose closest to you)
4. Click "Create Cluster"
5. Wait 3-5 minutes for cluster to be created

### Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username (e.g., `taskmanager`)
5. Enter a strong password (save this!)
6. Under "Database User Privileges", select "Atlas admin" or "Read and write to any database"
7. Click "Add User"

### Step 4: Whitelist Your IP
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (0.0.0.0/0)
   - **Note:** For production, use specific IPs only
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" and version "5.5 or later"
5. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Configure Your Backend
1. In the `backend` folder, create a `.env` file (copy from `.env.example`)
2. Replace the connection string:
   ```env
   MONGO_URI=mongodb+srv://taskmanager:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/taskmanager?retryWrites=true&w=majority
   ```
   - Replace `YOUR_PASSWORD` with the password you created
   - Replace `cluster0.xxxxx` with your actual cluster address
   - The `/taskmanager` part is your database name

### Step 7: Test Connection
1. Start your backend server:
   ```bash
   cd backend
   npm start
   ```
2. You should see: `✅ Connected to MongoDB successfully`

## Local MongoDB Setup (Alternative)

If you prefer to run MongoDB locally:

### Install MongoDB
1. Download from [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB service
3. Default connection: `mongodb://localhost:27017/taskmanager`

### Configure
In `backend/.env`:
```env
MONGO_URI=mongodb://localhost:27017/taskmanager
```

## Troubleshooting

### "MongoDB connection error"
- ✅ Check your connection string is correct
- ✅ Verify username and password are correct (no special characters need URL encoding)
- ✅ Ensure your IP is whitelisted in MongoDB Atlas
- ✅ Check internet connection
- ✅ Verify cluster is running (not paused)

### "Database not connected" error
- ✅ Make sure `.env` file exists in `backend` folder
- ✅ Verify `MONGO_URI` is set correctly
- ✅ Restart the backend server after changing `.env`

### Connection timeout
- ✅ Check firewall settings
- ✅ Verify network access in MongoDB Atlas
- ✅ Try using a different network

## Security Notes

- **Never commit `.env` file to Git** (it's already in `.gitignore`)
- Use strong passwords for database users
- For production, restrict IP access to specific IPs only
- Consider using environment variables in your deployment platform
