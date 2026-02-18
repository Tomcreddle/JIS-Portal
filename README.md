# 🏥 JISCare Employee Portal

Modern day off request portal with beautiful design!

## 📦 Installation

1. **Extract the ZIP file**
2. **Open folder in terminal/command prompt**
3. **Install dependencies:**
   ```
   npm install
   ```
4. **Start server:**
   ```
   npm start
   ```
5. **Open browser:**
   ```
   http://localhost:3000
   ```

## 📁 Files

```
jiscare-final/
├── public/
│   ├── index.html    ← Main page
│   ├── style.css     ← Beautiful design
│   └── script.js     ← Logic + webhook
├── package.json      ← Dependencies
└── server.js         ← Express server
```

## 🎨 Features

✅ Beautiful gradient design  
✅ Animated stats cards  
✅ Real-time conflict checking  
✅ Alternative date suggestions  
✅ Mobile responsive  
✅ Loading animations  
✅ Success/error alerts  

## 🔧 Configuration

Edit `public/script.js` line 1 to change webhook URL:

```javascript
const WEBHOOK_URL = 'YOUR_WEBHOOK_URL_HERE';
```

## 🚀 Deployment

**Render:**
1. Push to GitHub
2. Connect to Render
3. Deploy as Web Service

**Netlify:**
1. Drag & drop `public` folder
2. Deploy

## ⚡ Commands

- `npm start` - Start server
- `CTRL+C` - Stop server

## 🎉 Done!

Portal ready at: http://localhost:3000
