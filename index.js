const { error } = require("console");
const express = require("express");
const app = express();

// routers //
const taskRouter = require("./routes/tasks.routes");
const resetRouter = require("./routes/reset.routes");

// logger middleare import
const { loggerMiddleware } = require("./middlewares/logger");

// middleware(s)
app.use(express.json());
app.use(loggerMiddleware);

// routes //
//       //

// task router
app.use("/tasks", taskRouter);

// reset router
app.use("/reset", resetRouter);

// home aka '/'
app.get("/", (req, res) => {
  return res
    .status(200)
    .end(
      `Jarvis (task manager)\n\nYour fancy new buttler to remind you that there is a to-do list that you need to complete!`
    );
});

// listen + PORT
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
