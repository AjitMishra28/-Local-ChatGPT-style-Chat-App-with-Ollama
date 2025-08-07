const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const bodyParser = require('body-parser');
const chatRoutes = require('./routes/chat');

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/chat', chatRoutes);

app.listen(3001, () => {
  console.log('Backend running on http://localhost:3001');
});
