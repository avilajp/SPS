const { Router } = require("express");
const jwt = require("jsonwebtoken");

const routes = Router();

const JWT_SECRET = process.env.JWT_SECRET || "sps-secret";

let nextUserId = 2;

const users = [
  {
    id: 1,
    name: "admin",
    email: "admin@spsgroup.com.br",
    type: "admin",
    password: "1234",
  },
];

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token não informado." });
  }

  const [, token] = authHeader.split(" ");

  if (!token) {
    return res.status(401).json({ message: "Token inválido." });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido ou expirado." });
  }
}

routes.get("/", (req, res) => {
  res.json({ message: "SPS API" });
});

routes.post("/auth", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "E-mail e senha são obrigatórios." });
  }

  const user = users.find(
    (item) => item.email === email && item.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Credenciais inválidas." });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, type: user.type },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.json({ token, user: sanitizeUser(user) });
});

routes.use(authenticate);

routes.get("/users", (req, res) => {
  return res.json(users.map(sanitizeUser));
});

routes.get("/users/:id", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "Usuário não encontrado." });
  }

  return res.json(sanitizeUser(user));
});

routes.post("/users", (req, res) => {
  const { email, name, nome, type, password } = req.body;
  const userName = name || nome;

  if (!email || !userName || !type || !password) {
    return res.status(400).json({
      message: "E-mail, nome, tipo e senha são obrigatórios.",
    });
  }

  const emailAlreadyExists = users.some((item) => item.email === email);

  if (emailAlreadyExists) {
    return res.status(409).json({ message: "E-mail já cadastrado." });
  }

  const user = {
    id: nextUserId,
    name: userName,
    email,
    type,
    password,
  };

  nextUserId += 1;
  users.push(user);

  return res.status(201).json(sanitizeUser(user));
});

routes.put("/users/:id", (req, res) => {
  const { email, name, nome, type, password } = req.body;
  const userName = name || nome;
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "Usuário não encontrado." });
  }

  if (!email || !userName || !type) {
    return res.status(400).json({
      message: "E-mail, nome e tipo são obrigatórios.",
    });
  }

  const emailAlreadyExists = users.some(
    (item) => item.email === email && item.id !== user.id
  );

  if (emailAlreadyExists) {
    return res.status(409).json({ message: "E-mail já cadastrado." });
  }

  user.email = email;
  user.name = userName;
  user.type = type;

  if (password) {
    user.password = password;
  }

  return res.json(sanitizeUser(user));
});

routes.delete("/users/:id", (req, res) => {
  const userIndex = users.findIndex((item) => item.id === Number(req.params.id));

  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuário não encontrado." });
  }

  users.splice(userIndex, 1);

  return res.status(204).send();
});

module.exports = routes;
