async function loadConfig() {
  const res = await fetch('config.json');
  const data = await res.json();

  // Updates
  const updatesList = document.getElementById('updates-list');
  data.updates.forEach(update => {
    const li = document.createElement('li');
    li.textContent = update;
    updatesList.appendChild(li);
  });

  // Leaders
  const leadersList = document.getElementById('leaders-list');
  data.leaders.forEach(leader => {
    const card = document.createElement('div');
    card.className = "p-3 border rounded shadow flex items-center space-x-3";
    card.innerHTML = `<img src="${leader.photo}" alt="${leader.name}" class="w-16 h-16 rounded-full"/> 
                      <div><h3 class="font-bold">${leader.name}</h3><p>${leader.role}</p></div>`;
    leadersList.appendChild(card);
  });

  // Campaigns
  const campaignsList = document.getElementById('campaigns-list');
  data.campaigns.forEach(campaign => {
    const li = document.createElement('li');
    li.textContent = campaign;
    campaignsList.appendChild(li);
  });
}

loadConfig();
