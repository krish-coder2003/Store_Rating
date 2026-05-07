const express = require('express');
const { register, login, updatePassword } = require('../controllers/authController');
const { addStore, addUser, getDashboardStats, listUsers, listStores } = require('../controllers/adminController');
const { listStoresForUsers, submitRating } = require('../controllers/storeController');
const { getOwnerDashboard } = require('../controllers/ownerController');
const { auth, authorize } = require('../middlewares/auth');

const router = express.Router();

// Auth Routes
router.post('/auth/register', register);
router.post('/auth/login', login);
router.put('/auth/update-password', auth, updatePassword);

// Admin Routes
router.post('/admin/add-store', auth, authorize('ADMIN'), addStore);
router.post('/admin/add-user', auth, authorize('ADMIN'), addUser);
router.get('/admin/stats', auth, authorize('ADMIN'), getDashboardStats);
router.get('/admin/users', auth, authorize('ADMIN'), listUsers);
router.get('/admin/stores', auth, authorize('ADMIN'), listStores);

// User Routes
router.get('/user/stores', auth, authorize('USER'), listStoresForUsers);
router.post('/user/rate', auth, authorize('USER'), submitRating);

// Owner Routes
router.get('/owner/dashboard', auth, authorize('OWNER'), getOwnerDashboard);

module.exports = router;
