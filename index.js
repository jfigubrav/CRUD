const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const helmet = require('helmet')

const db = require('./queries')
const app = express()
const port = 3000

// Security & Middleware
app.use(helmet())
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Routes
app.get('/', (req, res) => {
  res.json({ info: 'Node.js, Express, and Postgres API' })
})

app.get('/users', db.getUsers)
app.get('/users/:id', db.getUserById)
app.post('/users', db.createUser)
app.put('/users/:id', db.updateUser)
app.delete('/users/:id', db.deleteUser)

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(500).send('Internal Server Error')
})

// Start server
app.listen(port, () => {
  console.log(`App running on port ${port}.`)
})