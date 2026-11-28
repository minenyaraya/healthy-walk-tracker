(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<header>
  <h1>Healthy Walk Tracker</h1>
  <nav class="nav-menu">
    <a href="#weather-section">Weather</a>
    <a href="#ai-coach">AI Coach</a>
    <a href="#log-section">Add Walk</a>
    <a href="#stats-section">Statistics</a>
    <a href="#history-section">History</a>
    <a href="#ideas-section">Ideas</a>
  </nav>
</header>

<main>
  <section id="weather-section">
    <h2>Today's Weather</h2>
    <p id="weather">Loading weather...</p>
  </section>

  <section id="ai-coach">
    <h2>AI Smart Walk Coach</h2>
    <p id="aiSummary">Analyzing your walks and weather...</p>
    <p id="aiGoal"><strong>Suggested Goal:</strong> Calculating...</p>
  </section>

  <section id="log-section">
    <h2>Add New Walk</h2>

    <input
      id="distance"
      type="number"
      step="0.1"
      placeholder="Distance (miles)"
    >

    <button id="addWalkBtn">Add Walk</button>
  </section>

  <section id="stats-section">
    <h2>Statistics</h2>

    <p>Total Walks:
      <span id="totalWalks">0</span>
    </p>

    <p>Total Distance:
      <span id="totalDistance">0</span> miles
    </p>

    <p>Weekly Summary (Last 7 Days):
      <span id="weeklyDistance">0</span> miles
    </p>

    <p>Monthly Summary (Last 30 Days):
      <span id="monthlyDistance">0</span> miles
    </p>
  </section>

  <section id="history-section">
    <h2>Walk History</h2>

    <ul id="walkList"></ul>
  </section>

  <section id="ideas-section">
    <h2>Family Walk Ideas</h2>
    <ul id="tipsList"></ul>
  </section>
</main>
`;var e=document.querySelector(`#addWalkBtn`),t=document.querySelector(`#walkList`),n=document.querySelector(`#totalWalks`),r=document.querySelector(`#totalDistance`),i=document.querySelector(`#weeklyDistance`),a=document.querySelector(`#monthlyDistance`),o=JSON.parse(localStorage.getItem(`walks`))||[];function s(){let e=document.querySelector(`#aiSummary`),t=document.querySelector(`#aiGoal`);if(o.length===0){e.textContent=`AI Insight: You have not logged any walks yet. Starting small builds lasting family habits!`,t.innerHTML=`<strong>Suggested Goal:</strong> Complete a starter 0.5-mile walk today.`;return}let n=o.reduce((e,t)=>e+Number(t.distance),0)/o.length,r=(n*1.1).toFixed(1);e.textContent=`AI Summary: You average ${n.toFixed(1)} miles per walk across ${o.length} session(s). Keep up the steady pace!`,t.innerHTML=`<strong>Suggested Next Goal:</strong> Aim for ${r} miles on your next walk (+10% progressive target).`}function c(){t.innerHTML=``;let e=0,l=0,u=0,d=Date.now();o.forEach((n,r)=>{let i=document.createElement(`li`),a=n.date?` (${n.date})`:``;i.innerHTML=`
      <span>${n.distance} miles${a}</span>
      <button class="delete-btn" data-index="${r}">Delete</button>
    `,t.appendChild(i);let o=Number(n.distance);e+=o;let s=n.timestamp||(n.date?new Date(n.date).getTime():d),c=(d-s)/864e5;c<=7&&(l+=o),c<=30&&(u+=o)}),document.querySelectorAll(`.delete-btn`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.getAttribute(`data-index`);o.splice(t,1),localStorage.setItem(`walks`,JSON.stringify(o)),c()})}),n.textContent=o.length,r.textContent=e.toFixed(1),i.textContent=l.toFixed(1),a.textContent=u.toFixed(1),s()}e.addEventListener(`click`,()=>{let e=document.querySelector(`#distance`).value;e&&(o.push({distance:e,date:new Date().toLocaleDateString(),timestamp:Date.now()}),localStorage.setItem(`walks`,JSON.stringify(o)),c(),document.querySelector(`#distance`).value=``)}),c();async function l(){try{let e=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=35.65&longitude=-97.48&current=temperature_2m`)).json();document.querySelector(`#weather`).textContent=`Current temperature: ${e.current.temperature_2m}°C`}catch{document.querySelector(`#weather`).textContent=`Weather unavailable`}}l();async function u(){try{let e=await(await fetch(`./tips.json`)).json(),t=document.querySelector(`#tipsList`);e.ideas.forEach(e=>{let n=document.createElement(`li`);n.innerHTML=`<strong>${e.title} (${e.distance}):</strong> ${e.tip}`,t.appendChild(n)})}catch(e){console.error(`Error loading tips:`,e)}}u();