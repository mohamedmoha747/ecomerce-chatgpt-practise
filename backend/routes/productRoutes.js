const router =require("express").Router();
const {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct

} =require("../controllers/productController");

const {protect} =require("../middleware/authMiddleware");
const {isAdmin}=require("../middleware/adminMiddleware");

router.get("/",getProducts);
router.post("/",protect,isAdmin,createProduct);
router.put("/:id",protect,isAdmin,updateProduct);
router.delete("/:id",protect,isAdmin,deleteProduct);

module.exports =router;