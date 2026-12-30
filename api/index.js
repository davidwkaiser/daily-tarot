const express = require('express');
const bodyParser = require('body-parser');
const fn = require('../functions');
const mailer = require('../mailer');
const app = express();
  
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.post('/mailme', function(req, res) {
  const index = req.body.index;
  const email = req.body.email;
  const value = fn.cardByIndex(index);
  mailer.sendMail(value, email);
  res.end();
});

const cron = async (req, res) => {
  const output = fn.getCard();
  mailer.sendWithMailGun(output, process.env.TO_EMAIL);
  setTimeout(() => {
    res.status(200).json({ status: 'OK' });
  }, 2500);
};

app.get('/cron', cron);

app.get('/', function(req, res) {
  const output = fn.getCard();
  res.render('index', { status: output });
  mailer.sendWithMailGun(output, process.env.TO_EMAIL);
});

app.use(function(req, res) {
  res.status(400);
  res.render('404', {});
});

app.use(function(error, req, res, next) {
  res.status(500);
  res.render('500', { error });
});

const port = process.env.PORT || 3000;
app.listen(port, function() {
  console.log(`app listening on port ${port}!`);
});
