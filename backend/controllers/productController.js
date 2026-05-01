import {v2 as cloudinary} from 'cloudinary'
import productModel from '../models/productModel.js'

const addProduct=async(req,res)=>{
    try {
      const {name,secondaryName,description,price,oldPrice,discount,category,subCategory,organicNonorganic,topwearCategory,bottomwearCategory,availableQuantity,accessories,accessoriesCategory,accessoriessubCategory,sizes,bestseller,color, parentId, status} =req.body
      const image1 = req.files.image1 && req.files.image1[0]
      const image2 = req.files.image2 && req.files.image2[0]
      const image3 = req.files.image3 && req.files.image3[0]
      const image4 = req.files.image4 && req.files.image4[0]

      const images= [image1,image2,image3,image4].filter((item)=>item!==undefined)
      
      let imagesUrl = await Promise.all(
        images.map(async(item)=>{
            let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
            return result.secure_url
        })
      )


      
      const sizeimage1 = req.files.sizeimage1 && req.files.sizeimage1[0]
      const sizeimage2 = req.files.sizeimage2 && req.files.sizeimage2[0]

      const  sizeimages = [sizeimage1,sizeimage2].filter((item)=>item!==undefined)
      let sizeimagesUrl = await Promise.all(
        sizeimages.map(async(item)=>{
            let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
            return result.secure_url
        })
      )


      const productData = {
        name,
        secondaryName,
        description,
        parentId,
        price:Number(price),
        oldPrice:Number(oldPrice),
        discount:Number(discount),
        category,
        subCategory,
        organicNonorganic,
        topwearCategory,
        bottomwearCategory,
        availableQuantity,
        accessories,
        accessoriesCategory,
        accessoriessubCategory,
        sizes:JSON.parse(sizes),
        bestseller:bestseller === "true" ? true : false,
        color,
        image:imagesUrl,   
        viewsizeimage:sizeimagesUrl,
        date:Date.now()
      }

      console.log(productData)

      const product = new productModel(productData)
      await product.save()

      // console.log(name,description,price,oldPrice,discount,category,subCategory,organicNonorganic,sizes,bestseller)
      // console.log(image1,image2,image3,image4)
      // console.log(imagesUrl)

      res.json({success:true,message:"Product Added"})

    } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})
    }
}

export const getVariants = async (req, res) => {
  try {
    const { parentId } = req.params;

    const products = await productModel.find({
      parentId: String(parentId),  // 🔥 FORCE STRING
    });

    res.json({ success: true, products });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const listProduct=async(req,res)=>{
    try {
      const products = await productModel.find({});
      res.json({success:true,products})
    } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})
    }
}

const removeProduct=async(req,res)=>{
    try {
       await productModel.findByIdAndDelete(req.body.id)
       res.json({success:true,message:"Product Removed"})
    } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})
    }
}

const singleProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await productModel.findById(productId);

    res.json({ success: true, product });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const editProduct = async (req,res)=>{
  try {
    console.log("edit Product")

    const {productId}=req.params
    console.log(productId);

     const {name,secondaryName,description,price,oldPrice,discount,category,subCategory,organicNonorganic,topwearCategory,bottomwearCategory,availableQuantity,accessories,accessoriesCategory,accessoriessubCategory,sizes,bestseller,color, parentId, status} =req.body

      const image1 = req.files.image1 && req.files.image1[0]
      const image2 = req.files.image2 && req.files.image2[0]
      const image3 = req.files.image3 && req.files.image3[0]
      const image4 = req.files.image4 && req.files.image4[0]

      const images= [image1,image2,image3,image4].filter((item)=>item!==undefined)
      
      let imagesUrl = await Promise.all(
        images.map(async(item)=>{
            let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
            return result.secure_url
        })
      )

      const sizeimage1 = req.files.sizeimage1 && req.files.sizeimage1[0]
      const sizeimage2 = req.files.sizeimage2 && req.files.sizeimage2[0]

      const  sizeimages = [sizeimage1,sizeimage2].filter((item)=>item!==undefined)
      let sizeimagesUrl = await Promise.all(
        sizeimages.map(async(item)=>{
            let result = await cloudinary.uploader.upload(item.path,{ resource_type:'image'})
            return result.secure_url
        })
      )


      const productData = {
        name,
        secondaryName,
        description,
        parentId, 
        price:Number(price),
        oldPrice:Number(oldPrice),
        discount:Number(discount),
        category,
        subCategory,
        organicNonorganic,
        topwearCategory,
        bottomwearCategory,
        availableQuantity,
        accessories,
        accessoriesCategory,
        accessoriessubCategory,
        sizes:JSON.parse(sizes),
        bestseller:bestseller === "true" ? true : false,
        color,
        image:imagesUrl,   
        viewsizeimage:sizeimagesUrl,
        date:Date.now()
      }

      // console.log(productData)
      const product = await productModel.findByIdAndUpdate(
      productId,
  productData,
  { new: true }
      )
      if(product){
        console.log("updateion done");
        res.json({success:true,message:"Update Successfully"})
        
      }
      
    
  } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})
  }
}

export {listProduct,addProduct,removeProduct,singleProduct,editProduct}