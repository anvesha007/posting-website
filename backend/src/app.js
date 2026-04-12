const express=require("express");
const postModel=require("./models/note.model")
const multer=require("multer");
const uploadFile=require("./services/storage.service");
const cors=require("cors");

const app=express();
app.use(cors());
app.use(express.json());

const upload=multer({storage: multer.memoryStorage()})

app.post("/create-post", upload.single("image"),async(req,res)=>{
    
    console.log(req.body);
    console.log(req.file);
    const result=await uploadFile(req.file.buffer);
    const post=await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
    return res.status(200).json({
        message: "post created successfully",
        post
    })
})

app.get("/posts", async(req,res)=>{
    const result=await postModel.find();
    return res.status(200).json({
        result
    })
})

module.exports=app;



//mongodb+srv://asickk:db%4007@cluster0.bfo7g5a.mongodb.net/