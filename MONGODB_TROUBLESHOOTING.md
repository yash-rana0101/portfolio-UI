# MongoDB Connection Error - Troubleshooting Guide

## Error: "querySrv ECONNREFUSED \_mongodb.\_tcp.yash.sedi2.mongodb.net"

This error means the application cannot connect to your MongoDB Atlas cluster. Here are the solutions:

---

## ✅ Solution 1: Whitelist Your IP Address in MongoDB Atlas (Most Common Fix)

### Steps:

1. **Go to MongoDB Atlas** (https://cloud.mongodb.com)
2. **Log in** to your account
3. **Select your cluster** (yash cluster)
4. Click on **"Network Access"** in the left sidebar
5. Click **"Add IP Address"** button
6. Choose one of these options:
   - **"Add Current IP Address"** (recommended for testing)
   - **"Allow Access from Anywhere"** (0.0.0.0/0) - ⚠️ Less secure but easier for development
7. Click **"Confirm"**
8. Wait 1-2 minutes for changes to propagate
9. **Restart your dev server** and try logging in again

---

## ✅ Solution 2: Verify Your MongoDB Cluster

### Check if cluster exists and is active:

1. Go to MongoDB Atlas Dashboard
2. Check if your cluster named **"yash"** is visible
3. Verify cluster status is **"Active"** (green)
4. If cluster is paused or deleted, you'll need to create a new one

### Get the correct connection string:

1. Click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. **Copy the connection string** (should look like):
   ```
   mongodb+srv://yash1010:<password>@yash.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<password>` with: `Beuaht4B5yJ1KnHx`
5. Update your `.env.local` file with this new URI

---

## ✅ Solution 3: Update Connection String Format

If the cluster hostname has changed, update `.env.local`:

```env
# Try this format (remove appName parameter)
MONGODB_URI=mongodb+srv://yash1010:Beuaht4B5yJ1KnHx@yash.sedi2.mongodb.net/?retryWrites=true&w=majority
```

Or if the cluster uses a different MongoDB version:

```env
# Alternative format
MONGODB_URI=mongodb+srv://yash1010:Beuaht4B5yJ1KnHx@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

---

## ✅ Solution 4: Test Connection

I've created a test endpoint to help diagnose the issue.

### Test the connection:

1. Make sure your dev server is running: `npm run dev`
2. Open this URL in your browser:
   ```
   http://localhost:3000/api/test-db
   ```
3. Check the response:
   - ✅ **Success**: MongoDB is connected!
   - ❌ **Error**: Check the error message for specific hints

---

## ✅ Solution 5: Check Your Network/Firewall

### Possible network issues:

- Corporate/School firewall blocking MongoDB Atlas
- VPN interfering with connection
- Antivirus software blocking connections

### Try:

1. **Disable VPN** temporarily and test
2. **Try a different network** (mobile hotspot, different WiFi)
3. **Check firewall settings** - allow Node.js through firewall

---

## ✅ Solution 6: Use MongoDB Atlas Shared Clusters Settings

In MongoDB Atlas, if you're using a free M0 cluster:

1. Go to your cluster
2. Click **"Browse Collections"**
3. Verify you can see data (this confirms cluster is working)
4. If you can't access, the cluster might need recreation

---

## ✅ Solution 7: Create New MongoDB Atlas Cluster (If needed)

If your cluster doesn't exist or is corrupted:

### Quick Setup:

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com
2. **Create Free Account** (if needed)
3. Click **"Build a Database"**
4. Choose **"M0 Free"** tier
5. Select closest **region** (AWS, Google Cloud, or Azure)
6. Click **"Create Cluster"**
7. Create **Database User**:
   - Username: `yash1010`
   - Password: `Beuaht4B5yJ1KnHx`
8. **Add IP Address**: Select "Allow Access from Anywhere"
9. Click **"Connect"** → **"Connect your application"**
10. **Copy connection string** and update `.env.local`

---

## ✅ Solution 8: Use Local MongoDB (Alternative)

If MongoDB Atlas keeps failing, use local MongoDB:

### Install MongoDB Locally:

**Windows:**

```powershell
# Download from: https://www.mongodb.com/try/download/community
# Or use chocolatey:
choco install mongodb
```

**Mac:**

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Update .env.local:

```env
MONGODB_URI=mongodb://localhost:27017/portfolio
```

---

## 🔧 Quick Checklist

Before asking for help, verify:

- [ ] MongoDB Atlas IP whitelist includes your IP
- [ ] Cluster is active (not paused/deleted)
- [ ] Password is correct in connection string
- [ ] Network allows connections to MongoDB Atlas
- [ ] Test endpoint (`/api/test-db`) shows specific error
- [ ] `.env.local` file exists in root directory
- [ ] Dev server restarted after `.env.local` changes

---

## 🎯 Most Likely Solution

**90% of the time, this error is fixed by:**

1. Going to MongoDB Atlas → Network Access
2. Adding your current IP address (or 0.0.0.0/0 for development)
3. Waiting 1-2 minutes
4. Restarting dev server
5. Trying to log in again

---

## 📞 Still Not Working?

If none of these work, check:

1. **Test endpoint output**: http://localhost:3000/api/test-db
2. **Server console logs** (check terminal where `npm run dev` is running)
3. **Browser console** (F12 → Console tab)

Share the error messages from these locations for more specific help!

---

## 📝 Current Configuration

Your current setup:

- **MongoDB URI**: `mongodb+srv://yash1010:****@yash.sedi2.mongodb.net`
- **Admin Email**: `admin@yashrana.online`
- **Admin Password**: `admin123`

After connection is fixed, access admin panel at:

- **Login**: http://localhost:3000/admin
- **Dashboard**: http://localhost:3000/admin/dashboard
