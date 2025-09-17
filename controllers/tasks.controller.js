// the controller is where the logic lives, so it has to be secure as the code is critical, meaning if there is any issues here that means the app wil break
// logic for `/tasks` //
//                   //

// we need to access the `tasks.js` model so importing it
// as this access the data from the model `tasks.js` this will have also have to import the 'tasks.js`
const { TASKS } = require("../models/tasks");

// ls all tasks
exports.getAllTasks = function (req, res) {
  return res.status(200).json(TASKS);
};

// get a specific task
exports.getTasksById = function (req, res) {
  const id = parseInt(req.params.id);

  if (isNaN(id))
    return res
      .status(400)
      .json({ error: `ID is not valid, it has to be a number` });

  const task = TASKS.find((task) => task.id === id);

  if (!task) return res.status(404).json({ error: `ID: ${id} does not exist` });

  return res.status(200).json(task);
};

// add a task
exports.addTask = function (req, res) {
  const { title } = req.body;

  if (!title || title === "")
    return res.status(400).json({ error: `Title is required` });

  const id = TASKS.length + 1;

  const task = { id, title, completed: false };
  TASKS.push(task);

  return res.status(201).json({ message: `task successfully created` });
};

// delete a secific task

exports.deleteTaskById = function (req, res) {
  // 1st we get the `id`
  // then we find the the task with the exact `id` from the `taskDB` array
  // with the help of `findIndex()` method we find the index of the task
  // lastly we remove it from the `taskDB` array

  const idToDelete = parseInt(req.params.id);

  if (isNaN(idToDelete))
    return res
      .status(400)
      .json({ error: `ID is not valid, it has to be a number` });

  const taskToDelete = TASKS.findIndex((task) => task.id === idToDelete);

  if (taskToDelete === -1)
    return res.status(404).json({ error: `ID: ${idToDelete} does not exist` });

  TASKS.splice(taskToDelete, 1);

  console.log(TASKS);

  return res.status(200).json({
    message: `Task of ID: ${idToDelete} has successfully been deleted`,
  });
};

// update a specific task
exports.updateTaskById = function (req, res) {
  const idToUpdate = parseInt(req.params.id);

  if (isNaN(idToUpdate))
    return res.status(400).json({
      error: `ID ${idToUpdate} is not a number, it should be a number`,
    });

  const indexOfTaskToUpdate = TASKS.findIndex(
    // returns the index of the task, byc checking task.id(TASKS) and idToUpdate(client)
    // OR: returns the index of the task by comparing task.id in TASKS with idToUpdate from the client
    (task) => task.id === idToUpdate
  );

  if (indexOfTaskToUpdate === -1)
    return res.status(404).json({ error: `ID ${idToUpdate} not found` });

  const { title, completed } = req.body;

  // extra challenge 2
  // validation: Don’t allow empty titles in tasks, Return a `400 Bad Request` error if input is invalid.
  if (title === "") return res.status(400).json({ error: `Empty field title` });

  if (typeof completed !== "boolean")
    return res
      .status(400)
      .json({ error: `The completed must be a type of boolean` });

  TASKS.splice(indexOfTaskToUpdate, 1, { id: idToUpdate, title, completed });
  console.log(TASKS);

  return res.status(200).json({
    message: `The task with the ID: ${idToUpdate} has been successfully updated`,
  });
};
