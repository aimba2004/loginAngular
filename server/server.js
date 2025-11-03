// server/server.js
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET = 'mi_clave_secreta_jwt';

app.use(cors());
app.use(bodyParser.json());

// Ruta para registrar usuario
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;

  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: 'El usuario ya existe' });
  }

  users.push({ email, password });
  fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));

  return res.json({ message: 'Usuario registrado correctamente' });
});

// Ruta para login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const token = jwt.sign({ email }, SECRET, { expiresIn: '1h' });
  return res.json({ token });
});

// Ruta protegida (opcional)
app.get('/api/profile', verifyToken, (req, res) => {
  return res.json({ email: req.user.email, message: 'Acceso concedido' });
});

// Middleware para validar token
function verifyToken(req, res, next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).json({ message: 'Token requerido' });

  const token = header.split(' ')[1];
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Token inválido' });
    req.user = user;
    next();
  });
}

app.listen(PORT, () => {
  console.log(`✅ Servidor backend escuchando en http://localhost:${PORT}`);
});
