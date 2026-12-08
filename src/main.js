import './style.css'

document.querySelector('#app').innerHTML = `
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
`

const addWalkBtn = document.querySelector('#addWalkBtn')
const walkList = document.querySelector('#walkList')
const totalWalks = document.querySelector('#totalWalks')
const totalDistance = document.querySelector('#totalDistance')
const weeklyDistance = document.querySelector('#weeklyDistance')
const monthlyDistance = document.querySelector('#monthlyDistance')

const homeLink = document.querySelector('#homeLink')
const walkLink = document.querySelector('#walkLink')
const statsLink = document.querySelector('#statsLink')

const weatherSection = document.querySelector('#weather-section')
const aiCoachSection = document.querySelector('#ai-coach')
const logSection = document.querySelector('#log-section')
const historySection = document.querySelector('#history-section')
const statsSection = document.querySelector('#stats-section')
const ideasSection = document.querySelector('#ideas-section')
const homeSection = document.querySelector('#homeSection')

function showHome() {
  weatherSection.style.display = 'block'
  homeSection.style.display = 'flex'

  logSection.style.display = 'none'
  historySection.style.display = 'none'

  statsSection.style.display = 'none'
  ideasSection.style.display = 'none'
}
function showWalkLog() {
  weatherSection.style.display = 'none'
  homeSection.style.display = 'none'

  logSection.style.display = 'block'
  historySection.style.display = 'block'

  statsSection.style.display = 'none'
  ideasSection.style.display = 'none'
}

function showStatistics() {
  weatherSection.style.display = 'none'
  homeSection.style.display = 'none'

  logSection.style.display = 'none'
  historySection.style.display = 'none'

  statsSection.style.display = 'block'
  ideasSection.style.display = 'block'
}
homeLink.addEventListener('click', (e) => {
  e.preventDefault()
  showHome()
})

walkLink.addEventListener('click', (e) => {
  e.preventDefault()
  showWalkLog()
})

statsLink.addEventListener('click', (e) => {
  e.preventDefault()
  showStatistics()
})

showHome()

let walks =
  JSON.parse(localStorage.getItem('walks')) || []
let currentTemp = null

function updateAICoach() {
  const aiSummary = document.querySelector('#aiSummary')
  const aiGoal = document.querySelector('#aiGoal')

  if (walks.length === 0) {
    aiSummary.textContent =
      'AI Insight: You have not logged any walks yet. Starting small builds lasting family habits!'
    aiGoal.innerHTML =
      '<strong>Suggested Goal:</strong> Complete a starter 0.5-mile walk today.'
    return
  }

  const totalDist = walks.reduce((sum, w) => sum + Number(w.distance), 0)
  const avgDist = totalDist / walks.length
  const nextGoal = (avgDist * 1.1).toFixed(1)

  let weatherAdvice = 'Keep up the steady pace!'
  if (currentTemp !== null) {
    if (currentTemp > 28) {
      weatherAdvice = 'It is warm outside—bring water and walk in shaded areas.'
    } else if (currentTemp < 10) {
      weatherAdvice = 'It is chilly—wear layers and warm up before stepping out.'
    } else {
      weatherAdvice = 'Weather conditions are ideal for an outdoor family walk!'
    }
  }

  aiSummary.textContent = `AI Summary: You average ${avgDist.toFixed(1)} miles per walk across ${walks.length} session(s). ${weatherAdvice}`
  aiGoal.innerHTML = `<strong>Suggested Next Goal:</strong> Aim for ${nextGoal} miles on your next walk (+10% progressive target).`
}

function renderWalks() {
  walkList.innerHTML = ''

  let distanceSum = 0
  let weeklySum = 0
  let monthlySum = 0
  const now = Date.now()
  const oneDayMs = 24 * 60 * 60 * 1000

  walks.forEach((walk, index) => {
    const li = document.createElement('li')
    const walkDate = walk.date ? ` (${walk.date})` : ''

    li.innerHTML = `
      <span>${walk.distance} miles${walkDate}</span>
      <button class="delete-btn" data-index="${index}">Delete</button>
    `

    walkList.appendChild(li)

    const dist = Number(walk.distance)
    distanceSum += dist

    const walkTime = walk.timestamp || (walk.date ? new Date(walk.date).getTime() : now)
    const daysAgo = (now - walkTime) / oneDayMs

    if (daysAgo <= 7) {
      weeklySum += dist
    }
    if (daysAgo <= 30) {
      monthlySum += dist
    }
  })

  document.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index')
      walks.splice(index, 1)
      localStorage.setItem('walks', JSON.stringify(walks))
      renderWalks()
    })
  })

  totalWalks.textContent = walks.length
  totalDistance.textContent = distanceSum.toFixed(1)
  weeklyDistance.textContent = weeklySum.toFixed(1)
  monthlyDistance.textContent = monthlySum.toFixed(1)
  updateAICoach()
}

addWalkBtn.addEventListener('click', () => {
  const distance =
    document.querySelector('#distance').value

  if (!distance) return

  walks.push({
    distance,
    date: new Date().toLocaleDateString(),
    timestamp: Date.now()
  })

  localStorage.setItem(
    'walks',
    JSON.stringify(walks)
  )

  renderWalks()

  document.querySelector('#distance').value = ''
})

renderWalks()

async function loadWeather() {
  try {
    const response = await fetch(
       'https://api.open-meteo.com/v1/forecast?latitude=35.65&longitude=-97.48&current=temperature_2m,weather_code'
    )

    const data = await response.json()

    document.querySelector('#weather').textContent =
      `Current temperature: ${data.current.temperature_2m}°C`
      const weatherIcon = document.querySelector('#weatherIcon')

      if (data.current.temperature_2m > 25) {
        weatherIcon.textContent = '☀️'
      } else if (data.current.temperature_2m > 15) {
        weatherIcon.textContent = '⛅'
      } else {
        weatherIcon.textContent = '☁️'
      }
  } catch (error) {
    document.querySelector('#weather').textContent =
      'Weather unavailable'
  }
}


loadWeather()

async function loadTips() {
  try {
    const response = await fetch('./tips.json')
    const data = await response.json()
    const tipsList = document.querySelector('#tipsList')

    data.ideas.forEach((item) => {
      const li = document.createElement('li')
      li.innerHTML = `<strong>${item.title} (${item.distance}):</strong> ${item.tip}`
      tipsList.appendChild(li)
    })
  } catch (error) {
    console.error('Error loading tips:', error)
  }
}

loadTips()
