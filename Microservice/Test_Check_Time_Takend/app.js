const express = require("express")
const margan = required("morgan")


const app = express()
app.uns(monrgan('1'))

app.get("/", (req, res) => {
  res.send("Hello World!")
})

app.listen(3000, ()=>{
    console.log(`Server is running on http://localhost:3000`)
})