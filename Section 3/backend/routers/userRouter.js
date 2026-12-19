const express = require('express');
const Model = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const auth = require('../middlewares/auth');
require('dotenv').config();

const router = express.Router();

router.post('/add', (req, res) => {
    console.log(req.body);

    new Model(req.body).save()
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});


// Read Operation
router.get('/getall', auth, (req, res) => {
    Model.find()
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});

// : denotes url parameter
router.get('/getbyemail/:email', (req, res) => {

    Model.findOne({ email: req.params.email })
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});

router.get('/getbycity/:city', (req, res) => {

    Model.find({ city: req.params.city })
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});

router.get('/getuser', auth, (req, res) => {
    const { _id } = req.user;

    Model.findById(_id).select('-password -_id')
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
        });
});

router.get('/getbyid/:id', (req, res) => {
    Model.findById(req.params.id)
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});

router.delete('/delete/:id', (req, res) => {
    Model.findByIdAndDelete(req.params.id)
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});

router.put('/update/:id', (req, res) => {
    Model.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });
});

router.post('/authenticate', (req, res) => {
    const { email, password } = req.body;

    Model.findOne({ email, password })
        .then((result) => {

            if (result) {
                const { _id, email } = result;
                // login success - create token

                jwt.sign(
                    { _id, email },
                    process.env.JWT_SECRET,
                    { expiresIn: "2h" },
                    (err, token) => {
                        if (err) {
                            console.log(err);
                            return res.status(500).json(err);
                        }
                        return res.status(200).json({ token });
                    }
                )

            } else {
                // login failed
                res.status(400).json({ message: 'Invalid Credentials' })
            }


        }).catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });

});

// getall
// delete
// update
// getbyid

module.exports = router;