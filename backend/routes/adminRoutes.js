const router=require("express").Router();
const {dashboardStats} = require("../controllers/adminController");
const {protect} =require("../middleware/authMiddleware");
const {isAdmin} = require("../middleware/adminMiddleware");

router.get("/stats",protect, isAdmin,dashboardStats);

module.exports =router;
