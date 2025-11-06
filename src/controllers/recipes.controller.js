const { query, body, validationResult } = require('express-validator');
const Recipe = require('../models/Recipe');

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
    if (req.query.q) where.title = { $regex: req.query.q, $options: 'i' };

    const [total, data] = await Promise.all([
      Recipe.countDocuments(where),
      Recipe.find(where).skip(offset).limit(limit).sort({ createdAt: -1 }),
    ]);
    res.json({ page, limit, total, data });
  } catch (err) { next(err); }
}

const createValidators = [
  body('title').isString().isLength({ min: 1 }),
  body('description').optional().isString(),
  body('tags').optional().isArray(),
];

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const recipe = await Recipe.create({ ...req.body, author: req.user.id });
    res.status(201).json(recipe);
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const r = await Recipe.findById(req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json(r);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const r = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json(r);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const r = await Recipe.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = {
  list, listValidators, create, createValidators, getById, update, remove,
};


