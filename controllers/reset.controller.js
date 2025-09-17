// the controller is where the logic lives, so it has to be secure as the code is critical, meaning if there is any issues here that means the app wil break
// logic for `/reset` //
//                   //

// as this access the data from the model `tasks.js` this will have also have to import the 'tasks.js`
const { TASKS } = require("../models/tasks");

exports.resetTasks = function (req, res) {
  TASKS.splice(0, TASKS.length);
  console.log(TASKS);

  return res
    .status(200)
    .json({
      message: `List has been reset successfully ,there are no tasks in the list`,
    });
};
