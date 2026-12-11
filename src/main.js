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
`

const addWalkBtn = document.querySelector('#addWalkBtn')
const walkList = document.querySelector('#walkList')
const totalWalks = document.querySelector('#totalWalks')
const monthlyHistoryList = document.querySelector('#monthlyHistoryList')
const totalDistance = document.querySelector('#totalDistance')
const weeklyDistance = document.querySelector('#weeklyDistance')
const monthlyDistance = document.querySelector('#monthlyDistance')

const threeMonthDistance = document.querySelector('#threeMonthDistance')
const sixMonthDistance = document.querySelector('#sixMonthDistance')
const yearDistance = document.querySelector('#yearDistance')

const monthlyGoal = document.querySelector('#monthlyGoal')
const saveGoalBtn = document.querySelector('#saveGoalBtn')
const goalDisplay = document.querySelector('#goalDisplay')
const currentMonth =document.querySelector('#currentMonth')

currentMonth.textContent =
  new Date().toLocaleDateString(
    'en-US',
    {
      month: 'long',
      year: 'numeric'
    }
  )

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
const monthlyHistorySection =
  document.querySelector('#monthly-history-section')

function showHome() {
  weatherSection.style.display = 'block'
  homeSection.style.display = 'flex'

  logSection.style.display = 'none'
  historySection.style.display = 'none'

  statsSection.style.display = 'none'
  ideasSection.style.display = 'none'

  monthlyHistorySection.style.display = 'none'
}
function showWalkLog() {
  weatherSection.style.display = 'none'
  homeSection.style.display = 'none'

  logSection.style.display = 'block'
  historySection.style.display = 'block'

  statsSection.style.display = 'none'
  ideasSection.style.display = 'none'
  monthlyHistorySection.style.display = 'block'
}

function showStatistics() {
  weatherSection.style.display = 'none'
  homeSection.style.display = 'none'

  logSection.style.display = 'none'
  historySection.style.display = 'none'

  statsSection.style.display = 'block'
  ideasSection.style.display = 'block'

  monthlyHistorySection.style.display = 'none'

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

let savedGoal =
  localStorage.getItem('monthlyGoal') || ''
if (savedGoal) {
  const currentMonthlyMiles =
    Number(monthlyDistance.textContent)

  goalDisplay.innerHTML =
    `Current Goal: ${savedGoal} miles<br>
      Progress This Month: ${currentMonthlyMiles} / ${savedGoal} miles`
}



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
    if (currentTemp > 85) {
      weatherAdvice = 'It is warm outside—bring water and walk in shaded areas.'
    } else if (currentTemp < 50) {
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
  monthlyHistoryList.innerHTML = ''

  let distanceSum = 0
  let weeklySum = 0
  let monthlySum = 0
  let threeMonthSum = 0
  let sixMonthSum = 0
  let yearSum = 0 

  const monthlyTotals = {}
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

    const monthYear = new Date(
      walk.timestamp
    ).toLocaleDateString(
      'en-US',
    {
        month: 'long',
        year: 'numeric'
      }
    )

    if (!monthlyTotals[monthYear]) {
      monthlyTotals[monthYear] = 0
    }

    monthlyTotals[monthYear] += dist

    const walkTime = walk.timestamp || (walk.date ? new Date(walk.date).getTime() : now)
    const daysAgo = (now - walkTime) / oneDayMs

    if (daysAgo <= 7) {
      weeklySum += dist
    }
    if (daysAgo <= 30) {
      monthlySum += dist
    }
    if (daysAgo <= 90) {
      threeMonthSum += dist
    }

    if (daysAgo <= 180) {
      sixMonthSum += dist
  }

if (daysAgo <= 365) {
  yearSum += dist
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

  threeMonthDistance.textContent =
    threeMonthSum.toFixed(1)

  sixMonthDistance.textContent =
    sixMonthSum.toFixed(1)

  yearDistance.textContent =
    yearSum.toFixed(1)

  const savedGoal = localStorage.getItem('monthlyGoal')

  if (savedGoal) {
    goalDisplay.innerHTML =
      `Current Goal: ${savedGoal} miles<br>
      Progress This Month: ${monthlySum.toFixed(1)} / ${savedGoal} miles`
  }

  Object.entries(monthlyTotals).forEach(([month, miles]) => {
    const li = document.createElement('li')
    li.textContent = `${month} - ${miles.toFixed(1)} miles`
    monthlyHistoryList.appendChild(li)
  })
  updateAICoach()
}
saveGoalBtn.addEventListener('click', () => {
  const goal = monthlyGoal.value

  if (!goal) return

  localStorage.setItem('monthlyGoal', goal)

  const currentMonthlyMiles =
    Number(monthlyDistance.textContent)

  goalDisplay.innerHTML =
    `Current Goal: ${goal} miles<br>
    Progress This Month: ${currentMonthlyMiles} / ${goal} miles`

  monthlyGoal.value = ''
})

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
    
    const weatherCode = data.current.weather_code

    const tempF =
      (data.current.temperature_2m * 9 / 5) + 32
    
    currentTemp = tempF

    updateAICoach()

    document.querySelector('#weather').textContent =
      `Current temperature: ${tempF.toFixed(0)}°F`

    const weatherIcon = document.querySelector('#weatherIcon')
    
      const weatherTips =
      document.querySelector('#weatherTips')

      if (weatherCode >= 71 && weatherCode <= 77) {
        weatherTips.innerHTML = `
          <h3>Walk Tips</h3>
          <ul>
            <li>Snow is expected today.</li>
            <li>Consider an indoor walk for safer conditions.</li>
          </ul>
      `
      } else if (weatherCode >= 51 && weatherCode <= 67) {
          weatherTips.innerHTML = `
            <h3>Walk Tips</h3>
            <ul>
              <li>Rainy conditions detected.</li>
              <li>Consider an indoor walk for safer conditions.</li>
            </ul>
        `
      }else if (tempF > 85) {
        weatherTips.innerHTML = `
          <h3>Walk Tips</h3>
          <ul id="weatherTipsList">
            <li>Sunny day! Don't forget your water bottle.</li>
            <li>Consider walking early in the morning or later in the evening.</li>
          </ul>
        `
      } else if (tempF > 50) {
        weatherTips.innerHTML = `
          <h3>Walk Tips</h3>
          <ul id="weatherTipsList">
            <li>A light jacket may be helpful.</li>
            <li>Great weather for an outdoor almost cold walk.</li>
          </ul>
        `
      } else {
        weatherTips.innerHTML = `
          <h3>Walk Tips</h3>
          <ul id="weatherTipsList">
            <li>Consider an indoor walking location.</li>
            <li>If walking outside, wear a warm jacket and keep the walk short.</li>
          </ul>
        `
    }
      
      if (weatherCode >= 71 && weatherCode <= 77) {
        weatherIcon.textContent = '❄️'
      } else if (weatherCode >= 51 && weatherCode <= 67) {
        weatherIcon.textContent = '🌧️'
      } else if (tempF > 85) {
        weatherIcon.textContent = '☀️'
      } else if (tempF > 50) {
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
