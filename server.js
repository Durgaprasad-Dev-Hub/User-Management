const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const userRoutes = require('./routes/userRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URL =
  process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/user_management_db'

app.use(express.json())

app.use('/users', userRoutes)

mongoose
  .connect(MONGODB_URL, {dbName: 'user_management_db'})
  .then(() => {
    console.log('Connected to MongoDB (user_management_db)')
    if (process.env.NODE_ENV !== 'test') {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
      })
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message)
  })

module.exports = app
