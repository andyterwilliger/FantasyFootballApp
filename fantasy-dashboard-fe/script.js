const standingsTableBody = document.getElementById('standingsBody');

const navYears = document.querySelectorAll('#seasonSelect .dropdown-item');
let selectedYear = '2019';

function fetchStandings(year) {
  fetch(`http://localhost:3001/api/standings?year=${year}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      const teams = data.teams;
      standingsTableBody.innerHTML = ''; // Clear existing rows
      teams.sort((a, b) => a.rankCalculatedFinal - b.rankCalculatedFinal);
      teams.forEach((team, index) => {
        const row = document.createElement('tr');
        const h1 = document.getElementById('yearHeader');
        h1.textContent = year;
        row.innerHTML = `
          <td>${team.rankCalculatedFinal}</td>
          <td>${team.name}</td>
          <td>${team.record.overall.wins}</td>
          <td>${team.record.overall.losses}</td>
          <td>${team.record.overall.ties}</td>
          <td>${Math.round(team.record.overall.pointsFor * 100)}</td>
          <td>${Math.round(team.record.overall.pointsAgainst * 100)}</td>
        `;
        standingsTableBody.appendChild(row);
      });
    })
    .catch((error) => console.error('Error fetching standings:', error));

}
navYears.forEach((year) => {
  year.addEventListener('click', (event) => {
    event.preventDefault();
    selectedYear = year.innerText;
    fetchStandings(selectedYear);
  });
});

// 🔵 Fetch and render 2019 standings by default on page load
window.addEventListener('DOMContentLoaded', () => {
  fetchStandings(selectedYear);
});
// fetch("http://localhost:3001/api/standings")
//   .then(response => response.json())
//   .then(data =>{
//     console.log(data);
//     const teams = data.teams;

//   })
