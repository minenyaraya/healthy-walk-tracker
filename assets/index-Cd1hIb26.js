(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<header>
  <h1>Healthy Walk Tracker</h1>
  <nav class="nav-menu">
    <a href="#" id="homeLink">Home</a>
    <a href="#" id="walkLink">Walk Log</a>
    <a href="#" id="statsLink">Statistics</a>
  </nav>
</header>

<main>
  <section id="weather-section">
    <h2>Today's Weather</h2>
    <p id="weather">Loading weather...</p>
    <p id="weatherIcon" style="font-size:80px;">☀️</p>
  </section>

  <div id="homeSection" style="display:flex; gap:20px; align-items:flex-start;">
    <section id="ai-coach">
      <h2>AI Smart Walk Coach</h2>
      <p id="aiSummary">Analyzing your walks and weather...</p>
      <p id="aiGoal"><strong>Suggested Goal:</strong> Calculating...</p>
    </section>

    <img
      src="/healthy-walk-tracker/park.jpg"
      alt="Park Hafer"
      style="width:450px; border-radius:10px;">
  </div>
  <section id="log-section">

    <div style="display:flex; gap:20px; align-items:flex-start;">

      <div>
        <h2>Add New Walk</h2>

        <input
          id="distance"
          type="number"
          step="0.1"
          placeholder="Distance (miles)"
        >

        <button id="addWalkBtn">Add Walk</button>
      </div>

      <img
        src="/healthy-walk-tracker/edmondgirlspage.jpg"
        alt="Walking"
        style="width:450px; border-radius:12px;">
  </div>

</section>
<section id="stats-section">
    <h2>Statistics</h2>

    <img
      src="/healthy-walk-tracker/trophy.png"
      alt="Trophy"
      style="width:180px; float:right; margin-left:20px;">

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
`;var e=document.querySelector(`#addWalkBtn`),t=document.querySelector(`#walkList`),n=document.querySelector(`#totalWalks`),r=document.querySelector(`#totalDistance`),i=document.querySelector(`#weeklyDistance`),a=document.querySelector(`#monthlyDistance`),o=document.querySelector(`#homeLink`),s=document.querySelector(`#walkLink`),c=document.querySelector(`#statsLink`),l=document.querySelector(`#weather-section`);document.querySelector(`#ai-coach`);var u=document.querySelector(`#log-section`),d=document.querySelector(`#history-section`),f=document.querySelector(`#stats-section`),p=document.querySelector(`#ideas-section`),m=document.querySelector(`#homeSection`);function h(){l.style.display=`block`,m.style.display=`flex`,u.style.display=`none`,d.style.display=`none`,f.style.display=`none`,p.style.display=`none`}function g(){l.style.display=`none`,m.style.display=`none`,u.style.display=`block`,d.style.display=`block`,f.style.display=`none`,p.style.display=`none`}function _(){l.style.display=`none`,m.style.display=`none`,u.style.display=`none`,d.style.display=`none`,f.style.display=`block`,p.style.display=`block`}o.addEventListener(`click`,e=>{e.preventDefault(),h()}),s.addEventListener(`click`,e=>{e.preventDefault(),g()}),c.addEventListener(`click`,e=>{e.preventDefault(),_()}),h();var v=JSON.parse(localStorage.getItem(`walks`))||[];function y(){let e=document.querySelector(`#aiSummary`),t=document.querySelector(`#aiGoal`);if(v.length===0){e.textContent=`AI Insight: You have not logged any walks yet. Starting small builds lasting family habits!`,t.innerHTML=`<strong>Suggested Goal:</strong> Complete a starter 0.5-mile walk today.`;return}let n=v.reduce((e,t)=>e+Number(t.distance),0)/v.length,r=(n*1.1).toFixed(1);e.textContent=`AI Summary: You average ${n.toFixed(1)} miles per walk across ${v.length} session(s). Keep up the steady pace!`,t.innerHTML=`<strong>Suggested Next Goal:</strong> Aim for ${r} miles on your next walk (+10% progressive target).`}function b(){t.innerHTML=``;let e=0,o=0,s=0,c=Date.now();v.forEach((n,r)=>{let i=document.createElement(`li`),a=n.date?` (${n.date})`:``;i.innerHTML=`
      <span>${n.distance} miles${a}</span>
      <button class="delete-btn" data-index="${r}">Delete</button>
    `,t.appendChild(i);let l=Number(n.distance);e+=l;let u=n.timestamp||(n.date?new Date(n.date).getTime():c),d=(c-u)/864e5;d<=7&&(o+=l),d<=30&&(s+=l)}),document.querySelectorAll(`.delete-btn`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.getAttribute(`data-index`);v.splice(t,1),localStorage.setItem(`walks`,JSON.stringify(v)),b()})}),n.textContent=v.length,r.textContent=e.toFixed(1),i.textContent=o.toFixed(1),a.textContent=s.toFixed(1),y()}e.addEventListener(`click`,()=>{let e=document.querySelector(`#distance`).value;e&&(v.push({distance:e,date:new Date().toLocaleDateString(),timestamp:Date.now()}),localStorage.setItem(`walks`,JSON.stringify(v)),b(),document.querySelector(`#distance`).value=``)}),b();async function x(){try{let e=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=35.65&longitude=-97.48&current=temperature_2m,weather_code`)).json();document.querySelector(`#weather`).textContent=`Current temperature: ${e.current.temperature_2m}°C`;let t=document.querySelector(`#weatherIcon`);t.textContent=e.current.temperature_2m>25?`☀️`:e.current.temperature_2m>15?`⛅`:`☁️`}catch{document.querySelector(`#weather`).textContent=`Weather unavailable`}}x();async function S(){try{let e=await(await fetch(`./tips.json`)).json(),t=document.querySelector(`#tipsList`);e.ideas.forEach(e=>{let n=document.createElement(`li`);n.innerHTML=`<strong>${e.title} (${e.distance}):</strong> ${e.tip}`,t.appendChild(n)})}catch(e){console.error(`Error loading tips:`,e)}}S();