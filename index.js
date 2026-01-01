var express = require('express');
var app = express();
var cors = require('cors');

// This allows freeCodeCamp to test your project from their site
app.use(cors({optionsSuccessStatus: 200}));

// This serves the CSS and the home page you see at localhost:3000
app.use(express.static('public'));
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// --- THE LOGIC STARTS HERE ---

// Handle an empty date (return current time)
app.get("/api", (req, res) => {
  const now = new Date();
  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});

// Handle a specific date parameter
app.get("/api/:date", (req, res) => {
  const dateParam = req.params.date;
  let date;

  // Check if the input is a number (Unix timestamp)
  if (!isNaN(dateParam)) {
    date = new Date(parseInt(dateParam));
  } else {
    // Otherwise try to parse it as a date string
    date = new Date(dateParam);
  }

  // If the date is invalid, return error JSON
  if (date.toString() === "Invalid Date") {
    res.json({ error: "Invalid Date" });
  } else {
    // Return the successful JSON object
    res.json({
      unix: date.getTime(),
      utc: date.toUTCString()
    });
  }
});

// Listen for requests
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});