import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import AccountAdmin from "../models/account-admin.model";
import { pathClient } from "../configs/variable.config";

export const check = async (req: Request, res: Response, next: NextFunction) => {
  try {
      const token = req.cookies.token;
      if(!token) {
        res.json({ 
          code: "error", 
          message: "Chưa đăng nhập" 
        });
        return;
      }
  
      const decoded = jwt.verify(token, `${process.env.JWT_SECRET}`) as jwt.JwtPayload;
      const { id, email } = decoded;
      
      const existAccount = await AccountAdmin.findOne({
        _id: id,
        email: email,
        status: "active"
      })
  
      if(!existAccount){
        res.clearCookie("token");
        res.json({ 
          code: "error", 
          message: "Tài khoản không hợp lệ" 
        });
        return;
      }
  
      res.locals.account = existAccount;
  
      // const role = await Role.findOne({
      //   _id: existAccount.role,
      // })
  
      // res.locals.role = role;
      // res.locals.pers = role.permissions;
      next();
    }catch (error) {
      console.log(error);
      res.clearCookie("token");
      res.json({ 
        code: "error", 
        message: "Token không hợp lệ" 
      });
    }
}