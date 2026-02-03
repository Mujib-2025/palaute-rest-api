const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

let palautteet = JSON.parse(fs.readFileSync("palaute.json", "utf8"));

app.get("/palaute", (req, res) => {
  res.json(palautteet);
});

app.get("/palaute/:id", (req, res) => {
  const id = Number(req.params.id);

  const palaute = palautteet.find((p) => p.id === id);

  if (!palaute) {
    res.status(400).json({ error: "Bro palaute ei löytynyt" });
  } else {
    res.json(palaute);
  }
});

app.post("/palaute/uusi", (req, res) => {
  const uusiPalaute = req.body;

  if (!uusiPalaute.nimi || !uusiPalaute.viesti) {
    res.status(400).json({ error: "Virhelinen palaute" });
    return;
  }

  uusiPalaute.id = palautteet.length + 1;
  palautteet.push(uusiPalaute);

  res.status(200).json(uusiPalaute);
});

app.put("/palaute/:id", (req, res) => {
  const id = Number(req.params.id);
  const uusiData = req.body;

  const palaute = palautteet.find((p) => p.id === id);

  if (!palaute) {
    res.status(400).json({ error: "palaute ei löytynyt jostain syysta" });
  } else {
    palaute.nimi = uusiData.nimi;
    palaute.viesti = uusiData.viesti;

    res.status(200).json(palaute);
  }
});

app.delete("/palaute/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = palautteet.findIndex((p) => p.id === id);

  if (index === -1) {
    res.status(400).json({ error: "palaute ei löytynyt jostain syysta" });
  } else {
    const poistettu = palautteet.splice(index, 1);
    res.status(200).json(poistettu[0]);
  }
});

app.listen(PORT, () => {
  console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
});
