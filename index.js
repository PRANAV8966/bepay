import express from 'express';
const app = express();

//import { PORT } from './config/serverConfig.js';

import connect from '../config/db_config.js';

const startServer = async () => {

    app.use(express.urlencoded({extended:true}));

    await connect();
    // app.use('/api', apiRoutes);

    app.listen(PORT, () => {
        console.log(`server started on PORT: ${PORT}` );
    })
}

startServer();