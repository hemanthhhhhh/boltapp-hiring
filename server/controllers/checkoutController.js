const Checkout = require('../models/Checkout')
const User = require('../models/User')

async function submitCheckout(req, res) {

    try {
        const {email, phone, shippingAddress, userId} = req.body
        if(!email || !phone || !shippingAddress) {
            return res.status(400).json({error: "All fields are required"})
        }
        
        const checkout = await Checkout.create({
            email,
            phone,
            shippingAddress,
            userId: userId || null
        })

        return res.status(201).json({
            message: "Checkout successful",
            checkoutId: checkout._id
        })
    }
    catch(err) {
        console.log(err)
        return res.status(500).json({err: "Checkout went wrong"})
    }
}

module.exports = submitCheckout