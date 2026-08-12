const express = require('express')
const router = express.Router();
const upload = require('../middlewares/upload')
const verifyToken = require('../middlewares/middlewares')
const userController = require('../controllers/userController')
const blogController = require('../controllers/blogController')
const productController = require('../controllers/productController')
const homeController = require('../controllers/homeController')
// api register
router.post('/member/register', upload.single('avatar'),userController.register)
router.post('/member/login', userController.loginUser)
router.put('/member/update',verifyToken,upload.array('avatar'),userController.updateUser)
router.post('/member/forget-pass', userController.forgotPassword)
router.post('/member/reset-pass', userController.resetPassword)
// API blog
router.post('/blog/create', upload.single('image'), blogController.createBlog);
router.get('/blog/list', blogController.getAllBlog)
router.get('/blog/detail/:id', blogController.getBlogDetail)
router.post('/blog/comment/create', verifyToken,blogController.createComment);
router.get('/blog/deltail/comment/:id',blogController.getCommentByBlog);
// API product
router.post('/account/product/add', verifyToken, upload.single('image'), productController.createProduct)
router.get('/account/product/list', verifyToken, productController.getListProduct)
router.get('/account/product/detail/:id', verifyToken, productController.getProductDetail);
router.put('/account/product/edit/:id', verifyToken, upload.array('image',3), productController.editProduct)
router.delete("/account/product/delete/:id", verifyToken, productController.deleteProduct);
//home
router.get('/product/list', verifyToken, homeController.getProducts)
router.get('/product/detail/:id', homeController.getProductDetail)
router.post("/product/cart", homeController.getCartProduct)
//Search
router.post("/product/search-name", productController.searchProductByName);
router.post("/product/search-advanced", productController.searchAdvanced);
module.exports = router;