const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");
const jwtService = require("../lib/jwt.service");

module.exports =  {
    async REGISTER(req, res) {
    try {
        
        let newUser = req.body;
        let users = await readFile("users");
        let checkUser = users.some((u) => u.email ===newUser.email );
        if(checkUser) throw new ClientError("User already exsist", 400)
        newUser = {
            id: users.length? users.at(-1).id + 1 : 1, ...newUser, createdAt: new Date().toLocaleTimeString()
        }
        users.push(newUser)
        await writeFile("users", users)
        let accesToken = jwtService.createToken({user_id: newUser.id})
        return res.status(201).json({message: "User succesfully registered", status: 201, accesToken})

    } catch (err) {
        return globalError(err, res)
    }
    },
     async LOGIN(req, res) {
    try {
        let user = req.body;
        let users = await readFile("users");
        let findUser = users.find((u) =>  u.email == user.email && u.password == user.password);
        if(!findUser) throw new ClientError("User not found", 404)
        if(user.password != findUser.password) throw new ClientError("User not found", 404)
        let accesToken = jwtService.createToken({user_id: findUser.id})

        return res.json({message : "User logged in" , status : 200}, accesToken)


        console.log(user)
    } catch (err) {
                return globalError(err, res)

    }
    }
    
}