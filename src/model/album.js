const mongoose= require('mongoose')


const albummSchema = new mongoose.Schema ({
    title:{
        type:String,
        required : true,
    },
    music:[{
        type:mongoose.Schema.Types.ObjectId,
        ref : "music",
        required: true,
    }],
    artist :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: true,
    }
})

const albumModel = mongoose.model('album',albummSchema)

module.exports=albumModel