const express = require('express');
const app = express()

app.get('/',(req, res)=>{  //callbackfunction
    res.send('Hello world')
})

//POST


app.use(express.json()) //middleware
const notes=[]

app.post('/notes',(req,res)=>{
    const note=req.body
    notes.push(note)
    console.log(note)
    return res.status(201).json({
        note: note,
        message: "note created successfully"
    })
})

//GET

app.get('/notes',(req,res)=>{
    res.status(200).json({
        note : notes[2],
        message: "notes fetched successfully"
    })
})

//Delete

app.delete('/notes/:id', (req,res)=>{
    const index= req.params.id
    delete notes[index]
    res.status(200).json({
        message: "note deleted successfully" + index
    })
})

module.exports = app

