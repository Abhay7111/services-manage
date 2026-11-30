const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
    const token = req.cookies?.token ||
        req.headers.authorization?.replace('Bearer ', '') ||
        req.headers.cookie?.match(/(?:^|;\s*)token=([^;]+)/)?.[1]

    if(!token){
        return res.status(401).json({
            message: "unauthorized access"
        })
    }

    try{
        req.user = jwt.verify(token, process.env.JWT_SECRET)
        return next()
    } catch (err){
        if(err instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: "unauthorized"
            })
        }

        return next(err);
    }

}

module.exports = authenticate ;