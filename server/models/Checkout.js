const mongoose = require('mongoose')

const checkOutSchema = new mongoose.Schema({
    email: {type: String, required: true},
    phone: {type: Number, required: true},
    shippingAddress: {type: String, required: true},
    userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null}
})

module.exports = mongoose.model('Checkout', checkOutSchema)