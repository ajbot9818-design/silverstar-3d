// Saves the map on this device so it opens without a signal.
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{document.getElementById('offl').textContent='The map is saved on this device and opens without a signal.'}).catch(()=>{});
