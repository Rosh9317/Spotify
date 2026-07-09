const express= require ('express')
const musicController= require('../controller/music.controller')
const multer = require ('multer')
const authMiddleware = require ('../middleware/auth.middleware')

const router=express.Router()

const upload= multer({
    storage:multer.memoryStorage()
}) 

router.post('/upload',authMiddleware.authArtist,upload.single("music"),musicController.createmusic)

router.post ('/album',authMiddleware.authArtist,musicController.createalbum)

router.get ('/',musicController.musicget)

module.exports=router; 