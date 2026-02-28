const exprees = require('express');
const actorController = require('../controllers/actorController');
const authenticateToken = require('../middleware/authMiddleware');

const router = exprees.Router();

router.get('/search', authenticateToken, actorController.getBykeyword);
router.get('/:id', authenticateToken, actorController.getById);
router.post('/', authenticateToken, actorController.create);
router.put('/', authenticateToken, actorController.update);
router.delete('/:id', authenticateToken, actorController.delete);


module.exports = router;