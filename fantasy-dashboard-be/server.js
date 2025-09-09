require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
console.log('LEAGUE_ID:', process.env.LEAGUE_ID);
console.log('ESPN_S2:', process.env.ESPN_S2);
console.log('SWID:', process.env.SWID);
app.get('/api/standings', async (req, res) => {
  const year = req.query.year || '2019';

  try {
    const response = await axios.get(
      `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/${year}/segments/0/leagues/${process.env.LEAGUE_ID}?view=mTeam&view=mStandings`,
      {
        headers: {
          Cookie: `espn_s2=${process.env.ESPN_S2};SWID=${process.env.SWID}`,
        },
      }
    );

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
