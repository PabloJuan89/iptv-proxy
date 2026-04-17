const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/m3u", async (req, res) => {
const url = req.query.url;

if (!url) {
return res.send("Falta URL");
}

try {
const response = await axios.get(url, {
responseType: "text",
headers: {
"User-Agent": "Mozilla/5.0"
}
});

res.send(response.data);

} catch (error) {
res.status(500).send("Error al cargar la lista");
}
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("Servidor IPTV activo en puerto " + PORT);
});
