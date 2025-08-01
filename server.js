const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send(" Backend is Live! Try /api/intern");
});

app.get('/api/intern', (req, res) => {
  res.json({
    name: "Jairaj Choudhary",
    referralCode: "jairaj2025",
    totalDonations: 3200
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});