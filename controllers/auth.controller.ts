import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import AccountAdmin from "../models/account-admin.model";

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
      const infoAccout = {
        id: existAccount._id,
        email: existAccount.email,
        fullName: existAccount.fullName,
        avatar: existAccount.avatar,
      }
      res.json({
        code: "success",
        message: "Đăng nhập thành công",
        account: infoAccout
      })
    
    }catch (error) {
      console.log(error);
      res.clearCookie("token");
      res.json({ 
        code: "error", 
        message: "Token không hợp lệ" 
      });
    }
}