const ImageKit = require('@imagekit/nodejs')

const imagekitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY || process.env.IMAGEKIT_PRIVATEKEY
})

async function uploadfile(file){
   
   const result = await imagekitClient.files.upload({
    file,
    fileName: `music-${Date.now()}`,
    folder: '/music'
   })
   return result
}

module.exports={uploadfile}