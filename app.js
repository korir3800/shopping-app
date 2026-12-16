const express = require('express');
const app = express();
const PORT = 3000;
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
const shoppingRoutes = require('./routes/shoppingRoutes');
app.use('/', shoppingRoutes);
app.listen(PORT, () => {
 console.log(`Server running at http://localhost:${PORT}`);
});
