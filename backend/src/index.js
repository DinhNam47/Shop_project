const express = require("express");
const app = express();
const port = 4000;
const path = require("path");
const cors = require("cors");
app.use(cors()); 
app.use(express.json());
app.use('/public/images', express.static(path.join(__dirname, '../public/images')));    
app.use(express.urlencoded({ extended: true }));
app.use("/api", require("./routes/api"));

app.get("/", (req, res) => {
  res.send("Chào mừng đến với shop");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
