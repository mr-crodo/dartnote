const express = require("express");
const app = express();

app.use(express.json());

app.use("/api", require("./routes/app.routes"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, function() {
    console.log(`Ready to Go on ${PORT}`);
});
