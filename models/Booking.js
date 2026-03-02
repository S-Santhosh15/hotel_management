const mongoose= require('mongoose');

const bookingSchema=  new mongoose.Schema({
    custName: {
        required: true,
        type: String
    },
    hotelID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hotel",
        required: true
    },
    checkIn: {
        type: Date,
        requied: true
    },
    checkOut: {
        type: Date,
        required: true
    }
}, {timestamps: true});

module.exports= mongoose.model('Booking', bookingSchema);