// this will contain all the routes for `/tasks` //
//                                 //

// express needed, access the request methods
const express = require("express");

// we need a router to handlle requests and match the URL paths (does not handdle the logic/processes the reques)
const router = express.Router();

// controller for `/tasks` as all the logic lives there
const tasksController = require("../controllers/tasks.controller");

// only `/tasks` route //
//                    //

// ls all tasks
router.get("/", tasksController.getAllTasks);

// get a specific task
router.get("/:id", tasksController.getTasksById);

// add a task
router.post("/", tasksController.addTask);

// delete a secific task
router.delete("/:id", tasksController.deleteTaskById);

// update a specific task
router.put("/:id", tasksController.updateTaskById);

// extra challenge 1
// search/filter tasks

module.exports = router;
