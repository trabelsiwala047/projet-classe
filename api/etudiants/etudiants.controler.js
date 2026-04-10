// api/etudiants/etudiants.controller.js

const getHome = (req, res) => {
    res.json({ "message": "Le serveur est en cours ..." });
};

const getEtudiants = (req, res) => {
    const listEtudiants = [
        { id: 1, nom: "Trabelsi Wala" },
        { id: 2, nom: "Smeti Leila" },
        { id: 3, nom: "Trabelsi Karim" }
    ];
    res.json(listEtudiants);
};

const getAll = (req,res) => {
    console.log("Etudiant controller / get all");
    res.json({"message": "liste des etudiants" , "data": usersProfiles})
};

const addEtudiant = (req, res) => {
    const nouveauEtudiant = req.body; 
    console.log(req.body); 
    res.json({
        "message": "Etudiant ajouté avec succès!",
        "data": nouveauEtudiant
    });
};

const updateEtudiant = (req, res) => {
    console.log(req.body);
    res.json({ message: "Modifié avec succès" });
};

const deleteEtudiant = (req, res) => {
    console.log(req.params.id); 
    res.json({ message: "supprimé avec succès" });
};


module.exports = {
    getHome,
    getEtudiants,
    addEtudiant,
    updateEtudiant,
    deleteEtudiant
};