
const listEtudiants = [
    { id: 1, nom: "Ben Ali Ahmed", classe: "DSI21", moyenne: 14.5 },
    { id: 2, nom: "Trabelsi Salma", classe: "DSI22", moyenne: 16.0 },
    { id: 3, nom: "Mansour Sami", classe: "DSI21", moyenne: 12.5 }
];


const getEtudiants = (req, res) => {
    const result = [...listEtudiants];

    
    if (req.query.classe) {
        result = result.filter(e => e.classe.toUpperCase() === req.query.classe.toUpperCase());
    }
    if (req.query.nom) {
        result = result.filter(e => e.nom.toLowerCase().includes(req.query.nom.toLowerCase()));
    }

    if (req.query.sort === 'asc') {
        result.sort((a, b) => a.nom.localeCompare(b.nom));
    }

    
    if (req.query.limit) {
        result = result.slice(0, parseInt(req.query.limit));
    }

    res.json(result);
};

const addEtudiant = (req, res) => {
    const dataJdiida = req.body; 

    const nouveau = {
        id: listEtudiants.length > 0 ? listEtudiants[listEtudiants.length - 1].id + 1 : 1,
        ...newData
    };

    listEtudiants.push(nouveau);
    res.status(201).json({
        message: "Étudiant ajouté via Postman !",
        data: nouveau
    });
};

const updateEtudiant = (req, res) => {
    const idUrl = req.params.id; 
    const dataUpdate = req.body; 
    const index = listEtudiants.findIndex(e => e.id == idUrl);

    if (index !== -1) {
        listEtudiants[index] = { ...listEtudiants[index], ...dataUpdate };
        res.json({ message: "Modifié avec succès", data: listEtudiants[index] });
    } else {
        res.status(404).json({ message: "Étudiant non trouvé" });
    }
};

const deleteEtudiant = (req, res) => {
    const idUrl = req.params.id;
    listEtudiants = listEtudiants.filter(e => e.id != idUrl);
    res.json({ message: "Supprimé avec succès" });
};

module.exports = {
    getEtudiants,
    addEtudiant,
    updateEtudiant,
    deleteEtudiant
};