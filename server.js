const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let recommandations = JSON.parse(fs.readFileSync("recommandations.json", "utf8"));

app.get("/api/recommandations", (req, res) => {
  const { categorie, sousCategorie, public: publicCible } = req.query;

  let resultats = recommandations;

  if (categorie) {
    resultats = resultats.filter(r => r.categorie.toLowerCase() === categorie.toLowerCase());
  }
  if (sousCategorie) {
    resultats = resultats.filter(r => r.sousCategorie.toLowerCase() === sousCategorie.toLowerCase());
  }
  if (publicCible) {
    resultats = resultats.filter(r => r.public.toLowerCase() === publicCible.toLowerCase());
  }

  res.json(resultats);
});

app.get("/api/recommandations/:id", (req, res) => {
  const reco = recommandations.find(r => r.id === parseInt(req.params.id));
  if (!reco) return res.status(404).json({ message: "Recommandation non trouvée" });
  res.json(reco);
});

app.listen(PORT, () => console.log("API en ligne sur le port " + PORT));