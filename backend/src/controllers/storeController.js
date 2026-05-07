const storeService = require('../services/storeService');

const listStoresForUsers = async (req, res) => {
  try {
    const stores = await storeService.listStoresForUsers(req.user.id, req.query);
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitRating = async (req, res) => {
  try {
    const { storeId, score } = req.body;
    const rating = await storeService.submitRating(req.user.id, storeId, score);
    res.json(rating);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { listStoresForUsers, submitRating };
