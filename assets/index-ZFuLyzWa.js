(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<header>
  <h1>Healthy Walk Tracker</h1>
</header>

<main>
  <section>
    <h2>Today's Weather</h2>
    <p id="weather">Loading weather...</p>
  </section>

  <section>
    <h2>Add New Walk</h2>

    <input
      id="distance"
      type="number"
      placeholder="Distance (miles)"
    >

    <button id="addWalkBtn">Add Walk</button>
  </section>

  <section>
    <h2>Statistics</h2>

    <p>Total Walks:
      <span id="totalWalks">0</span>
    </p>

    <p>Total Distance:
      <span id="totalDistance">0</span> miles
    </p>
  </section>

  <section>
    <h2>Walk History</h2>

    <ul id="walkList"></ul>
  </section>
</main>
`;var e=document.querySelector(`#addWalkBtn`),t=document.querySelector(`#walkList`),n=document.querySelector(`#totalWalks`),r=document.querySelector(`#totalDistance`),i=JSON.parse(localStorage.getItem(`walks`))||[];function a(){t.innerHTML=``;let e=0;i.forEach(n=>{let r=document.createElement(`li`);r.textContent=`${n.distance} miles`,t.appendChild(r),e+=Number(n.distance)}),n.textContent=i.length,r.textContent=e.toFixed(1)}e.addEventListener(`click`,()=>{let e=document.querySelector(`#distance`).value;e&&(i.push({distance:e}),localStorage.setItem(`walks`,JSON.stringify(i)),a(),document.querySelector(`#distance`).value=``)}),a();async function o(){try{let e=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=35.65&longitude=-97.48&current=temperature_2m`)).json();document.querySelector(`#weather`).textContent=`Current temperature: ${e.current.temperature_2m}°C`}catch{document.querySelector(`#weather`).textContent=`Weather unavailable`}}o();