//This is a page to collect some cool code that is not used,
//but I still want to hang on to it for reference


//Logging with Morgan
// code related to logging is useful, but doesn't work in Heroku, so it has been
// left in for reference, but disabled.
// const fs = require('fs')
// const logger = require('morgan')
// const logFile = fs.createWriteStream(__dirname + '/log.txt', {flags: 'a'})


// app.use(express.static('public')) ???
// app.use(logger(':remote-addr :date[web]', {stream: logFile}))

//var cron = require('cron').CronJob
//Cron Jobs in NodeJS
// var job1 = new cron({
//   cronTime: '0 7 * * *',
//   onTick: function(){
//     var cronOutput = fn.getCard(cards)
//     mailer.sendMail(cronOutput)
//   },
//   start: true
// })

// curl -X POST “https://us1.platform.bird.com/v1/email/messages” \
//   -H “Authorization: Bearer bk_us1_2EpVgTHtBWn5MNzsdovTiH82UC7Nr” \
//   -H “Content-Type: application/json” \
//   -d ‘{
//     “from”: {
//       “email”: “onboarding@messagebird.dev”,
//       “name”: “Bird”
//     },
//     “to”: [
//       “davidwkaiser@yahoo.com”
//     ],
//     “subject”: “Hello World”,
//     “html”: “<p>You made your <strong>first email fly</strong>. Congratulations!</p>”
//   }’

// const formData = require('form-data');
// const Mailgun = require('mailgun.js');
// const mailgun = new Mailgun(formData);
// const mg = mailgun.client({username: 'api', key: process.env.MAILGUN_TOKEN});

// var mailer = {
//   sendWithMailGun: (output, email) => {
//     const text = 'Your card is '
//     + output.card.name
//     + output.text + '!\n\n'
//     + output.card.keywords.join('\n');

//     mg.messages.create(process.env.MAILGUN_DOMAIN, {
//       from: `Dave <mailgun@${process.env.MAILGUN_DOMAIN}>`,
//       to: [email],
//       subject: "Your Daily Tarot Card",
//       text: text,
//       // html: "<h1>Testing some Mailgun awesomness!</h1>"
//     })
//   .then(msg => console.log(msg)) // logs response data
//   .catch(err => console.error(err)); // log
//   }
// };

// const formData = require('form-data');
// import { BirdClient } from "@messagebird/sdk";

// const BirdClient = await import("@messagebird/sdk")
// // const { BirdClient } = require("@messagebird/sdk");

// const apiKey = process.env.BIRD_API_KEY || "";

// const bird = new BirdClient({ apiKey: apiKey });


// import { BirdClient } from "@messagebird/sdk";
// const { default: pkg } = await import('some-package');