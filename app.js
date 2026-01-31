const express = require('express');
const app = express();
const userRouter = require('./User/userControll.js');

app.use(express.json());

app.use('/user', userRouter);

app.listen(3000, () => {
    console.log("Server running");
});
