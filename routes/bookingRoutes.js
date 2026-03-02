const express= require('express');
const router= express.Router();
const Booking= require('../models/Booking');
const Hotel= require('../models/Hotel');

//adding item
router.post('/', async(req, res)=>{
    try{
        const {custName, hotelID, checkIn, checkOut}= req.body;

        //hotel finding
        const hotel= await Hotel.findById(hotelID);

        if(!hotel){
            return res.status(404).json({ message: "no hotel with the id"});
        }

        //checking availabe rooms
        if(hotel.availableRooms<=0){
            return res.status(400).json({message: "no rooms available"});
        }

        console.log("Before", hotel.availableRooms);

        hotel.availableRooms -= 1;

        console.log("After", hotel.availableRooms);

        await hotel.save();

        const booking = new Booking({
            custName, hotelID, checkIn, checkOut
        });

        await booking.save();

        res.status(201).json({
            message: "Room booked", booking
        });
    }
    catch(error){
        res.status(500).json({ error: error.message });
    }
});

//getting the item
router.get('/', async (req, res)=> {
    try{
        const bookings= await Booking.find().populate("hotelID", "name location");
        res.json(bookings);  
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
    
});


//deleting
router.delete('/:id', async(req, res)=> {
    try{
        await Booking.findByIdAndDelete(req.params.id);
        res.json({message: "booking deleted"});
    }
    catch(error){
        res.status(500).json({error: error.messsage});
    }


});
    


module.exports= router;