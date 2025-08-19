 
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const testRoute = require('./routes/test');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api', testRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
