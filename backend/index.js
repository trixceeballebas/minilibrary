require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./server/database');

const app = express();
app.use(cors());
app.use(express.json());

connectDB(process.env.MONGO_URI);

app.use('/api/accounts', require('./routes/accounts'));
app.use('/api/publications', require('./routes/publications'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
