// api/etudiant/etudiant.route.js

import express from "express";
import etudiantsControler from "./students.controller.js";
import {auth} from "../../moddleware/auth/auth.js";

const express = require("express");
const routeur = express.Router();
const etudiantCtrl = require("./etudiants.controler");


router.get("/", etudiantCtrl.getHome);
router.get("/etudiants", etudiantCtrl.getEtudiants);
router.post("/etudiants", etudiantCtrl.addEtudiant);
router.put("/etudiants/:id", etudiantCtrl.updateEtudiant);
router.delete("/etudiants/:id", etudiantCtrl.deleteEtudiant);

module.exports = router;