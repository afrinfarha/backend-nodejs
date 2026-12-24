const express = require('express');
const app = express()
const noteModel = require('./models/note.model')

app.use(express.json())  //middleware

app.get('/',(req, res)=>{  //callbackfunction
    res.send('Hello world')
})

//POST
app.post('/notes', async (req,res)=>{
    const data = req.body
    await noteModel.create({
        title: data.title,
        description: data.description
})

 res.status(201).send({
    message: 'Notes created successfully'
 })
} )

//GET
app.get('/notes', async (req,res)=>{
    
    const notes= await noteModel.find();
    
    res.status(201).send({
        message: 'Notes fetched successfully',
        notes: notes
    })

})

//GET

/* app.get('/notes', async(req,res)=>{
    const notes= await noteModel.findOne({
        title: req.body.title
    })
    res.status(201).send({
        message: 'Notes fetched successfully',
        notes: notes
    })
}) */

//GET
/* app.get('/notes', async (req,res)=>{
    const notes= await noteModel.find({
        title: req.body.title
    }) 

    res.status(201).send({
        message: 'Notes fetched successfully',
        notes: notes
    })
}) */

//find =  [{},{},{}] or []
//findOne = {} or null

//DELETE
app.delete('/notes', async (req,res)=>{
    const id= req.body.id
    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(201).send({
        message: 'Notes deleted successfully'
    })
})

//PATCH
app.patch('/notes/:id', async (req,res)=>{
    const id= req.params.id
    const description= req.body.description

    await noteModel.findOneAndUpdate({_id: id},{description: description})
     
    res.status(201).send({
        message: 'Notes updated successfully'
    })
})

module.exports = app

