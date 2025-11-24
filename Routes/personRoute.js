const express = require('express');
const router = express.Router();
const person = require('./../models/Person');

//person get router
router.get('/person',async(req,res) =>{
  try{
    const data= await person.find();
    console.log('data fetched');
  res.status(200).json(data);


  }
  catch(err){
     console.log(err);
  res.status(500).json({error:'Internal server Error'});
}
  
})

//person post router
router.post('/person',async(req,res) => {
try{
  const data = req.body

  const newPerson = new person(data);

  const response = await newPerson.save();
  console.log('data saved');
  res.status(200).json(response);

}
catch(err){
  console.log(err);
  res.status(500).json({error:'Internal server Error'});
}
 
})

//get method for specific data fetch
router.get('/person/:workType',async(req,res)=>{
  try{
    const workType = req.params.workType;
    if(workType=='chef' || workType=='waiter' || workType=='manager'){
      const response = await person.find({work:workType});
      console.log('response fetched');
  res.status(200).json(response);
      
    }else{
      res.status(500).json({error: "Invalid work type"})
    }

  }catch(err){
    console.log(err);
    res.status(500).json({error: "Internal server error"})


  }
})


//update person data router
router.put('/:id',async(req,res) =>{
try{
    const personId = req.params.id;
    const updatedPersonData = req.body;

    const response = await person.findByIdAndUpdate(personId,updatedPersonData,{
        new: true,
        runValidators:true,
    })

    if(!response){
        return res.status(404).json({error: 'person not founf'});
    }
    console.log("data updated");
    res.status(200).json(response);
}catch(err){
    console.log(err);
    res.status(500).json({error: "Internal server error"})

}
})

//Delete person data router
router.delete('/:id',async(req,res) =>{
try{
    const personId = req.params.id;
    const updatedPersonData = req.body;

    const response = await person.findByIdAndDelete(personId,updatedPersonData,{
        new: true,
        runValidators:true,
    })

    if(!response){
        return res.status(404).json({error: 'person not found'});
    }
    console.log("data deleted");
    res.status(200).json(response);
}catch(err){
    console.log(err);
    res.status(500).json({error: "Internal server error"})

}
})


module.exports = router;