const { Router } = require("express");
const authRouter = require("./auth.routes");
const todRouter = require("./todos.routes");
const checkTokenGuard = require("../guards/check.token.guard");

const mainRouter = Router()

mainRouter.use("/auth", authRouter);
mainRouter.use(checkTokenGuard);
mainRouter.use("/todos", todRouter);
module.exports = mainRouter