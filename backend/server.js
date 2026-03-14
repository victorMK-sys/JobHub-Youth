const connectDB = require('./config/db')
const express = require('express')
const cors = require('cors')
const { verifyToken } = require('./middleware/auth')
require('dotenv').config()

const PORT = process.env.PORT
const HOST = process.env.HOST || "0.0.0.0"
const app = express()

connectDB()

const corsOptions = {
  origin: ["https://jobhub-youth-web.onrender.com", "http://localhost:5173"],
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}

app.use(cors(corsOptions))
app.use(express.json())

app.use('/api/users/me', require('./routes/me'))
app.use('/api/jobs', require('./routes/jobRoutes'))
app.use('/api/users', require('./routes/userRoutes'))
app.use('/api/auth', require('./routes/authRoutes'))

app.listen(PORT, HOST, () => console.log(`Server running on http://${HOST}:${PORT}`))