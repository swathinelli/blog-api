const AWS = require('aws-sdk');
const uuid = require('uuid').v4;
const path = require("path");
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

const s3 = new AWS.S3();


module.exports.S3Upload = (fileName, fileType) => {
        let ext = path.extname(fileName);
        ext = String(ext).toLowerCase();
        //  console.log(ext);
        if (ext !== '.png' && ext !== '.jpg' && ext !== '.gif' && ext !== '.jpeg' && ext !== '.webp') {
            return res.status(400).json({ error: 'Only images are allowed'});
            }
      const params = {
        Bucket: 'infotech-blog',
        Key: `blog/${uuid()}${ext}`, // Unique file name
        Expires: 60,
        ContentType: fileType,
        ACL: 'public-read'
      };

    return s3.getSignedUrlPromise('putObject', params)
}

module.exports.deleteFile = (objectKey) => {
    // console.log("objectKey",objectKey);
    const params = {
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: objectKey,
    };
    s3.deleteObject(params, (err, data) => {
    if (err) {
    console.error("❌ Error deleting image:", err);
    return err
  } else {
    // console.log(data);
    return {message: 'Image deleted successfully'}
  }})

    // });
}