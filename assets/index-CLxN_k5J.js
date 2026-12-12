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
    <p id="weatherIcon" style="font-size:80px;margin-left:90px;">☀️</p>
    <div id="weatherTips">
      <h3>Walk Tips</h3>
      <ul id="weatherTipsList"></ul>
    </div>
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
        <br><br>

        <h3>Monthly Goal</h3>


        <p id="currentMonth"></p>

        <input
          id="monthlyGoal"
          type="number"
          step="0.1"
          placeholder="Goal for this month (miles)"
        >

      <button id="saveGoalBtn">Save Goal</button>

      <p id="goalDisplay"></p>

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
      id="trophy"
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

    <p>Last 3 Months:
      <span id="threeMonthDistance">0</span> miles
    </p>

    <p>Last 6 Months:
      <span id="sixMonthDistance">0</span> miles
    </p>

    <p>Last 12 Months:
      <span id="yearDistance">0</span> miles
    </p>

  </section>

  <div id="historyContainer">

    <section id="history-section">
      <h2>Walk History</h2>
      <ul id="walkList"></ul>
    </section>

    <section id="monthly-history-section">
      <h2>Monthly History</h2>
      <ul id="monthlyHistoryList"></ul>
    </section>

  </div>
    <section id="ideas-section">
      <h2>Family Walk Ideas</h2>
      <ul id="tipsList"></ul>
    </section>
