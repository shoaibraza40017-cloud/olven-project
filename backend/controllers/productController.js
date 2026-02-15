import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

/* ===============================
   ADD PRODUCT (Admin + Collaborator)
================================ */
const addProduct = async (req, res) => {
  try {
    const {
      name, secondaryName, description, price, oldPrice, discount,
      category, subCategory, organicNonorganic,
      topwearCategory, bottomwearCategory,
      availableQuantity, accessories,
      accessoriesCategory, accessoriessubCategory,
      sizes, bestseller, color, status
    } = req.body;

    const isCollaborator = req.user?.role === "collaborator";

    // ---------- Images ----------
    const imageFiles = [
      req.files.image1?.[0],
      req.files.image2?.[0],
      req.files.image3?.[0],
      req.files.image4?.[0]
    ].filter(Boolean);

    const imagesUrl = await Promise.all(
      imageFiles.map(f =>
        cloudinary.uploader.upload(f.path).then(r => r.secure_url)
      )
    );

    const sizeImageFiles = [
      req.files.sizeimage1?.[0],
      req.files.sizeimage2?.[0]
    ].filter(Boolean);

    const sizeImagesUrl = await Promise.all(
      sizeImageFiles.map(f =>
        cloudinary.uploader.upload(f.path).then(r => r.secure_url)
      )
    );

    const productData = {
      name,
      secondaryName,
      description,
      price: Number(price),
      oldPrice: Number(oldPrice),
      discount: Number(discount),
      category,
      subCategory,
      organicNonorganic,
      topwearCategory,
      bottomwearCategory,
      availableQuantity,
      accessories,
      accessoriesCategory,
      accessoriessubCategory,
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true",
      color,
      image: imagesUrl,
      viewsizeimage: sizeImagesUrl,
      status,
      date: Date.now(),

      // 🔥 NEW (Collaborator Support)
      ownerType: isCollaborator ? "collaborator" : "admin",
      ownerId: req.user._id,
      isCollaboratorProduct: isCollaborator
    };

    await productModel.create(productData);
    res.json({ success: true, message: "Product Added" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   LIST ALL PRODUCTS (Admin)
================================ */
const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   COLLABORATOR PRODUCTS (NEW)
================================ */
const collaboratorProducts = async (req, res) => {
  try {
    const products = await productModel.find({ isCollaboratorProduct: true });
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   REMOVE PRODUCT
   ❌ Collaborator blocked
================================ */
const removeProduct = async (req, res) => {
  try {
    if (req.user.role === "collaborator") {
      return res.status(403).json({ success: false, message: "Read-only access" });
    }

    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product Removed" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   SINGLE PRODUCT
================================ */
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   EDIT PRODUCT
   ❌ Collaborator blocked
================================ */
const editProduct = async (req, res) => {
  try {
    if (req.user.role === "collaborator") {
      return res.status(403).json({ success: false, message: "Read-only access" });
    }

    const { productId } = req.params;
    const updateData = { ...req.body, date: Date.now() };

    await productModel.findByIdAndUpdate(productId, updateData);
    res.json({ success: true, message: "Update Successfully" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export {
  addProduct,
  listProduct,
  collaboratorProducts,
  removeProduct,
  singleProduct,
  editProduct
};







// import {v2 as cloudinary} from 'cloudinary'
// import productModel from '../models/productModel.js'

// // function for add product
// const addProduct=async(req,res)=>{
//     try {
//       const {name,secondaryName,description,price,oldPrice,discount,category,subCategory,organicNonorganic,topwearCategory,bottomwearCategory,availableQuantity,accessories,accessoriesCategory,accessoriessubCategory,sizes,bestseller,color,status} =req.body
//       const image1 = req.files.image1 && req.files.image1[0]
//       const image2 = req.files.image2 && req.files.image2[0]
//       const image3 = req.files.image3 && req.files.image3[0]
//       const image4 = req.files.image4 && req.files.image4[0]

//       const images= [image1,image2,image3,image4].filter((item)=>item!==undefined)
      
//       let imagesUrl = await Promise.all(
//         images.map(async(item)=>{
//             let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
//             return result.secure_url
//         })
//       )


      
//       const sizeimage1 = req.files.sizeimage1 && req.files.sizeimage1[0]
//       const sizeimage2 = req.files.sizeimage2 && req.files.sizeimage2[0]

//       const  sizeimages = [sizeimage1,sizeimage2].filter((item)=>item!==undefined)
//       let sizeimagesUrl = await Promise.all(
//         sizeimages.map(async(item)=>{
//             let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
//             return result.secure_url
//         })
//       )


//       const productData = {
//         name,
//         secondaryName,
//         description,
//         price:Number(price),
//         oldPrice:Number(oldPrice),
//         discount:Number(discount),
//         category,
//         subCategory,
//         organicNonorganic,
//         topwearCategory,
//         bottomwearCategory,
//         availableQuantity,
//         accessories,
//         accessoriesCategory,
//         accessoriessubCategory,
//         sizes:JSON.parse(sizes),
//         bestseller:bestseller === "true" ? true : false,
//         color,
//         image:imagesUrl,   
//         viewsizeimage:sizeimagesUrl,
//         date:Date.now()
//       }

//       console.log(productData)

//       const product = new productModel(productData)
//       await product.save()

//       // console.log(name,description,price,oldPrice,discount,category,subCategory,organicNonorganic,sizes,bestseller)
//       // console.log(image1,image2,image3,image4)
//       // console.log(imagesUrl)

//       res.json({success:true,message:"Product Added"})

//     } catch (error) {
//       console.log(error)
//       res.json({success:false,message:error.message})
//     }
// }


// // function for All List Products
// const listProduct=async(req,res)=>{
//     try {
//       const products = await productModel.find({});
//       res.json({success:true,products})
//     } catch (error) {
//       console.log(error)
//       res.json({success:false,message:error.message})
//     }
// }


// // function for Remove Products
// const removeProduct=async(req,res)=>{
//     try {
//        await productModel.findByIdAndDelete(req.body.id)
//        res.json({success:true,message:"Product Removed"})
//     } catch (error) {
//       console.log(error)
//       res.json({success:false,message:error.message})
//     }
// }


// // function for single Product
// const singleProduct=async(req,res)=>{
//     try {
//        const {productId} =req.body
//        const product = await productModel.findById(productId)
//        res.json({success:true,product})

//     } catch (error) {
//       console.log(error)
//       res.json({success:false,message:error.message})
//     }
// }


// // function for edit product
// const editProduct = async (req,res)=>{
//   try {
//     console.log("edit Product")

//     const {productId}=req.params
//     console.log(productId);

//      const {name,secondaryName,description,price,oldPrice,discount,category,subCategory,organicNonorganic,topwearCategory,bottomwearCategory,availableQuantity,accessories,accessoriesCategory,accessoriessubCategory,sizes,bestseller,color,status} =req.body

//       const image1 = req.files.image1 && req.files.image1[0]
//       const image2 = req.files.image2 && req.files.image2[0]
//       const image3 = req.files.image3 && req.files.image3[0]
//       const image4 = req.files.image4 && req.files.image4[0]

//       const images= [image1,image2,image3,image4].filter((item)=>item!==undefined)
      
//       let imagesUrl = await Promise.all(
//         images.map(async(item)=>{
//             let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
//             return result.secure_url
//         })
//       )

//       const sizeimage1 = req.files.sizeimage1 && req.files.sizeimage1[0]
//       const sizeimage2 = req.files.sizeimage2 && req.files.sizeimage2[0]

//       const  sizeimages = [sizeimage1,sizeimage2].filter((item)=>item!==undefined)
//       let sizeimagesUrl = await Promise.all(
//         sizeimages.map(async(item)=>{
//             let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
//             return result.secure_url
//         })
//       )


//       const productData = {
//         name,
//         secondaryName,
//         description,
//         price:Number(price),
//         oldPrice:Number(oldPrice),
//         discount:Number(discount),
//         category,
//         subCategory,
//         organicNonorganic,
//         topwearCategory,
//         bottomwearCategory,
//         availableQuantity,
//         accessories,
//         accessoriesCategory,
//         accessoriessubCategory,
//         sizes:JSON.parse(sizes),
//         bestseller:bestseller === "true" ? true : false,
//         color,
//         image:imagesUrl,   
//         viewsizeimage:sizeimagesUrl,
//         date:Date.now()
//       }

//       // console.log(productData)
//       const product = await productModel.findByIdAndUpdate(
//       productId,
//   productData,
//   { new: true }
//       )
//       if(product){
//         console.log("updateion done");
//         res.json({success:true,message:"Update Successfully"})
        
//       }
      
    
//   } catch (error) {
//       console.log(error)
//       res.json({success:false,message:error.message})
//   }
// }

// export {listProduct,addProduct,removeProduct,singleProduct,editProduct}