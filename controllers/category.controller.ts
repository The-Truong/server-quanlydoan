import { Request, Response } from "express";
import Category from "../models/category.model";
import { buildCategoryTree } from "../helpers/category.helper";

// module.exports.list = async (req, res) => {
//   const find = {
//     deleted: false,
//   };

//   //lọc theo trạng thái
//   if(req.query.status) {
//     find.status = req.query.status;
//   }
//   //hết lọc theo trạng thái

//   //lọc theo người tạo
//   if(req.query.createdBy) {
//     find.createdBy = req.query.createdBy;
//   }
//   //hết lọc theo người tạo

//   //lọc theo ngày tạo
//   if(req.query.startDate) {
//      find.createdAt = {
//       $gte: new Date(req.query.startDate)
//      }
//   }

//   if(req.query.endDate) {
//     const endDate = new Date(req.query.endDate);
//      find.createdAt = {
//       ...find.createdAt,
//       $lte: endDate.setUTCHours(23,59,59,999)
//      }
//   }
//   //hết lọc theo ngày tạo

//   //tìm kiếm
//   if(req.query.keyword) {
//     const slug = slugify(req.query.keyword, {
//       lower: true,
//     });
//     const regex = new RegExp(slug, "i");
//     find.slug = regex;
//   }
//   //hết tìm kiếm

//   //phân trang
//   const limitItem = 2;
//   let page = 1;
//   if(req.query.page && parseInt(req.query.page) > 0) {
//     page = parseInt(req.query.page);
//   }
//   const skip = (page - 1) * limitItem;
//   const totalRecord = await Category.countDocuments(find);
//   const totalPage = Math.ceil(totalRecord / limitItem);
//   const pagination = {
//     totalPage: totalPage,
//     totalRecord: totalRecord,
//     skip: skip
//   }
//   //hết phân trang

//   const categoryList = await Category
//   .find(find)
//   .limit(limitItem)
//   .skip(skip)
//   .sort({
//     position: "desc",
//   });
  


//   for (const item of categoryList){
//     if(item.createdBy){
//       const createdBy = await AccountAdmin.findById(item.createdBy);
//       item.createdByName = createdBy ? createdBy.fullName : '';
//       item.createdAtFormat = moment(item.createdAt).format("HH:mm - DD/MM/YYYY");
//     }

//     if(item.updatedBy){
//       const updatedBy = await AccountAdmin.findById(item.updatedBy);
//       item.updatedByName = updatedBy ? updatedBy.fullName : '';
//       item.updatedAtFormat = moment(item.updatedAt).format("HH:mm - DD/MM/YYYY");
//     }
//   }

//   //danh sách tài khoản
//   const accountList = await AccountAdmin.find({});
  
//   res.render('admin/pages/category-list', {
//     pageTitle: 'Quản lý danh mục',
//     categoryList: categoryList,
//     accountList: accountList,
//     pagination: pagination
//   });
// }

export const create = async (req: Request, res: Response) => {
  const categoryList = await Category.find({
    deleted: false,
  });
  const categoryTree = buildCategoryTree(categoryList,"");

  res.json({
    code: "success",
    categoryList: categoryTree,
  });
}

export const createPost = async (req: Request, res: Response) => {
  try {
    if(req.body.position){
      req.body.position = parseInt(req.body.position);
    }else {
      const recordPossitionMax = await Category
      .findOne({})
      .sort({
        position: 'desc',
      });

      if(recordPossitionMax && recordPossitionMax.position != null){
        req.body.position = recordPossitionMax.position + 1;
      }else req.body.position = 1;
    }

    
    req.body.avatar = req.file ? req.file.path : '';

    req.body.createdBy = res.locals.account.id;

    const newRecord = new Category(req.body);
    await newRecord.save();

    res.json({
      code: "success",
      message: "Tạo danh mục thành công!"
    })
  } catch (error) {
    console.log(error);
    res.json({
      code: "error",
      message: "Dữ liệu không hợp lệ!",
    })
  }
}