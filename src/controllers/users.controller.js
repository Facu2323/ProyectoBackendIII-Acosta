// src/controllers/users.controller.js
const {
  getAllUsers,
  getUser,
  createNewUser
} = require('../services/users.service');

const getUsers = (req, res) => {
  const users = getAllUsers();
  res.json({ status: 'success', payload: users });
};

const getUserById = (req, res) => {
  const { uid } = req.params;
  const user = getUser(uid);

  if (!user) {
    return res.status(404).json({ status: 'error', message: 'User not found' });
  }

  res.json({ status: 'success', payload: user });
};

const createUser = (req, res) => {
  const newUser = createNewUser(req.body);
  res.status(201).json({ status: 'success', payload: newUser });
};

module.exports = {
  getUsers,
  getUserById,
  createUser
};
