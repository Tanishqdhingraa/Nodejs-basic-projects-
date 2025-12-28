const express = require('express')

const app = express();
const PORT = 8000

app.get("/", (req, res) => {
    return res.json({ message: `hello from express ${process.pid}` })
})

app.listen(PORT, () => {
    console.log(`SERVER IS RUNNING AT PORT ${PORT}`);

})                               