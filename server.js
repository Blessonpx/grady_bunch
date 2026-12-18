import express from 'express';
import cors from 'cors';
import fs from 'node:fs';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => {
    res.json({
        status: "success",
        message: "Hello from backend"
    });
});

// Get Channel Configuration API
app.get('/getChannelConfig', (req, res) => {
    try {
        const data = fs.readFileSync(
            new URL('./data/channelConfig.json', import.meta.url),
            'utf8'
        );
        res.json(JSON.parse(data));
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Failed to fetch channel configuration"
        });
    }
});


app.listen(8080, () => {
    console.log("API running on port 8080");
});
