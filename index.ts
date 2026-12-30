import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import routes from './routes/index.route';
import { connectDB } from './configs/database.config';
import cookieParser from 'cookie-parser';
import { pathAdmin, pathClient } from './configs/variable.config';

declare global {
  var pathAdmin: string;
  var pathClient: string;
}

const app = express()
const port = 4000

// kết nối DB
connectDB();

// cấu hình cors
app.use(cors({
  origin: 'http://localhost:3000', //đường dẫn frontend của bạn
  credentials: true, // cho phép gửi dữ liệu cookie
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// thêm biến toàn cục trong backend
global.pathAdmin = pathAdmin;
global.pathClient = pathClient;

// cho phép gửi data lên ở dạng json
app.use(express.json());

// sử dụng cookie-parser
app.use(cookieParser());

// thiết lập đường dẫn
app.use('/', routes);

app.listen(port, () => {
  console.log(`website đang chạy trên cổng ${port}`)
})