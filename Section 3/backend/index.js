const express = require('express');
const app = express();

const UserRouter = require('./routers/userRouter');
const connectDB = require('./connection');
connectDB();
const cors = require('cors');

const port = 5000;

// middleware
app.use(cors({
    origin: 'http://localhost:3000'
}))
app.use(express.json());
app.use('/user', UserRouter);

// endpoint or route
app.get('/', (req, res) => {
    res.send('response from express');
});

app.get('/add', (req, res) => {
    res.send('response from add');
});

// add
// getall
// delete

// starting the server
app.listen(port, () => {
    console.log('server started');
});