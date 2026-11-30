import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import chatRoutes from './routes/chat.routes.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Chat service is running');
});

app.use('/', chatRoutes);

app.listen(process.env.PORT, async () => {
  console.log(`Chat service is running on port ${process.env.PORT}`);
  await connectDb();
});