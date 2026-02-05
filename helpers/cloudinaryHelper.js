const cloudinary = require('../config/cloudinary');

const uploadToCloudianry = async(filePath)=>{
    try{
        const result = await cloudinary.uploader.upload(filePath);
        return{
            url: result.secure_url,
            published: result.public_id,
        };

    }catch(error){
        console.log('Error while uploading to cloudianry', error)
        throw new Error('Error while uploading to cloudinary')
    }
}
module.exports = {
    uploadToCloudianry
}