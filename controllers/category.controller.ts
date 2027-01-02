import { Request, Response } from "express";
import Category from "../models/category.model";
import { buildCategoryTree } from "../helpers/category.helper";
import slugify from "slugify";
import moment from "moment";
import AccountAdmin from "../models/account-admin.model";

export const list = async (req: Request, res: Response) => {
  const find: any = {
    deleted: false,
  };

  //lọc theo trạng thái
  if(req.query.status) {
    find.status = req.query.status;
  }
  //hết lọc theo trạng thái

  //lọc theo người tạo
  if(req.query.createdBy) {
    find.createdBy = req.query.createdBy;
  }
  //hết lọc theo người tạo

  //lọc theo ngày tạo
  if(req.query.startDate) {
     find.createdAt = {
      $gte: new Date(`${req.query.startDate}`)
     }
  }

  if(req.query.endDate) {
    const endDate = new Date(`${req.query.endDate}`);
     find.createdAt = {
      ...find.createdAt,
      $lte: endDate.setUTCHours(23,59,59,999)
     }
  }
  //hết lọc theo ngày tạo

  //tìm kiếm
  if(req.query.keyword) {
    const slug = slugify(`${req.query.keyword}`, {
      lower: true,
    });
    const regex = new RegExp(slug, "i");
    find.slug = regex;
  }
  //hết tìm kiếm

  //phân trang
  const limitItem = 8;
  let page = 1;
  if(req.query.page && parseInt(`${req.query.page}`) > 0) {
    page = parseInt(`${req.query.page}`);
  }
  const skip = (page - 1) * limitItem;
  const totalRecord = await Category.countDocuments(find);
  const totalPage = Math.ceil(totalRecord / limitItem);
  const pagination = {
    totalPage: totalPage,
    totalRecord: totalRecord,
    skip: skip
  }
  //hết phân trang

  const categoryList = await Category
  .find(find)
  .limit(limitItem)
  .skip(skip)
  .sort({
    position: "desc",
  })
  .lean();
  


  for (const i of categoryList){
    const item = i as any;
    if(item.createdBy){
      const createdBy = await AccountAdmin.findById(item.createdBy).lean();
      item.createdByName = createdBy ? createdBy.fullName : '';
      item.createdAtFormat = moment(item.createdAt).format("HH:mm - DD/MM/YYYY");
    }

    if(item.updatedBy){
      const updatedBy = await AccountAdmin.findById(item.updatedBy).lean();
      item.updatedByName = updatedBy ? updatedBy.fullName : '';
      item.updatedAtFormat = moment(item.updatedAt).format("HH:mm - DD/MM/YYYY");
    }
  }

  //danh sách tài khoản
  const accountList = await AccountAdmin.find({});
  
  res.json({
    code: 'success',
    categoryList: categoryList,
    accountList: accountList,
    pagination: pagination
  });
}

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

export const edit = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const categoryDetail = await Category.findById(id);
    if(!categoryDetail){
      res.redirect(`/${pathAdmin}/category/list`);
      return;
    }
    const categoryList = await Category.find({
      deleted: false,
    });
    const categoryTree = buildCategoryTree(categoryList,"");

    res.json({
      code: "success",
      categoryList: categoryTree,
      categoryDetail: categoryDetail,
    });
  } catch (error) {
    console.log("lỗi " + error);
    res.redirect(`/${pathAdmin}/category/list`);
  }
}

export const editPatch = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const categoryDetail = await Category.findById(id);
    if(!categoryDetail){
      res.json({
        code: "error",
        message: "Danh mục không tồn tại!",
      })
      return;
    }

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

    req.body.updatedBy = res.locals.account.id;

    await Category.updateOne({
      _id: id
    }, req.body);

    res.json({
      code: "success",
      message: "Cập nhật danh mục thành công!"
    })
  } catch (error) {
    console.log("lỗi " + error);
    res.json({
      code: "error",
      message: "Dữ liệu không hợp lệ!"
    })
  }
}

export const deletePatch = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const categoryDetail = await Category.findById(id);
    if(!categoryDetail){
      res.json({
        code: "error",
        message: "Danh mục không tồn tại!",
      })
      return;
    }

    await Category.updateOne({
      _id: id
    }, {
      deleted: true,
      deletedBy: res.locals.account.id,
      deletedAt: Date.now(),
    });

    res.json({
      code: "success",
      message: "Xóa danh mục thành công!"
    })
  } catch (error) {
    console.log("lỗi " + error);
    res.json({
      code: "error",
      message: "Dữ liệu không hợp lệ!"
    })
  }
}

export const changeMultiPatch = async (req: Request, res: Response) => {
  try {
    const adminId = res.locals.account.id;
    const { listId, option } = req.body;

    switch (option) {
      case "active":
      case "inactive":
        // if(!checkPermission(res, "category-edit")) return;

        await Category.updateMany({
          _id: { 
            $in: listId
          }
        }, {
          status: option,
          updatedBy: adminId,
          updatedAt: Date.now(),
        })
        res.json({
          code: "success",
          message: "Đã cập nhật trạng thái!"
        })
        break;
      case "delete":
        // if(!checkPermission(res, "category-delete")) return;

        await Category.updateMany({
          _id: { 
            $in: listId
          }
        }, {
          deleted: true,
          deletedBy: adminId,
          deletedAt: Date.now(),
        })
        res.json({
          code: "success",
          message: "Đã xóa!"
        })
        break;
      default:
        res.json({
          code: "error",
          message: "Hành động không hợp lệ!"
        })
        break;
    }
    
  } catch (error) {
    console.log("lỗi " + error);
    res.json({
      code: "error",
      message: "Dữ liệu không hợp lệ!"
    })
  }
}