const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/techzone';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error', err));

const projectsRoute = require('./routes/projects');
const contactRoute = require('./routes/contact');

app.use('/api/projects', projectsRoute);
app.use('/api/contact', contactRoute);

app.get('/', (req, res) => {
  res.send('Techzone Backend is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
