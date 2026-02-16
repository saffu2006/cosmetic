# MongoDB Atlas Setup Issue

## Problem
Your IP address is not whitelisted in MongoDB Atlas.

## Solution
1. Go to https://cloud.mongodb.com/
2. Login to your MongoDB Atlas account
3. Select your cluster (Cluster0)
4. Click "Network Access" in the left sidebar
5. Click "Add IP Address"
6. Choose "Add Current IP Address" or "Allow Access from Anywhere" (0.0.0.0/0)
7. Click "Confirm"

## Alternative: Use Local MongoDB
If you can't access Atlas, install MongoDB locally:
1. Download MongoDB Community Server
2. Install and start MongoDB service
3. Update .env file:
   ```
   MONGODB_URI=mongodb://localhost:27017/cosmeticstore
   ```

## Current Status
- Atlas URI: mongodb+srv://saffu126:13657890@cluster0.hwihsb7.mongodb.net/cosmeticstore
- Issue: IP not whitelisted
- Fallback: In-memory storage is working