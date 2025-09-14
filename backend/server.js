require("dotenv").config();
const app = require("./src/app");
const connectdb = require("./src/db/db");
const User = require("./src/models/user.model");

connectdb();

app.post("/apply", async (req, res) => {
  let { name, email, phone, institution, motivation } = req.body;

  const intern = await User.create({
    name,
    email,
    phone,
    institution,
    motivation,
  });

  res.send(intern);
});

app.listen(3000, () => {
  console.log(`server is running on port 3000 `);
});
