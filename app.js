const express = require('express')
const session = require('express-session')

const app = express()

// User config
const USER = {
    username: 'admin',
    password: '1234'
}

// Middleware
app.use(express.urlencoded({ extended: true }))




app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true
}))

// Cache control middleware
app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private')
    res.set('Pragma', 'no-cache')
    res.set('Expires', '0')
    next()
})

// Set EJS
app.set('view engine', 'ejs')


// Login Page
app.get('/', (req, res) => {

    if (req.session.user) {
        return res.redirect('/home')
    }

    const error = req.query.error

    res.render('login', { error })
})


// Handle Login
app.post('/login', (req, res) => {

    const { username, password } = req.body

    if (username === USER.username &&
        password === USER.password) {

        req.session.user = username
        res.redirect('/home')

    } else {

        res.redirect('/?error=1')
    }
})


// Protected Home
app.get('/home', (req, res) => {

    if (req.session.user) {

        res.render('home', {
            user: req.session.user
        })

    } else {

        res.redirect('/')
    }
})


// Logout
app.post('/logout', (req, res) => {

    req.session.destroy(() => {
        res.redirect('/')
    })
})


// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000')
})