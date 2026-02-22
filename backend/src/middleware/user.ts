const jwt = require('jsonwebtoken');
const JWT_USER_PASSWORD = process.env.JWT_USER_PASSWORD;

function  useMiddleware(req: any, res: any, next:any){
        const token = req.headers.token;
        const decode =  jwt.verify(token, JWT_USER_PASSWORD);
        if(decode){
            req.userId = decode.id;
            next();
        }else{
            res.status(403).res({
                message: "you are not signIn"
            })
        }
}

module.exports = {
    useMiddleware: useMiddleware
}