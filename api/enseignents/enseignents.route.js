// api/enseignents/enseignents.route.js
const express = require("express");
const router = express.Router();
const enseignentsCtrl = require("./enseignents.controler");


router.get("/", enseignentsCtrl.getHome);
router.get("/enseignents", enseignentsCtrl.getEnseignents);
router.post("/enseignents", enseignentsCtrl.addEnseignents);
router.put("/enseignents/:id", enseignentsCtrl.updateEnseignents);
router.delete("/enseignents/:id", enseignentsCtrl.deleteEnseignents);

module.exports = router;