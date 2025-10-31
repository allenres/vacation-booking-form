import express from 'express';
const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));
const PORT = 3015;

app.get('/', (req, res) => {
  res.sendFile(`${import.meta.dirname}/views/home.html`);
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});

app.post('/submit-data', (req, res) => {
    res.sendFile(`${import.meta.dirname}/views/confirmation.html`)
}) 