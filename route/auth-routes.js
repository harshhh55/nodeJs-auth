const express = require('express');
const {registerUser, loginUser, changePassword} = require('../controllers/auth-controller');
const router = express.Router();
//middleware 
const authMiddleware = require('../middleware/auth-middleware')

// all routes are releted to authentication & autherization
router.post('/register', registerUser);
router.post("/login", loginUser);

router.post('/change-password', authMiddleware, changePassword)

module.exports = router;