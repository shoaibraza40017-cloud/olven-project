import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import QRCode from "qrcode";
import { v2 as cloudinary } from "cloudinary";
import invoiceTemplate from "../templates/invoiceTemplate.js";

const generateInvoice = async ({ order, invoiceNumber, invoiceDate }) => {

let browser;

try{

const invoiceDir="/tmp/invoices";

if(!fs.existsSync(invoiceDir)) fs.mkdirSync(invoiceDir,{recursive:true});

const fileName=`invoice-${order._id}.pdf`;

const filePath=path.join(invoiceDir,fileName);

const qrCode=await QRCode.toDataURL(
`${process.env.FRONTEND_URL}/invoice/${invoiceNumber}`,
{
width:120,
margin:1,
errorCorrectionLevel:"H"
}
);

browser=await puppeteer.launch({
headless:true,
args:[
"--no-sandbox",
"--disable-setuid-sandbox",
"--disable-dev-shm-usage"
]
});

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

await Promise.all(images.map(img=>{

if(img.complete) return Promise.resolve();

return new Promise(resolve=>{

img.onload=resolve;

img.onerror=resolve;

});

}));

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
public_id:`invoice-${order._id}`
});

if(fs.existsSync(filePath)) fs.unlinkSync(filePath);

return{
success:true,
fileName,
filePath:null,
invoiceUrl:uploadedFile.secure_url
};

}catch(error){

console.error("Invoice Generation Error:",error);

if(browser) await browser.close();

throw error;

}

};

export default generateInvoice;