</main>
`;var e=document.querySelector(`#addWalkBtn`),t=document.querySelector(`#walkList`),n=document.querySelector(`#totalWalks`),r=document.querySelector(`#monthlyHistoryList`),i=document.querySelector(`#totalDistance`),a=document.querySelector(`#weeklyDistance`),o=document.querySelector(`#monthlyDistance`),s=document.querySelector(`#threeMonthDistance`),c=document.querySelector(`#sixMonthDistance`),l=document.querySelector(`#yearDistance`),u=document.querySelector(`#monthlyGoal`),d=document.querySelector(`#saveGoalBtn`),f=document.querySelector(`#goalDisplay`),p=document.querySelector(`#currentMonth`);p.textContent=new Date().toLocaleDateString(`en-US`,{month:`long`,year:`numeric`});var m=document.querySelector(`#homeLink`),h=document.querySelector(`#walkLink`),g=document.querySelector(`#statsLink`),_=document.querySelector(`#weather-section`);document.querySelector(`#ai-coach`);var v=document.querySelector(`#log-section`),y=document.querySelector(`#history-section`),b=document.querySelector(`#stats-section`),x=document.querySelector(`#ideas-section`),S=document.querySelector(`#homeSection`),C=document.querySelector(`#monthly-history-section`);function w(){_.style.display=`block`,S.style.display=`flex`,v.style.display=`none`,y.style.display=`none`,b.style.display=`none`,x.style.display=`none`,C.style.display=`none`}function T(){_.style.display=`none`,S.style.display=`none`,v.style.display=`block`,y.style.display=`block`,b.style.display=`none`,x.style.display=`none`,C.style.display=`block`}function E(){_.style.display=`none`,S.style.display=`none`,v.style.display=`none`,y.style.display=`none`,b.style.display=`block`,x.style.display=`block`,C.style.display=`none`}m.addEventListener(`click`,e=>{e.preventDefault(),w()}),h.addEventListener(`click`,e=>{e.preventDefault(),T()}),g.addEventListener(`click`,e=>{e.preventDefault(),E()}),w();var D=JSON.parse(localStorage.getItem(`walks`))||[],O=null,k=localStorage.getItem(`monthlyGoal`)||``;k&&(f.innerHTML=`Current Goal: ${k} miles<br>
      Progress This Month: ${Number(o.textContent)} / ${k} miles`);function A(){let e=document.querySelector(`#aiSummary`),t=document.querySelector(`#aiGoal`);if(D.length===0){e.textContent=`AI Insight: You have not logged any walks yet. Starting small builds lasting family habits!`,t.innerHTML=`<strong>Suggested Goal:</strong> Complete a starter 0.5-mile walk today.`;return}let n=D.reduce((e,t)=>e+Number(t.distance),0)/D.length,r=(n*1.1).toFixed(1),i=`Keep up the steady pace!`;O!==null&&(i=O>85?`It is warm outside—bring water and walk in shaded areas.`:O<50?`It is chilly—wear layers and warm up before stepping out.`:`Weather conditions are ideal for an outdoor family walk!`),e.textContent=`AI Summary: You average ${n.toFixed(1)} miles per walk across ${D.length} session(s). ${i}`,t.innerHTML=`<strong>Suggested Next Goal:</strong> Aim for ${r} miles on your next walk (+10% progressive target).`}function j(){t.innerHTML=``,r.innerHTML=``;let e=0,u=0,d=0,p=0,m=0,h=0,g={},_=Date.now();D.forEach((n,r)=>{let i=document.createElement(`li`),a=n.date?` (${n.date})`:``;i.innerHTML=`
      <span>${n.distance} miles${a}</span>
      <button class="delete-btn" data-index="${r}">Delete</button>
    `,t.appendChild(i);let o=Number(n.distance);e+=o;let s=new Date(n.timestamp).toLocaleDateString(`en-US`,{month:`long`,year:`numeric`});g[s]||(g[s]=0),g[s]+=o;let c=n.timestamp||(n.date?new Date(n.date).getTime():_),l=(_-c)/864e5;l<=7&&(u+=o),l<=30&&(d+=o),l<=90&&(p+=o),l<=180&&(m+=o),l<=365&&(h+=o)}),document.querySelectorAll(`.delete-btn`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.getAttribute(`data-index`);D.splice(t,1),localStorage.setItem(`walks`,JSON.stringify(D)),j()})}),n.textContent=D.length,i.textContent=e.toFixed(1),a.textContent=u.toFixed(1),o.textContent=d.toFixed(1),s.textContent=p.toFixed(1),c.textContent=m.toFixed(1),l.textContent=h.toFixed(1);let v=localStorage.getItem(`monthlyGoal`);v&&(f.innerHTML=`Current Goal: ${v} miles<br>
      Progress This Month: ${d.toFixed(1)} / ${v} miles`),Object.entries(g).forEach(([e,t])=>{let n=document.createElement(`li`);n.textContent=`${e} - ${t.toFixed(1)} miles`,r.appendChild(n)}),A()}d.addEventListener(`click`,()=>{let e=u.value;e&&(localStorage.setItem(`monthlyGoal`,e),f.innerHTML=`Current Goal: ${e} miles<br>
    Progress This Month: ${Number(o.textContent)} / ${e} miles`,u.value=``)}),e.addEventListener(`click`,()=>{let e=document.querySelector(`#distance`).value;e&&(D.push({distance:e,date:new Date().toLocaleDateString(),timestamp:Date.now()}),localStorage.setItem(`walks`,JSON.stringify(D)),j(),document.querySelector(`#distance`).value=``)}),j();async function M(){try{let e=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=35.65&longitude=-97.48&current=temperature_2m,weather_code`)).json(),t=e.current.weather_code,n=e.current.temperature_2m*9/5+32;O=n,A(),document.querySelector(`#weather`).textContent=`Current temperature: ${n.toFixed(0)}°F`;let r=document.querySelector(`#weatherIcon`),i=document.querySelector(`#weatherTips`);i.innerHTML=t>=71&&t<=77?`
          <h3>Walk Tips</h3>
          <ul>
            <li>Snow is expected today.</li>
            <li>Consider an indoor walk for safer conditions.</li>
          </ul>
      `:t>=51&&t<=67?`
            <h3>Walk Tips</h3>
            <ul>
              <li>Rainy conditions detected.</li>
              <li>Consider an indoor walk for safer conditions.</li>
            </ul>
        `:n>85?`
          <h3>Walk Tips</h3>
          <ul id="weatherTipsList">
            <li>Sunny day! Don't forget your water bottle.</li>
            <li>Consider walking early in the morning or later in the evening.</li>
          </ul>
        `:n>50?`
          <h3>Walk Tips</h3>
          <ul id="weatherTipsList">
            <li>A light jacket may be helpful.</li>
            <li>Great weather for an outdoor almost cold walk.</li>
          </ul>
        `:`
          <h3>Walk Tips</h3>
          <ul id="weatherTipsList">
            <li>Consider an indoor walking location.</li>
            <li>If walking outside, wear a warm jacket and keep the walk short.</li>
          </ul>
        `,r.textContent=t>=71&&t<=77?`❄️`:t>=51&&t<=67?`🌧️`:n>85?`☀️`:n>50?`⛅`:`☁️`}catch{document.querySelector(`#weather`).textContent=`Weather unavailable`}}M();async function N(){try{let e=await(await fetch(`./tips.json`)).json(),t=document.querySelector(`#tipsList`);e.ideas.forEach(e=>{let n=document.createElement(`li`);n.innerHTML=`<strong>${e.title} (${e.distance}):</strong> ${e.tip}`,t.appendChild(n)})}catch(e){console.error(`Error loading tips:`,e)}}N();