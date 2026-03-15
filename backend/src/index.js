require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
require('./models'); // Load models and associations

const materialsRouter = require('./routes/materials');
const entitiesRouter = require('./routes/entities');
const assignmentsRouter = require('./routes/assignments');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/materials', materialsRouter);
app.use('/entities', entitiesRouter);
app.use('/assignments', assignmentsRouter);

app.use(errorHandler);

sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced');
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Failed to sync database:', err);
});
