import express from "express";
import router from "./routes/task.routes.js";

const app = express();
const Port = process.env.PORT || 3000;
app.use(express.json());

app.use("/tasks", router);


app.use((req, res) => {
  res.status(404).json({error : "Route Not Found"});
});

app.use((err , req , res , next) =>{
  if(err.type === "entity.parse.failed"){
    return res.status(400).jason({error : "Invalid JSON body"});
  }
  if (err.statusCode){
    return res.status(err.statusCode).json({error : err.message});
  }
  console.log(err);
  res.status(500).json({error : "Server error"});
})
app.listen(Port, () => console.log(`Running on http://localhost:${Port}`));
