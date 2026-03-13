const express = require('express');
require('dotenv').config();
const cors = require('cors');
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");


const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/posts", postRoutes);

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get('/', (req,res) => {
   res.send('crud api is running')
})
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`server is running on port ${PORT}`));

