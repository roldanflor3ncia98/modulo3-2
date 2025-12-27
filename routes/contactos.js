var express = require('express');
var router = express.Router();

let contactos = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Juan' },
  { id: 3, nombre: 'Flor' }
];

router.get('/', function (req, res) {
  res.render('contactos', {
    contacto: contactos
  });
});


module.exports = router;
