const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// قاعدة بيانات مؤقتة في الذاكرة
let data = [];

// إضافة عنصر
app.post("/add", (req, res) => {
  const item = req.body.item;
  if (item) {
    data.push(item);
    res.json({ success: true, data });
  } else {
    res.json({ success: false, message: "No item provided" });
  }
});

// عرض كل العناصر
app.get("/list", (req, res) => {
  res.json(data);
});

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
