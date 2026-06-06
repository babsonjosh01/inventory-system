const express = require('express');
const router1 = express.Router();
const productController = require('../controllers/productController')
const upload = require("../middleware/multer");


const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleeware');


// router1.use(protect)

// ❗ No authentication here (as requested)
router1.post('/products', authorizeRoles('admin'), productController.createProduct);
router1.get('/products', authorizeRoles('salesperson'), productController.getProducts);
router1.get('/products/:id', productController.getProduct);
router1.put('/products/:id', productController.updateProduct);
router1.delete('/products/:id', productController.deleteProduct);
// router1.patch('/upload/:id', productController.updateProductImage);
router1.patch(
  "/upload/:id",
  upload.single("ImageUrl"),
  productController.updateProductImage
);

router1.post('/createproductwithemail', productController.createProductwithEmail);




module.exports = router1;