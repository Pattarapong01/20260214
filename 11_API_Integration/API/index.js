const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
// Allow the Angular dev server (localhost:4200) to call this API during development
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Project Showcase API!' });
});

const accountRoutes = require('./routes/accountRoutes.js');
app.use('/api/accounts', accountRoutes);

const actorRoutes = require('./routes/actorRoutes.js');
app.use('/api/actors', actorRoutes);




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
