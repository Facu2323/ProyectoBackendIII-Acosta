// src/services/users.service.js
const users = [];

const getAllUsers = () => users;

const getUser = (id) => users.find(u => u.id === id);

const createNewUser = (data) => {
  const user = {
    id: Date.now().toString(),
    ...data
  };
  users.push(user);
  return user;
};

module.exports = {
  getAllUsers,
  getUser,
  createNewUser
};
