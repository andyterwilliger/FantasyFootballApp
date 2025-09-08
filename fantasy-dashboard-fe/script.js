const standingsTableBody = document.getElementById('standingsBody');

fetch("http://localhost:3001/api/standings")
  .then(response => response.json())
  .then(data =>{
    console.log(data);
    const teams = data.teams;
  
  })