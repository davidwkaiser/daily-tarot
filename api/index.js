import express from 'express';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fn from '../functions.cjs';
import {mailer} from '../mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
  mailer.sendWithBird(value, email);
  res.end();
});

const cron = async (req, res) => {
  const output = fn.getCard();
  mailer.sendWithBird(output, process.env.TO_EMAIL);
  setTimeout(() => {
    res.status(200).json({ status: 'OK' });
  }, 2500);
};

app.get('/cron', cron);

app.get('/', async function(req, res) {
  const output = fn.getCard();
  mailer.sendWithBird(output, process.env.TO_EMAIL);
  setTimeout(() => {
    res.render('index', { status: output });
  }, 500);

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
