import express from 'express';
import { MongoClient } from 'mongodb';
import config from './data.js';

const app = express();
const PORT = 4000;

MongoClient.connect(config.DB)
  .then(() => console.log('connected!!'))
  .catch(() => console.log('database is not connected'));

app.get('/', (req, res) => {
  res.json('I love docker!');
});

app.listen(PORT, () => {
  console.log('Your server is running on PORT:', PORT);
});
