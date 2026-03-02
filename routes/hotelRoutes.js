const express= require('express');
const router= express.Router();

const Hotel= require('../models/Hotel');

//adding the item
router.post('/', async (req, res)=> {
    try{
        const hotel= new Hotel(req.body);
        await hotel.save();
        res.json(hotel);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
});


//getting all the items
router.get('/', async (req, res)=> {
    try{
        const hotels= await Hotel.find();
        res.json(hotels);
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
})


module.exports= router;