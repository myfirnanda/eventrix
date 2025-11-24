import express from 'express';

const app = express();

app.get('/', (req, res) => {
    return res.send('Hello Work');
});

app.listen(3000, () => {
    console.log('Server listening on http://localhost:3000');
});