const express=require('express');
const router=express.Router();
const alumniControler=require('../controllers/aluminiController');

router.post('/',alumniControler.createAlumni);

module.exports=router;