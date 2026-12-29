import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import routes from './routes/index.route';
import { connectDB } from './configs/database.config';

const app = express()
const port = 4000

// kết nối DB
connectDB();

// cấu hình cors
app.use(cors({
  origin: '*', // cho phép truy cập từ localhost:3000
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // cho phép các phương thức GET, POST, PUT, và DELETE
  allowedHeaders: ['Content-Type', 'Authorization'], // cho phép header Content-Type và Authorization
}));

// cho phép gửi data lên ở dạng json
app.use(express.json());

// thiết lập đường dẫn
app.use('/', routes);

app.listen(port, () => {
  console.log(`website đang chạy trên cổng ${port}`)
})