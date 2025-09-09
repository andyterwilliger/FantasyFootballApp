const standingsTableBody = document.getElementById('standingsBody');

const navYears = document.querySelectorAll('#seasonSelect .dropdown-item');

navYears.forEach((year) => {
  year.addEventListener('click', (event) => {
    console.log(year, 'YEAR');
    event.preventDefault();
    const selectedYear = year.innerText;
    console.log(selectedYear, 'SELECTED YEAR');
    fetch(`http://localhost:3001/api/standings?year=${selectedYear}`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        const teams = data.teams;
        standingsTableBody.innerHTML = ''; // Clear existing rows

        teams.forEach((team, index) => {
          const row = document.createElement('tr');
          row.innerHTML = `
            <td>${team.rankCalculatedFinal}</td>
            <td>${team.name}</td>
            <td>${team.record.overall.wins}</td>
            <td>${team.record.overall.losses}</td>
            <td>${team.record.overall.ties}</td>
            <td>${team.record.overall.pointsFor}</td>
            <td>${team.record.overall.pointsAgainst}</td>
            <td>${team.pointDifference}</td>
          `;
          standingsTableBody.appendChild(row);
        });
      })
      .catch((error) => console.error('Error fetching standings:', error));
  });
});

// fetch("http://localhost:3001/api/standings")
//   .then(response => response.json())
//   .then(data =>{
//     console.log(data);
//     const teams = data.teams;

//   })
