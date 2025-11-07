const Alumni=require('../models/Alumni');

//create new alumni
exports.createAlumni=async (req,res,next)=>{
    try{
        const newAlumni=await Alumni.create(req.body);
        res.status(201).json({success:true,data:newAlumni});

    }catch(err){
        next(err);
    }
}