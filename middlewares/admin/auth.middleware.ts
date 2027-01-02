import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AccountRequest } from "../../interfaces/request.interface";
import AccountAdmin from "../../models/account-admin.model";

export const verifyToken = async (
  req: Request, 
  res: Response, 
  next: NextFunction) => {
  try {
    const token = req.cookies.token;
    if(!token) {
      res.redirect(`http://localhost:3000/admin/account/login`);
      return;
    }

    const decoded: any = jwt.verify(token, `${process.env.JWT_SECRET}`);
    const { id, email } = decoded;
    
    const existAccount = await AccountAdmin.findOne({
      _id: id,
      email: email,
      status: "active"
    })

    if(!existAccount){
      res.clearCookie("token");
      res.redirect(`http://localhost:3000/admin/account/login`);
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
    res.redirect(`http://localhost:3000/admin/account/login`);
  }
}