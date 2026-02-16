# MongoDB Atlas IP Whitelisting Required

## Your Current IP: 103.183.240.250

## Quick Fix Steps:
1. Open: https://cloud.mongodb.com/
2. Login to your MongoDB Atlas account
3. Select your cluster (Cluster0)
4. Click "Network Access" (left sidebar)
5. Click "Add IP Address"
6. Enter: 103.183.240.250
   OR
   Enter: 0.0.0.0/0 (allows all IPs - easier but less secure)
7. Click "Confirm"
8. Wait 2-3 minutes for changes to apply

## Alternative: Use Connection String with All IPs
If you want to allow all IPs immediately, use this connection string:
```
mongodb+srv://saffu126:13657890@cluster0.hwihsb7.mongodb.net/cosmeticstore?retryWrites=true&w=majority&authSource=admin
```

## Test Connection After Whitelisting:
```bash
node test-connection.js
```

## Start Server:
```bash
npm start
```