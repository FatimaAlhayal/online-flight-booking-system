const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const cookieSession = require('cookie-session');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();

// MySQL connection setup
const con = mysql.createConnection({
  host: "localhost",
  user: "sqluser",
  password: "password",  // Replace with your MySQL password
  database: "mydb"       // Replace with your database name
});

// Connect to MySQL
con.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database.');
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: false }));

// Cookie session middleware
app.use(
  cookieSession({
    name: 'session',
    keys: ['key1', 'key2'],
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  })
);

// Serve signin.html as homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'signin.html'));
});

// Handle form submission from signin.html (cookie version)
app.post('/submit-data', (req, res) => {
  const { name, pass } = req.body;

  // Save to regular cookies (demo only)
  res.cookie('userName', name);
  res.cookie('userPassword', pass);

  // Save to session
  req.session.userData = { name, pass };

  res.redirect('/home');
});

// Handle form submission (MySQL version - additional form)
app.post('/submit-student-data', function (req, res) {
  const name = req.body.firstName + ' ' + req.body.lastName;
  // Add your logic here
  res.send('Student data received');
});

// Handle form submission (MySQL version 2)
app.post('/submit-data-mysql', function (req, res) {
  const email = req.body.name;
  const password = req.body.pass;

  // Save to session
  req.session.userData = { email, password };

  // SQL query with parameterized values (prevents SQL injection)
  const sql = `INSERT INTO person_project (email, password) VALUES (?, ?)`;

  // NOTE: In real apps, hash passwords using bcrypt before storing
  con.query(sql, [email, password], function (err, result) {
    if (err) {
      console.error('Error inserting data:', err);
      return res.status(500).send('Failed to insert data.');
    }

    console.log('Record inserted');
    res.send(email + ' submitted successfully!');
    // res.redirect('/'); // Optional redirect
  });
});

// Serve home.html after login
app.get('/home', (req, res) => {
  const { userName } = req.cookies;
  const userData = req.session.userData;

  if (userName || userData) {
    res.sendFile(path.join(__dirname, 'public', 'home.html'));
  } else {
    res.redirect('/');
  }
});

// Get user info from cookies
app.get('/getuserinfo', (req, res) => {
  res.json({
    userName: req.cookies.userName || '',
    userEmail: req.cookies.userEmail || '',
  });
});

// Get session data
app.get('/getuser', (req, res) => {
  const userData = req.session.userData || {};
  res.json(userData);
});

// Read (Get all users from MySQL)
app.get('/users', function (req, res) {
  const sql = "SELECT * FROM person_project";

  con.query(sql, function (err, results) {
    if (err) {
      console.error('Error fetching data:', err);
      return res.status(500).send('Failed to fetch data.');
    }
    res.json(results);
  });
});

// Logout and clear cookies/session
app.get('/logout', (req, res) => {
  res.clearCookie('userName');
  res.clearCookie('userPassword');
  req.session = null;
  res.send(`
    <h1>You have been logged out successfully.</h1>
    <a href="/">Return to Sign In</a>
  `);
});

// 404 error handler
app.get('*', (req, res) => {
  res.status(404).send('Resource not found');
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
