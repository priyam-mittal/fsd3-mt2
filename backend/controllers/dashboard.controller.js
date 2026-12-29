const Item = require('../models/Item');

const getDashboard = async (req, res) => {
  try {
    const [total, lost, found, open, returned] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Returned' })
    ]);
    res.json({ total, lost, found, open, returned });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboard };
