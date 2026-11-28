import '/healthy-walk-tracker/src/style.css'

document.querySelector('#app').innerHTML = `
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
`

const addWalkBtn = document.querySelector('#addWalkBtn')
const walkList = document.querySelector('#walkList')
const totalWalks = document.querySelector('#totalWalks')
const totalDistance = document.querySelector('#totalDistance')

let walks =
  JSON.parse(localStorage.getItem('walks')) || []

function renderWalks() {
  walkList.innerHTML = ''

  let distanceSum = 0

  walks.forEach((walk) => {
    const li = document.createElement('li')

    li.textContent = `${walk.distance} miles`

    walkList.appendChild(li)

    distanceSum += Number(walk.distance)
  })

  totalWalks.textContent = walks.length
  totalDistance.textContent = distanceSum.toFixed(1)
}

addWalkBtn.addEventListener('click', () => {
  const distance =
    document.querySelector('#distance').value

  if (!distance) return

  walks.push({
    distance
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
      'https://api.open-meteo.com/v1/forecast?latitude=35.65&longitude=-97.48&current=temperature_2m'
    )

    const data = await response.json()

    document.querySelector('#weather').textContent =
      `Current temperature: ${data.current.temperature_2m}°C`
  } catch (error) {
    document.querySelector('#weather').textContent =
      'Weather unavailable'
  }
}

loadWeather()