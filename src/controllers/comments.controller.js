const { query, body, validationResult } = require('express-validator');
const Comment = require('../models/Comment');

const listValidators = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('recipeId').optional().isString(),
];

async function list(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 10);
    const offset = (page - 1) * limit;
    const where = {};
    if (req.query.recipeId) where.recipe = req.query.recipeId;
    const [total, data] = await Promise.all([
      Comment.countDocuments(where),
      Comment.find(where).skip(offset).limit(limit).sort({ createdAt: -1 }),
    ]);
    res.json({ page, limit, total, data });
  } catch (err) { next(err); }
}

const createValidators = [
  body('recipe').isString(),
  body('content').isString().isLength({ min: 1 }),
];

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const doc = await Comment.create({ ...req.body, author: req.user.id });
    res.status(201).json(doc);
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const doc = await Comment.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const doc = await Comment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const doc = await Comment.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { list, listValidators, create, createValidators, getById, update, remove };

