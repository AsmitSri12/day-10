const express = require("express")
const noteModel = require("./Models/note.model")

const app = express()

app.use(express.json());

let notes = []

app.post("/notes", async (req, res) => {
  const {title, description} = req.body

  const note = await noteModel.create({
    title, description
  })

  res.status(201).json({
    message:"Note saved successfully",
    note
  })
})

app.get("/notes", async(req,res) => {
    const notes = await noteModel.find()

    res.status(200).json({
        message: "note fetched successfully",
        notes
    })
})

app.delete("/notes/:id",async(req, res) => {
    const id = req.params.id;

    console.log(id)

    await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message: "Note deleted successfully"
    })
})

app.patch("/notes/:id",async(req, res) => {
    const id = req.params.id
    const {description} = req.body
    await noteModel.findByIdAndUpdate(id, {description})

    res.status(200).json({
        mwssage: "Note updated successfully"
    })

    app.use("*name", (req, res) => {
        
    })
    
})


module.exports = app;