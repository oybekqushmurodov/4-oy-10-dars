const { globalError, ClientError } = require("shokhijakhon-error-handler");
const jwtService = require("../lib/jwt.service");
const readFile = require("../utils/readFile");

module.exports = async(req, res , next) => {
    try {
        let accesToken = req.headers.accesstoken;
        if(!accesToken) throw new ClientError("Unauthorized", 401) 
            let verifyToken = jwtService.parseToken(accesToken);
          let users = await readFile("users");
          let checkUser = users.some((user) => user.id === verifyToken.user_id)
         if (!checkUser) throw new ClientError("Unauthorized", 401)
        next()
    } catch (err) {
        return globalError(err, res)
        
    }
}
