const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://USERNAME:PASSWORD@cluster0.lyc6zma.mongodb.net/devdiary?retryWrites=true&w=majority"
)
.then(() => {
  console.log("Connected!");
  process.exit(0);
})
.catch(err => {
  console.error(err);
  process.exit(1);
});