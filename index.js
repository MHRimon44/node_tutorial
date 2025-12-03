const express = require("express");

const app = express();
const port = 8080;
const userRoute = require("./routes/users.route");
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World! rimon");
});

app.use("/api/v1", userRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
