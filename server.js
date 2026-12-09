const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/api/search', async (req, res) => {
    const number = req.query.q;
    if (!number) return res.status(400).json({ error: "Number required" });

    try {
        const apiUrl = `https://racksuwn.vercel.app/search/key-joinrackgram/any?q=${number}`;
        const response = await axios.get(apiUrl);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Data fetch error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
