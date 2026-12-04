// GLOBAL PACKAGE DATA STORAGE
let packagesSent = [];

// SCREEN SWITCHER (SINGLE ACTION FLOW)
function nextScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// GAME 1: COOKING LOGIC
let addedIngredients = [];
function addIngredient(name, tag) {
  if (!addedIngredients.includes(name)) {
    addedIngredients.push(name);
    
    // Add tag badge under clay pot
    const badge = document.createElement('span');
    badge.className = 'tag-badge';
    badge.innerText = `✓ ${name}`;
    document.getElementById('pot-contents').appendChild(badge);
  }

  if (addedIngredients.length >= 4) {
    document.getElementById('btn-cook-next').classList.remove('hidden');
  }
}

// GAME 2: FARMING LOGIC
let harvestedCount = 0;
function harvestCrop(btn, isLinsa) {
  if (isLinsa) {
    btn.style.opacity = '0.3';
    btn.disabled = true;
    harvestedCount++;
    document.getElementById('farm-status').innerText = `Harvested: ${harvestedCount} / 3`;

    if (harvestedCount >= 3) {
      document.getElementById('btn-farm-next').classList.remove('hidden');
    }
  } else {
    alert("Ouch! You clicked the wild boar (opon)! Watch out for crops!");
  }
}

// GAME 3: ARCHIVE LOGIC
let sortedCount = 0;
function sortArchive(btn, infoText) {
  btn.style.display = 'none';
  sortedCount++;

  const item = document.createElement('div');
  item.style.fontSize = '12px';
  item.style.marginTop = '4px';
  item.innerText = `📂 ${infoText}`;
  document.getElementById('sorted-list').appendChild(item);

  if (sortedCount >= 3) {
    document.getElementById('btn-archive-next').classList.remove('hidden');
  }
}

// GAME 4: SHIPPING & CUTSCENE LOGIC
function triggerDelivery() {
  const city = document.getElementById('dest-city').value;
  const note = document.getElementById('package-msg').value || "Warm thoughts and home flavors from Camalig!";

  // Store in global package array
  packagesSent.push({
    city: city,
    message: note,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  // Set Cutscene text
  document.getElementById('cutscene-title').innerText = `Destination: ${city}`;
  document.getElementById('cutscene-text').innerText = `Flying package with note: "${note}"`;

  // Show Cutscene Screen
  nextScreen('screen-cutscene');

  // After 3.5 seconds, auto transition to Final Web Summary
  setTimeout(() => {
    renderSummary();
    nextScreen('screen-summary');
  }, 3500);
}

// RENDER FINAL SUMMARY
function renderSummary() {
  const container = document.getElementById('summary-grid');
  container.innerHTML = '';

  packagesSent.forEach((pkg, index) => {
    const card = document.createElement('div');
    card.className = 'summary-card';
    card.innerHTML = `
      <strong>📦 Package #${index + 1} to ${pkg.city}</strong>
      <p>"${pkg.message}"</p>
      <small style="color:#a0aec0;">Sent at ${pkg.time}</small>
    `;
    container.appendChild(card);
  });
}

// RESET APP
function resetApp() {
  addedIngredients = [];
  harvestedCount = 0;
  sortedCount = 0;
  document.getElementById('pot-contents').innerHTML = '';
  document.getElementById('sorted-list').innerHTML = '';
  document.getElementById('package-msg').value = '';
  document.getElementById('btn-cook-next').classList.add('hidden');
  document.getElementById('btn-farm-next').classList.add('hidden');
  document.getElementById('btn-archive-next').classList.add('hidden');
  
  // Reset buttons
  document.querySelectorAll('.crop-btn').forEach(b => { b.style.opacity = '1'; b.disabled = false; });
  document.querySelectorAll('.archive-btn').forEach(b => { b.style.display = 'block'; });

  nextScreen('screen-title');
}