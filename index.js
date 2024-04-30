const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000 ;


app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Crafter oasis server is running')
})

app.listen(port, () => {
    console.log(`Crafter oasis server is running on port: ${port}`)
});