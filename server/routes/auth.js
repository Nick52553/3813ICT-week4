// server/routes/auth.js
const express = require('express');
const router = express.Router();
const User = require('../models/user');

const users = [
  new User('jsmith', '1990-01-01', 34, 'jsmith@mail.com', 'password1', false),
  new User('agreen', '1995-05-12', 29, 'agreen@mail.com', 'password2', false),
  new User('bwhite', '1988-11-23', 36, 'bwhite@mail.com', 'password3', false)
];

router.post('/', (req, res) => {
  const { username, password } = req.body;

  const found = users.find(
    u => u.username === username && u.password === password
  );

  if (found) {
    res.send({
      username: found.username,
      birthdate: found.birthdate,
      age: found.age,
      email: found.email,
      valid: true
    });
  } else {
    res.send({ valid: false });
  }
});

module.exports = router;