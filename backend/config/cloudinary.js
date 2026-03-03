import {v2 as cloudinary} from 'cloudinary'

const connectClodinary= async ()=>{

  cloudinary.config({
    cloud_name:process.env.CLOUDINART_NAME,
    api_key:process.env.CLOUDINART_API_KEY,
    api_secret:process.env.CLOUDINART_SECRET_KEY
  })

  console.log("✅ Cloudinary Connected")

}

export default connectClodinary;