# Testing Data Capture - Furnisure Voice Agent

## 🎯 Purpose
This guide helps you test and verify that the Furnisure voice agent is capturing customer data correctly during conversations.

---

## ✅ What Was Enhanced

### 1. **Better Error Handling**
- Added try-catch blocks in tool execution
- Clear error messages if capture fails
- Logs show exactly what's happening

### 2. **Enhanced Logging**
All data capture now logs with emojis for easy tracking:
- 🔵 = Data capture initiated
- ✅ = Successfully captured
- 🔄 = Updating existing data
- ➕ = Adding new data point
- ❌ = Error occurred
- 🔍 = Verification in progress
- ⚠️ = Needs correction

### 3. **Strengthened Agent Instructions**
- Agent MUST capture data IMMEDIATELY when customer provides it
- Clear examples of correct vs incorrect behavior
- Step-by-step instructions with explicit capture points

### 4. **Context Verification**
- Logs verify capture functions are available before connecting
- Shows all context keys being passed to agent

---

## 🧪 How to Test

### Step 1: Start the Application
```bash
npm run dev
```

### Step 2: Open Browser Console
1. Open your browser (Chrome/Edge recommended)
2. Press F12 to open DevTools
3. Go to the "Console" tab
4. You'll see all the logging here

### Step 3: Connect to Voice Agent
1. Click the **"Connect"** button in the UI
2. Look for these logs in console:
```
[App] 🔍 Verifying context functions before connection:
[App] - captureFurnisureData: function
[App] - verifyFurnisureData: function
[App] - preferredLanguage: English
[App] 📦 Context keys being passed: ['addTranscriptBreadcrumb', 'preferredLanguage', ...]
[App] ✅ Connected successfully with language preference: English
[App] 🎯 Data capture is now active and ready!
```

### Step 4: Start Conversation
Say or type: **"Hello"**

The agent should greet you warmly.

### Step 5: Provide Information & Watch Logs

#### Test 1: Name Capture
**You say:** "My name is Rajesh Singh"

**Expected logs:**
```
[Furnisure Data Capture] Type: full_name, Value: Rajesh Singh
[FurnisureDataContext] 🔵 Capturing data - Type: full_name, Value: Rajesh Singh
[FurnisureDataContext] 🔄 Updating existing full_name from "" to "Rajesh Singh"
[FurnisureDataContext] ✅ Successfully captured full_name: Rajesh Singh
[Furnisure Data] ✅ Successfully captured full_name
```

**UI should show:** Full Name status changes from "Pending" (yellow) to "Captured" (green)

---

#### Test 2: Phone Number Capture
**You say:** "My phone is +971 55 091 2305"

**Expected logs:**
```
[Furnisure Data Capture] Type: phone_number, Value: +971 55 091 2305
[FurnisureDataContext] 🔵 Capturing data - Type: phone_number, Value: +971 55 091 2305
[FurnisureDataContext] 🔄 Updating existing phone_number from "" to "+971 55 091 2305"
[FurnisureDataContext] ✅ Successfully captured phone_number: +971 55 091 2305
[Furnisure Data] ✅ Successfully captured phone_number
```

**UI should show:** Phone Number status → "Captured" (green), displays "+971 55 091 2305"

---

#### Test 3: Multiple Data Points at Once
**You say:** "I need furniture for my 2-bedroom apartment in Dubai Marina for 6 months"

**Expected logs:**
```
[Furnisure Data Capture] Type: property_type, Value: 2-bedroom apartment
[FurnisureDataContext] 🔵 Capturing data - Type: property_type, Value: 2-bedroom apartment
[FurnisureDataContext] ✅ Successfully captured property_type: 2-bedroom apartment

[Furnisure Data Capture] Type: location, Value: Dubai Marina
[FurnisureDataContext] 🔵 Capturing data - Type: location, Value: Dubai Marina
[FurnisureDataContext] ✅ Successfully captured location: Dubai Marina

[Furnisure Data Capture] Type: rental_duration, Value: 6 months
[FurnisureDataContext] 🔵 Capturing data - Type: rental_duration, Value: 6 months
[FurnisureDataContext] ✅ Successfully captured rental_duration: 6 months
```

**UI should show:** 3 fields change to "Captured" (green)

---

#### Test 4: Budget Capture
**You say:** "My budget is AED 2500 per month"

**Expected logs:**
```
[Furnisure Data Capture] Type: budget_range, Value: AED 2500
[FurnisureDataContext] 🔵 Capturing data - Type: budget_range, Value: AED 2500
[FurnisureDataContext] ✅ Successfully captured budget_range: AED 2500
```

**UI should show:** Budget Range → "Captured", displays "AED 2500"

---

#### Test 5: Email Capture
**You say:** "Email me at john.smith@example.com"

