const express = require("express");
const app = express();
const PORT = 3000;

// Middleware pour parser le JSON
app.use(express.json());

// GET - Home
app.get("/", (req, res) => {
    res.json({ "message": "Le serveur est en cours ..." });
});

// GET - Liste étudiants
app.get("/etudiants", (req, res) => {
    const listEtudiants = [
        { id: 1, nom: "Trabelsi Wala" },
        { id: 2, nom: "Smeti Leila" },
        { id: 3, nom: "Trabelsi Karim" }
    ];
    res.json(listEtudiants);
});

// POST - Ajouter étudiant
app.post("/etudiants", (req, res) => {
    const nouveauEtudiant = req.body; 
    console.log(req.body); 
    
    res.json({
        "message": "Etudiant ajouté avec succès!",
        "data": nouveauEtudiant
    });
});

// PUT - Modifier étudiant
app.put("/etudiants/:id", (req, res) => {
    console.log(req.body);
res.json({ 
        message: "Modifié avec succès", 
    });
});

// DELETE - Supprimer un étudiant
app.delete("/etudiants/:id", (req, res) => {
     console.log(req.body);
res.json({ 
        message: "supprimé avec succès", 
    });
});

// Lancement du serveur
app.listen(PORT, () => {
    console.log('Le server est démarré sur http://localhost:${PORT}');
});