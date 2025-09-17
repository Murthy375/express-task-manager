// logger middleware, job is to log the requests with more info //
//                                                             //

// needed as we need to log to a file
const fs = require("node:fs");

exports.loggerMiddleware = function (req, res, next) {
  const log = `\n[${Date.now()}] --- ${req.method} ${req.url} ${req.path}`;
  fs.appendFileSync("logs.txt", log, "utf-8");
  next();
};
