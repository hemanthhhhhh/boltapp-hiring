const express = require('express')
const router = express.Router()
const submitCheckout = require('../controllers/checkoutController')

router.post('/', submitCheckout)

module.exports = router