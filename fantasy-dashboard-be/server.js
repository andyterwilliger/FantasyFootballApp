// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json()); 

app.get('/api/standings', async (req, res) => {
  try {
    const response = await axios.get('https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/2019/segments/0/leagues/77506425?view=mTeam&view=mStandings', {
      headers: {
        'Cookie': 'espn_s2=AEAFF842KXxTWQViCLS8varX%2B14IVgINJHRPU7ALAwnN4v2tx8ogf9LYm0MRJhvuhidHl7JZqkB%2BNVHZsY6QrRsPGmo58G5dlt6UW%2B3KDCj%2B3ZN4lCcD8bX530vHVjQVlx6XlatnjN%2F19seSXnLrrWMi1ZpmVrF%2BdFT%2FiL1qQeEjh74BUyeFKuETYRiKFYk9riHpRJVvSARgVR8z0vKXys5BNuN0XpAQ89u7vgcifPEqkMToGb7%2FpEhDQLPHXTIflOTVrZfDgMiQyhxnP5N%2FA2MD0wCBUK8vL3hcQPLfzedlW%2B4OX%2FpK9GZLASBpWEDGpZk%3D;SWID=F8319A2A-C378-4F80-927F-149E8D94CFE4'
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching API:', error.message);
    res.status(500).json({ error: 'Failed to fetch standings' });
  }
});

app.get('/', (req, res) => {
  res.send('Fantasy Football API is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
