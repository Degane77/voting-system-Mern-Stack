import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './Routes/UserRouter.js';
import path from 'path';
import Canrouter from './Routes/candidateRoutes.js';
import Voterouter from './Routes/voteRoutes.js';
dotenv.config();

const App = express()

App.use(express.json());

App.use('/Uploads', express.static('Uploads'));

// middlewares
App.use('/api/users', router);
App.use('/api/candidate', Canrouter);
App.use('/api/vote', Voterouter);

const PORT = 7000;
App.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
mongoose.connect(process.env.DB_Url);{
    console.log('MongoDB Connected succesfully');
}




