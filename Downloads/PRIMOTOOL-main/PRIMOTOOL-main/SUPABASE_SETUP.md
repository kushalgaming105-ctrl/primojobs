# Supabase Database Setup

## ✅ **Environment Already Configured**
Your Supabase credentials are set in `.env.local`:
- **Project URL**: https://welinczhupspzssxhhow.supabase.co
- **Anon Key**: Configured

## 🚀 **Required Setup Steps**

### **Step 1: Set Up Database Schema**
1. **Go to Supabase Dashboard**: https://welinczhupspzssxhhow.supabase.co
2. **Click "SQL Editor"** in the left sidebar
3. **Copy the entire contents** of `database/schema.sql`
4. **Paste it into the SQL Editor**
5. **Click "RUN"** to execute

### **Step 2: Verify Setup**
1. **Refresh your admin page**: http://localhost:5173/admin
2. **Open browser console** (F12)
3. **Run test**: `testSupabaseConnection()`
4. **Should see**: "✅ Supabase connection test passed!"

## 🎯 **What the Schema Creates**
- **6 job categories** (Engineering, Design, Product, Marketing, Sales, Operations)
- **8 sample job listings** with company logos
- **Proper database relationships** and indexes
- **Row Level Security** policies

## ⚠️ **Important Notes**
- **No localStorage fallback** - Supabase is required
- **All data stored in Supabase** only
- **Real-time database operations**
- **Proper error handling** for connection issues

## 🔧 **Troubleshooting**

### If you see "Database connection failed":
1. **Check internet connection**
2. **Verify Supabase project is active**
3. **Ensure schema was executed successfully**
4. **Check browser console for specific errors**

### If jobs don't load:
1. **Run the SQL schema** in Supabase dashboard
2. **Check for syntax errors** in the SQL execution
3. **Verify sample data was inserted**

## ✅ **Success Indicators**
- Admin panel loads without errors
- Jobs appear in the management table
- Create/Edit/Delete operations work
- Console shows successful database operations

**Once set up, all admin operations will work directly with Supabase!**