**Expected logs:**
```
[Furnisure Data Capture] Type: email_address, Value: john.smith@example.com
[FurnisureDataContext] 🔵 Capturing data - Type: email_address, Value: john.smith@example.com
[FurnisureDataContext] ✅ Successfully captured email_address: john.smith@example.com
```

**UI should show:** Email Address → "Captured", displays "john.smith@example.com"

---

## 📊 What to Watch in the UI

### Agent Visualizer Panel (Right Side)
1. **Data Collection Progress Bar**
   - Should increase as data is captured
   - Shows percentage (e.g., "5/15 (33%)")

2. **Data Point List**
   - Each item shows:
     - Icon (phone, email, home, etc.)
     - Label (Full Name, Phone Number, etc.)
     - Value (if captured)
     - Status badge:
       - 🟡 **Pending** - Not yet captured
       - 🟢 **Captured** - Agent captured it
       - 🟢 **Verified** - Customer confirmed it

3. **Real-time Updates**
   - Fields should update INSTANTLY when data is captured
   - No page refresh needed
   - Smooth transition from Pending → Captured

---

## 🔍 Troubleshooting

### Issue: No logs appearing
**Solution:** 
- Open browser console (F12)
- Refresh the page
- Ensure you're connected to the agent

### Issue: Data not capturing
**Look for these logs:**
```
[Furnisure] ❌ Capture function not available in context
```
**Solution:**
- Check that you're using the "Furnisure" scenario
- Disconnect and reconnect
- Check browser console for errors

### Issue: Context functions not available
**Look for:**
```
[App] - captureFurnisureData: undefined
```
**Solution:**
- This means the context provider isn't loaded
- Check that FurnisureDataProvider wraps the app in layout.tsx
- Restart the development server

### Issue: Agent not calling capture tool
**What to check:**
- Is the agent actually understanding the customer?
- Check transcript to see what the agent heard
- Try being more explicit: "My name is John" instead of just "John"

---

## ✅ Success Criteria

Your data capture is working correctly if:

1. ✅ **Console shows logs** for every data capture attempt
2. ✅ **UI updates immediately** when data is captured
3. ✅ **Status changes** from Pending → Captured
4. ✅ **Values display correctly** in the data point list
5. ✅ **Progress bar increases** with each captured item
6. ✅ **No error logs** (❌) in the console
7. ✅ **Download button** works and creates JSON file with all captured data

---

## 🎤 Complete Test Conversation

Here's a full conversation to test all data points:

```
Agent: "Hello! Welcome to FurniSure Rentals..."

You: "Hi, I need furniture for long-term rental"
→ ✅ Captures: rental_type

You: "My name is Rajesh Singh"
→ ✅ Captures: full_name

You: "My phone number is +971 55 091 2305"
→ ✅ Captures: phone_number

You: "It's for a 2-bedroom apartment"
→ ✅ Captures: property_type

You: "In Dubai Marina"
→ ✅ Captures: location

You: "I need it for 6 months"
→ ✅ Captures: rental_duration

You: "My budget is AED 2500 per month"
→ ✅ Captures: budget_range

You: "I need living room and bedroom furniture"
→ ✅ Captures: furniture_categories

You: "Modern style"
→ ✅ Captures: style_preference

You: "Starting from November 1st"
→ ✅ Captures: start_date

You: "Email me at rajesh@example.com"
→ ✅ Captures: email_address

You: "Deliver to Building 5, Dubai Marina"
→ ✅ Captures: delivery_address

You: "Contact me via WhatsApp"
→ ✅ Captures: contact_preference

You: "I need pet-friendly furniture"
→ ✅ Captures: special_requirements

You: "I found you on Google"
→ ✅ Captures: referral_source
```

**Final Result:** All 15 data points should show as "Captured" (green) in the UI!

---

## 📥 Download Captured Data

1. Click the **"Download"** button in the Agent Visualizer panel
2. A JSON file will download: `furnisure-rental-data-[timestamp].json`
3. Open it and verify all captured data is there:

```json
{
  "timestamp": "2025-10-16T...",
  "service": "FurniSure Rentals - Dubai UAE",
  "data": {
    "full_name": {
      "value": "Rajesh Singh",
      "verified": false,
      "capturedAt": "2025-10-16T..."
    },
    "phone_number": {
      "value": "+971 55 091 2305",
      "verified": false,
      "capturedAt": "2025-10-16T..."
    },
    // ... all other fields
  }
}
```

---

## 🚀 Summary

Your data capture system is **fully dynamic** and **production-ready**:
- ✅ Captures data from real conversations
- ✅ No hardcoded values
- ✅ Real-time UI updates
- ✅ Comprehensive error handling
- ✅ Detailed logging for debugging
- ✅ Verification system
- ✅ Data export functionality

**The agent will capture ALL data the customer provides during natural conversation!** 🎉



