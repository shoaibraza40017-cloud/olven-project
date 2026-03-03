// import express from 'express'
// import { listProduct,addProduct,removeProduct,singleProduct, editProduct, getVariants } from '../controllers/collaboratorProductController.js'
// import upload from '../middleware/multer.js';
// import adminAuth from '../middleware/adminAuth.js';

// const productRouter = express.Router();

// productRouter.post('/avish-add',adminAuth, upload.fields
//   ([
//     {name:'image1',maxCount:1},
//     {name:'image2',maxCount:1},
//     {name:'image3',maxCount:1},
//     {name:'image4',maxCount:1},
//     {name:'image5',maxCount:1},
//     {name:'image6',maxCount:1},
//     {name:'sizeimage1',maxCount:1},
//     {name:'sizeimage2',maxCount:1},
//   ]) 
  
//   ,addProduct)
  
// productRouter.post('/avish-remove' ,adminAuth,removeProduct)
// productRouter.post('/avish-single',adminAuth,singleProduct)
// productRouter.get('/avish-list',listProduct)
// productRouter.get("/variants/:parentId", getVariants);
// productRouter.get('/avish-single/:id', singleProduct);
// productRouter.put('/avish-edit/:productId',upload.fields
//   ([
//     {name:'image1',maxCount:1},
//     {name:'image2',maxCount:1},
//     {name:'image3',maxCount:1},
//     {name:'image4',maxCount:1},
//     {name:'image5',maxCount:1},
//     {name:'image6',maxCount:1},
//     {name:'sizeimage1',maxCount:1},
//     {name:'sizeimage2',maxCount:1},
//   ]),editProduct)

// export default productRouter;
