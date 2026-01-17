const { Router } = require("express");
const todoController = require("../controller/todo.controller");
const todRouter = Router();
todRouter.get("/all", todoController.GET_TODOS)
todRouter.post("/create", todoController.CREATE_TODO)
todRouter.delete("/:id", todoController.DELETE_TODO)
todRouter.put("/:id", todoController.UPDATE_TODO)
module.exports = todRouter