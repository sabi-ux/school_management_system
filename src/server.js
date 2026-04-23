const express = require('express');
const studentRoute = require('./routes/index');

const app = express();
app.use(express.json());

app.get('/health', (req, res)=>{
    res.send('App is running successfully   hfdhhf')
})

app.use('/api', studentRoute);

app.listen(3000, () => {
    console.log('Server is running successfully');
})