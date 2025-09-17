// this will contain all the routes for `/reset` //
//                                 //

// express needed, access the request methods
const express = require("express");

// we need a router to handlle requests and match the URL paths (does not handdle the logic/processes the reques)
const router = express.Router();

// controller for `/reset` as all the logic lives there
const resetController = require("../controllers/reset.controller");

// only `/tasks` route //
//                    //

// extra challenges 3
// reset all data
router.delete("/", resetController.resetTasks);

module.exports = router;
