const adminService = require('../services/adminService');

const addStore = async (req, res) => {
  try {
    const store = await adminService.addStore(req.body);
    res.status(201).json(store);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const addUser = async (req, res) => {
  try {
    const user = await adminService.addUser(req.body);
    res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const stats = await adminService.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const listUsers = async (req, res) => {
  try {
    const users = await adminService.listUsers(req.query);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const listStores = async (req, res) => {
  try {
    const stores = await adminService.listStores(req.query);
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addStore, addUser, getDashboardStats, listUsers, listStores };
