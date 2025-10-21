const express = require('express');
const app = express();
const port = 8001;
const router = require('./routes/router.js');

app.use('/cricket',router);


app.set('view engine','ejs');



app.listen(port, ()=> {
    console.log(`Server is successfully running on port ${port} `)
});


