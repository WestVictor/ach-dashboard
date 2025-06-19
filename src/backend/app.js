import express from "express"
const PORT = 5000


const app = express()

app.get("/", (req, res) => {
    res.json({message: "Welcome to the backend"})
})

app.listen(PORT, () => {
    console.log("Listening on port", PORT)
})