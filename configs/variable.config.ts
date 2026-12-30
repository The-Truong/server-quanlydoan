export const pathAdmin = 'admin';
export const pathClient = 'http://localhost:3000/admin';

export const permissionList = [
  {
    label: "Xem trang tổng quan",
    value: "dashboard-view",
  },
  {
    label: "Xem danh mục",
    value: "category-view",
  },
  {
    label: "Tạo danh mục",
    value: "category-create",
  },
  {
    label: "Sửa danh mục",
    value: "category-edit",
  },
  {
    label: "Xóa danh mục",
    value: "category-delete",
  },
  {
    label: "Xem tour",
    value: "tour-view",
  },
  {
    label: "Tạo tour",
    value: "tour-create",
  },
  {
    label: "Sửa tour",
    value: "tour-edit",
  },
  {
    label: "Xóa tour",
    value: "tour-delete",
  },
  {
    label: "Thùng rác tour",
    value: "tour-trash",
  },
]

export const paymentMethodList = [
  {
    label: "Tiền mặt",
    value: "money"
  },
  {
    label: "ZaloPay",
    value: "zalopay"
  },
  {
    label: "VNPay",
    value: "vnpay"
  },
  {
    label: "Chuyển khoản ngân hàng",
    value: "bank"
  }
];

export const paymentStatusList = [
  {
    label: "Chưa thanh toán",
    value: "unpaid",
  },
  {
    label: "Đã thanh toán",
    value: "paid",
  }
]

export const orderStatusList = [
  {
    label: "Khởi tạo",
    value: "initial",
    color: "orange"
  },
  {
    label: "Hoàn thành",
    value: "done",
    color: "green"
  },
  {
    label: "Đã hủy",
    value: "cancel",
    color: "red"
  }
]