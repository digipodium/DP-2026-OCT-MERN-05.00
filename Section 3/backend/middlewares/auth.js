require('dotenv').config();
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {

    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        res.status(400).json({ message: 'Token not found' });
    } else {

        jwt.verify(
            token,
            process.env.JWT_SECRET,
            (err, payload) => {
                if (err) {
                    console.log(err);
                    return res.status(500).json(err);
                } else {
                    req.user = payload;
                    next();
                }
            }
        )

    }

}

module.exports = auth;