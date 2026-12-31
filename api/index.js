import express from 'express';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fn from '../functions.cjs';
import mailer from '../mailer.cjs';

// import { BirdClient } from "@messagebird/sdk";
// const apiKey = process.env.BIRD_API_KEY || "";
// const bird = new BirdClient({ apiKey: apiKey });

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

app.get('/', async function(req, res) {
  const output = fn.getCard();
  console.log(output)

  const outputText = 'Your card is '
    + output.card.name
    + output.text + '!\n\n'
    + output.card.keywords.join('\n');

  res.render('index', { status: output });
  mailer.sendWithBird(output, process.env.TO_EMAIL);
  // const msg = await bird.email.send({
  //     from: { email: "onboarding@messagebird.dev", name: "Bird" },
  //     to: ["davidwkaiser@yahoo.com"],
  //     subject: "Your Daily Tarot Card",
  //     html: `<div>${outputText}</div>`
  //   });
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
