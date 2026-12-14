let express = require('express');
let app = express();

console.log("Hello World");

// Создаем маршрут для GET-запроса на корневой путь "/"
app.get("/", function(req, res) {
  res.send("Hello Express");
});

module.exports = app;