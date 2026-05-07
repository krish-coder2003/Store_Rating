const ownerService = require('../services/ownerService');

const getOwnerDashboard = async (req, res) => {
  try {
    const data = await ownerService.getDashboard(req.user.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getOwnerDashboard };
