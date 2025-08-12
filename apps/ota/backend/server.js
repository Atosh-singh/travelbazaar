const express = require('express');
const cors = require ('cors');

require('dotenv').config();


const app = express();

// Middlewares

app.use(cors());
app.use(express.json())


// Simple route for demo purposes
app.get('/', (req,res) => res.send('OTA Backend API is running...'));

// Example route for login (replace with actual OTA authentication logic)

app.post('/login', (req,res)=>{
    const {username, password} = req.body;
    if(username === 'user' && password === 'password') {
        return res.status(200).json({message: 'Login successful'});
    }
    return res.status(401).json({message: 'Invalid redentials'});
});

// Example route for flight bookings (you can replace it with actual routes)

app.post('/booking', (req,res) => {
    const {flight, hotel, user} = req.body;
    if( flight && hotel && user){
        return res.status(200).json({message:'Booking successful!'});
    }
    return res.status(400).json({message: 'Booking failed, invalid data'});
})

// Start server on port 5002 for OTA
app.listen(5002, () => console.log('OTA Server is running on port 5002...'))