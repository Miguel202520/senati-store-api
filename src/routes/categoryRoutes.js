const express = require('express');
const router = express.Router();

// Ruta temporal (mientras desarrollamos)

router.get('/', (req, res) => {
    res. json({ message: 'Ruta de categorias - En desarrollo' });

});

module.exports = router;