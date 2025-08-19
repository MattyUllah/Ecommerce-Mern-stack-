const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const productRoutes = require('./routes/products');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000'
}));// Adjust the origin as needed
app.use(express.json({ limit: '10mb' })); // To handle base64 image data
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productRoutes);

// MongoDB Connect
mongoose.connect('mongodb://localhost:27017/mern-ecommerce', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('Server is running');
})

// Server
app.listen(5000, () => console.log('Server running on http://localhost:5000'));
