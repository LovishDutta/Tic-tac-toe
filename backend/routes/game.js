const {Router} = require('express')
const {roomJoining,roomCreation} = require('../controllers/game.js')
const checkIfLoggedIn = require('../middleware/auth.js')

const router= Router()

router.post('/create',checkIfLoggedIn,roomCreation)
router.post('/join',checkIfLoggedIn,roomJoining)

module.exports= router