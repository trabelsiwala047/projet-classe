// api/etudiants/enseignents.controller.js

const getHome = (req, res) => {
    res.json({ "message": "Le serveur est en cours ..." });
};

const getEnseignents = (req, res) => {
    const listEnseignents = [
        { id: 1, nom: "Saadaoui ameni" },
        { id: 2, nom: "gdawine eya" },
        { id: 3, nom: "ayari ikram" }
    ];
    res.json(listEnseignents);
};

const getAll = (req,res) => {
    console.log("Enseignent controller / get all")
    res.json({"message": "liste des Enseignents" , "data": usersProfiles})
};

const addEnseignent = (req, res) => {
    const nouveauEnseignent = req.body; 
    console.log(req.body); 
    res.json({
        "message": "Enseignents ajouté avec succès!",
        "data": nouveauEnseignent
    });
};

const updateEnseignent = (req, res) => {
    console.log(req.body);
    res.json({ message: "Modifié avec succès" });
};

const deleteEnseignent = (req, res) => {
    console.log(req.params.id); 
    res.json({ message: "supprimé avec succès" })
};


module.exports = {
    getHome,
    getEnseignent,
    addEnseignent,
    updateEnseignent,
    deleteEnseignent
};