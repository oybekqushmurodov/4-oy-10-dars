const { globalError, ClientError } = require("shokhijakhon-error-handler")
const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");

module.exports = {
    async GET_TODOS (req, res) {
        try {
            let todos = await readFile("todos");
            return res.json(todos)
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async CREATE_TODO (req, res) {
        try {
            let newTodo = req.body;
            let todos = await readFile("todos");
            newTodo = {
                id: todos.length ? todos.at(-1).id + 1 : 1 , ...newTodo , createdAt: new Date().toLocaleTimeString()
            };
            todos.push(newTodo);
            await writeFile("todos", todos)
            return res.status(201).json({message: "Todo succesfully created", status: 201})
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async DELETE_TODO(req, res) {
        try {
            let {id} = req.params;
            let todos = await readFile("todos");
            let findTodo = todos.find((todo) => todo.id == id);
            if(!findTodo) throw new ClientError("Todo not found");
            todos= todos.filter((todo) => todo.id != id);
            await writeFile("todos", todos);
            return res.json({messgae: "Todo succesfully deleted", status: 200})
            
        } catch (err) {
           return globalError(err,res) 
        }
    },
    async UPDATE_TODO(req , res) {
        try {
        let {id} = req.params;
        let todos = await readFile("todos");
        let idx = todos.findIndex((todo)=> todo.id == id)
        if(idx === -1) throw new ClientError("Todo not found", 404)
        todos[idx] = {...todos[idx], ...req.body};
        await writeFile("todos", todos)
        return res.json({message: "Todo succesfully updated", status: 200})
        
    } catch (err) {
        return globalError(err, res)
    }    
    }
}