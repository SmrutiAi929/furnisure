# Quick Start Guide - Data Capture Testing

## 🚀 Start in 3 Steps

### Step 1: Run the App
```bash
npm run dev
```

### Step 2: Open Browser Console
- Press **F12** in your browser
- Go to **Console** tab
- Keep it open to see logs

### Step 3: Test Data Capture
1. Click **"Connect"** button
2. Wait for: `[App] 🎯 Data capture is now active and ready!`
3. Start talking!

---

## 💬 What to Say

Just speak naturally! Here are examples:

| What You Say | What Gets Captured |
|--------------|-------------------|
| "My name is Singh" | ✅ full_name: "Singh" |
| "Call me at +971 55 091 2305" | ✅ phone_number: "+971 55 091 2305" |
| "I need it for 6 months" | ✅ rental_duration: "6 months" |
| "My budget is AED 2500" | ✅ budget_range: "AED 2500" |
| "I'm in Dubai Marina" | ✅ location: "Dubai Marina" |
| "Email me at john@test.com" | ✅ email_address: "john@test.com" |

---

## 👀 What to Watch

### In Console (F12):
Look for these logs when you provide information:
```
[Furnisure Data Capture] Type: full_name, Value: Singh
[FurnisureDataContext] ✅ Successfully captured full_name: Singh
```

### In UI (Right Panel):
- **Status changes**: Pending (yellow) → Captured (green)
- **Progress bar**: Increases with each capture
- **Data value**: Shows what was captured

---

## ✅ Success Checklist

Your data capture is working if:
- ✅ Console shows capture logs when you speak
- ✅ UI updates immediately 
- ✅ Status changes from Pending to Captured
- ✅ Progress bar increases
- ✅ No error logs (❌) appear

---

## 🎤 Full Test Conversation

Try this complete conversation:

```
You: "Hello"
Agent: [Greets you]

You: "My name is Rajesh Singh"
✅ Captures: full_name

You: "Phone is +971 55 091 2305"
✅ Captures: phone_number

You: "2-bedroom apartment in Dubai Marina"
✅ Captures: property_type, location

You: "I need it for 6 months"
✅ Captures: rental_duration

You: "Budget is AED 2500"
✅ Captures: budget_range

You: "Email me at rajesh@test.com"
✅ Captures: email_address
```

**Result:** 6+ fields should now show "Captured" (green) in the UI!

---

## 📥 Download Your Data

1. Click **"Download"** button in the right panel
2. Opens: `furnisure-rental-data-[timestamp].json`
3. See all captured data in JSON format

---

## 🐛 Quick Troubleshooting

### No logs appearing?
- Press F12, refresh page
- Check you clicked "Connect"

### Data not capturing?
- Look for errors (❌) in console
- Disconnect and reconnect
- Speak clearly and naturally

### UI not updating?
- Check right panel is expanded
- Verify "Furnisure" scenario is selected
- Refresh page if needed

---

## 📚 More Details

- **Full testing guide**: TESTING_DATA_CAPTURE.md
- **Technical details**: DATA_CAPTURE_IMPROVEMENTS.md
- **System overview**: DYNAMIC_DATA_CAPTURE.md

---

## 🎯 Remember

**The system captures data AUTOMATICALLY when you speak naturally!**

No need to follow a script - just have a normal conversation about furniture rental. The AI agent will capture all the relevant information dynamically.

🎉 **Your data capture is 100% dynamic and production-ready!**



