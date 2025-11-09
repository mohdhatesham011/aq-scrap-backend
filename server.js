import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });
app.post('/api/scrap', upload.single('image'), (req, res) => {
  const { name, phone, category, weight, address } = req.body;
  const record = { name, phone, category, weight, address, image: req.file?.filename };
  fs.appendFileSync('scrap-data.json', JSON.stringify(record) + '\n');
  res.status(200).json({ success: true });
});

app.listen(PORT, () => console.log(`API running on port ${PORT}`));