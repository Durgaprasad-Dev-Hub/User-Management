const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const employeeRoutes = require('./routes/employeeRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URI =
  process.env.MONGODB_URL || 'mongodb://localhost:27017/employee_db'

app.use(express.json())
app.use('/employees', employeeRoutes)

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
  })
  .then(() => {
    console.log('Connected to MongoDB')
  })
  .catch(err => {
    console.error('MongoDB connection error:', err)
  })

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

module.exports = app
