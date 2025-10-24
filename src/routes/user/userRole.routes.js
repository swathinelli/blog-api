const express = require('express');
const router = express.Router();
const userRole = require('../../models/userRole.model');
const mongodb = require('mongoose').Types;
const privileges = require("../../utils/privilege.template");


//Generate all Roles
router.post('/genall', (req, res) => {
    let all_roles = [
        { name: "Admin", _id: mongodb.ObjectId('5e26f5f2a79b4350a87b51df') },
        { name: "Customer", _id: mongodb.ObjectId('5e26f5f2a79b4350a87b51e2') },
        { name: "Author", _id: mongodb.ObjectId('5e2b0eb7dbfa8e0017f12a38') }
    ];
    let priv = privileges(true);
    let all = [];
    for (let role of all_roles) {
        all.push(userRole.findOneAndUpdate(role, { privileges: priv }, { new: true, upsert: true }))
    }
    Promise.all(all).then(data => {
        res.json({ status: 200, data: null, errors: false, message: "All roles generated successfully" })
    }).catch(e => {
        console.log(e);
        res.status(500).json({ status: 500, data: null, errors: true, message: "An error occured while generating roles" })
    })
});




module.exports = router;

