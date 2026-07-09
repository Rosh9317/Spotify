const MusicModel= require('../model/music.model')
const jwt= require('jsonwebtoken')
const {uploadfile} = require('../services/storage.service')
const albumModel = require('../model/album')


async function createmusic(req,res){
    
     const { title } = req.body;
     const file = req.file;

     if (!file) {
       return res.status(400).json({ message: 'No music file uploaded.' });
     }

     
     const result = await uploadfile(file.buffer.toString('base64'))
    

     const music = await MusicModel.create({
        uri: result.url,
        title,
        artists: req.user.userId,
     });

     res.status(201).json({
        message: 'music created successfully',
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artists: music.artists,
        }
     });
}

async function createalbum(req, res) {
    const { title, musicIds } = req.body;

    const album = await albumModel.create({
      title,
      artist: req.user.userId,
      music: musicIds,
    });

    res.status(201).json({
      message: "Album created successfully",
      album,
    });
}

async function musicget (req,res){
  const musics = await albumModel.find()
  res.status(200).json({
    message: "all musics fetched sucessfully ",
    musics: musics
  })
}

module.exports= {createmusic , createalbum, musicget}