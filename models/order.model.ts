import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  { 
    code: String, //mã đơn hàng
    fullName: String,
    phone: String,
    note: String,
    items: Array,
    subTotal: Number,
    discount: Number,
    total: Number,
    paymentMethod: String, //phương thức: money, vnpay, zalopay, bank
    paymentStatus: String, //trạng thái thanh toán: paid, unpaid
    status: String,  //trạng thái đơn hàng: initial, done, cancel
    updatedBy: String,
    deleted: {
      type: Boolean,
      default: false,
    },
    deletedBy: String,
    deletedAt: Date
  },
  { 
    timestamps: true
  }
);

// biến sẽ đại diện cho model
const Order = mongoose.model('Order', schema, 'orders');

export default Order;