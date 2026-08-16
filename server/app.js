const express = require('express');
const cors = require('cors');
const dotenv  = require('dotenv')
const connectDB = require('./db')

const app = express();

dotenv.config()

connectDB();

app.use(cors());
app.use(express.json());
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/checkout', require('./routes/checkoutRoutes'))


const PORT = process.env.PORT;


app.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
})