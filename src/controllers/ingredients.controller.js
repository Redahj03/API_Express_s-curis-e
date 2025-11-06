const { query, body, validationResult } = require('express-validator');
const Ingredient = require('../models/Ingredient');

const listValidators = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('q').optional().isString(),
];

async function list(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 10);
    const offset = (page - 1) * limit;
    const where = {};
    if (req.query.q) where.name = { $regex: req.query.q, $options: 'i' };
    const [total, data] = await Promise.all([
      Ingredient.countDocuments(where),
      Ingredient.find(where).skip(offset).limit(limit).sort({ createdAt: -1 }),
    ]);
    res.json({ page, limit, total, data });
  } catch (err) { next(err); }
}

const createValidators = [
  body('name').isString().isLength({ min: 1 }),
  body('unit').optional().isString(),
  body('tags').optional().isArray(),
];

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const doc = await Ingredient.create(req.body);
    res.status(201).json(doc);
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const doc = await Ingredient.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const doc = await Ingredient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const doc = await Ingredient.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { list, listValidators, create, createValidators, getById, update, remove };

