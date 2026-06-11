const {Router} = require('express')
const {userLogin,userSignin,profileAnalytics} = require('../controllers/user.js')
const checkIfLoggedIn = require('../middleware/auth.js')

const router= Router()

router.post('/login',userLogin)
router.post('/signin',userSignin)
router.get('/profile',checkIfLoggedIn,profileAnalytics)

module.exports= router