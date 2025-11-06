const express = require('express');
const auth = require('../middlewares/auth');
const { requireRole } = require('../middlewares/roles');
const ctrl = require('../controllers/recipes.controller');

const router = express.Router();

router.get('/', ctrl.listValidators, ctrl.list);
router.get('/:id', ctrl.getById);

// Protégé par JWT
router.post('/', auth, ctrl.createValidators, ctrl.create);
router.put('/:id', auth, requireRole('admin'), ctrl.update);
router.delete('/:id', auth, requireRole('admin'), ctrl.remove);

module.exports = router;


