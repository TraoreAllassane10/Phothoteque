const express = require('express');
const session = require('express-session');
const fileUpload = require('express-fileupload');
const flash = require('connect-flash');
const mongoose = require('mongoose');
const path = require('path');
const albumRoutes = require('./routes/album_routes');

const app = express();

mongoose.connect('mongodb://localhost/phototheque');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(fileUpload());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static("public"));

app.set('trust proxy', 1) // trust first proxy
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
}));
app.use(flash());


app.get('/', (re, res) => {
    res.redirect('/albums')
})

app.use('/', albumRoutes);

app.use((req, res) => {
    res.status(404);
    res.send('Page introuvable')
})

app.listen(3000, () => {
    console.log(`L'Application est lancée sur http://localhost:3000`)
})