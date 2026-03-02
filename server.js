require("dotenv").config();

const express= require('express');
const mongoose= require('mongoose');

const app= express();
app.use(express.json());


//connecting mongodb
mongoose.connect(process.env.MONGO_URL)
.then(()=> {
    console.log("Mongodb connected");
})
.catch((error)=> {
    console.log(error);
})

app.get('/', (req, res)=> {
    res.send("Hotel Mangement website");
});


const PORT= process.env.PORT || 5000;
app.listen(PORT, ()=> {
    console.log(`Server is Running ${PORT}`);
});


//connecting hotelroute with server
const hotelRoutes= require('./routes/hotelRoutes');
app.use('/hotels', hotelRoutes);

//conneting bookingroute with server
const bookingRoutes= require('./routes/bookingRoutes');
app.use('/bookings', bookingRoutes);
