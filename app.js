require('dotenv').config();

const express = require('express');
const connectDB = require('./config/database');

const productRoute = require('./routes/productRoute');
const userRoute = require('./routes/userRoute')

const app = express();

app.use(express.json());

// DB
connectDB();

// Routes
app.use('/api', productRoute);
app.use('/api', userRoute)

// app.listen(process.env.PORT, () => {
//     console.log(`Server running on port ${process.env.PORT}`);
// });
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server error"
  });
});