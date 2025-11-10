const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('YOLO web app is live!'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
