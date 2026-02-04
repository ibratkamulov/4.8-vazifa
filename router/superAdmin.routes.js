const { Router } = require("express");
const { createAdmin,  deleteAdmin,  updateAdmin,  getAllAdmins,} = require("../controller/superAdmin.ctr");
const checkSuperAdmin = require("../middleware/checkSuperAdmin");

const superAdminRouter = Router();

superAdminRouter.post("/create-admin", checkSuperAdmin, createAdmin);
superAdminRouter.delete("/delete-admin/:id", checkSuperAdmin, deleteAdmin);
superAdminRouter.put("/update-admin/:id", checkSuperAdmin, updateAdmin);
superAdminRouter.get("/get-all-admins", checkSuperAdmin, getAllAdmins);

module.exports = superAdminRouter;
