import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import puppeteerCore from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import QRCode from "qrcode";
import { v2 as cloudinary } from "cloudinary";
import invoiceTemplate from "../templates/invoiceTemplate.js";

const generateInvoice = async ({
order,
invoiceNumber,
invoiceDate
})=>{

let browser=null;
let filePath="";

try{

const invoiceDir="/tmp/invoices";

if(!fs.existsSync(invoiceDir)){
fs.mkdirSync(invoiceDir,{recursive:true});
}

const fileName=`invoice-${order._id}.pdf`;

filePath=path.join(invoiceDir,fileName);

const qrCode=await QRCode.toDataURL(
`${process.env.FRONTEND_URL}/invoice/${invoiceNumber}`,
{
width:130,
margin:1,
errorCorrectionLevel:"H"
}
);

const isVercel=Boolean(process.env.VERCEL);

if(isVercel){

browser=await puppeteerCore.launch({

args:[
...chromium.args,
"--no-sandbox",
"--disable-setuid-sandbox",
"--disable-dev-shm-usage"
],

defaultViewport:{
width:1240,
height:1754,
deviceScaleFactor:2
},

headless:true,

executablePath:await chromium.executablePath()

});

}else{

browser=await puppeteer.launch({

headless:true,

args:[
"--no-sandbox",
"--disable-setuid-sandbox",
"--disable-dev-shm-usage"
]

});

}

const page=await browser.newPage();

page.setDefaultNavigationTimeout(0);

page.setDefaultTimeout(0);

await page.setViewport({

width:1240,

height:1754,

deviceScaleFactor:2

});

const html=invoiceTemplate({

order,

invoiceNumber,

invoiceDate,

qrCode

});

await page.setContent(html,{

waitUntil:"domcontentloaded"

});

await page.waitForSelector("body");

await page.evaluate(async()=>{

const images=[...document.images];

await Promise.all(

images.map(img=>{

if(img.complete) return Promise.resolve();

return new Promise(resolve=>{

img.onload=resolve;

img.onerror=resolve;

});

})

);

});

await page.emulateMediaType("screen");
await page.pdf({
path:filePath,
format:"A4",
printBackground:true,
preferCSSPageSize:true,
margin:{
top:"10mm",
right:"10mm",
bottom:"10mm",
left:"10mm"
}
});

await browser.close();

browser=null;

const uploadedFile=await cloudinary.uploader.upload(filePath,{
resource_type:"raw",
folder:"invoices",
public_id:`invoice-${order._id}`,
overwrite:true
});

if(fs.existsSync(filePath)){
fs.unlinkSync(filePath);
}

return{
success:true,
fileName,
filePath,
invoiceUrl:uploadedFile.secure_url
};

}catch(error){

console.error("Invoice Generation Error:",error);

try{

if(browser){
await browser.close();
}

}catch(e){}

try{

if(filePath && fs.existsSync(filePath)){
fs.unlinkSync(filePath);
}

}catch(e){}

throw error;

}

};

export default generateInvoice;