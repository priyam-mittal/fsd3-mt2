const Item = require('../models/Item');

const createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, status: 'Open' });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.reportType) filter.reportType = req.query.reportType;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.itemName = { $regex: req.query.search, $options: 'i' };
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item report not found' });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: 'Invalid item ID' });
  }
};

const updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: 'Item report not found' });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item report not found' });
    res.json({ message: 'Item report deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Invalid item ID' });
  }
};

module.exports = { createItem, getItems, getItemById, updateItem, deleteItem };
