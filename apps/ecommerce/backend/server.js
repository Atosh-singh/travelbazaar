const express= require('express');

const cors = require('cors');
require('dotenv').config();


const app = express();

// Middlewares

app.use(cors());
app.use(express.json());


// Simple route for demo purposes
app.get('/', (req,res) => {
    res.send('E-commerce Backend API is running...');
})

// Example route for login
app.post('/login', (req,res) =>{
    const {username, password} = req.body;
    if(username === 'user' && password === 'password') {
        return res.status(200).json({message: 'Login successfull!'});
    }
    return res.status(401).json({message: 'Invalid credentials'});
});

app.listen(5001, ()=>{
    console.log('E-commerce backend server is running on port 5001');
})