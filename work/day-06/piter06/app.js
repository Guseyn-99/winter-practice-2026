const map = L.map('map', {
  preferCanvas: true, minZoom: 16, maxZoom: 19,
  maxBounds: [[59.9328, 30.322], [59.9442, 30.3446]]
}).setView([59.9376, 30.334], 16)
map.attributionControl.addAttribution(
  '<a href="https://osm.org/copyright">© OpenStreetMap</a> · OpenFreeMap / OpenMapTiles')
const colors = {
  landcover: '#b2d49b', water: '#75bff4',
  building: '#d8d1c0', transportation: '#ffffff'
}
for (const [name, color] of Object.entries(colors)) {
  L.geoJSON(city[name], {
    interactive: false,
    style: {color, weight: name === 'transportation' ? 4 : 0.6,
            fillOpacity: 1}
  }).addTo(map)
}

const museum = [59.9388, 30.3303]
const theatre = [59.9345, 30.3377]
const orange = '#e64017'
function dot(pos, color, size = 8) {
  return L.circleMarker(pos, {
    color: 'white', weight: 2, radius: size,
    fillColor: color, fillOpacity: 1
  })
}
function stopAt(pos, text) {
  dot(pos, orange).addTo(map).bindTooltip(text, {
    permanent: true, direction: 'top', className: 'label',
    offset: [0, -8]
  })
}
stopAt(museum, 'А  /  Русский музей')
stopAt(theatre, 'Б  /  Александринский театр')
function street(pos, name, angle) {
  const icon = L.divIcon({className: 'street', iconSize: [172, 16],
    html: '<div style="transform:rotate(' + angle + 'deg)">' + name + '</div>'})
  L.marker(pos, {icon, interactive: false}).addTo(map)
}
street([59.9359, 30.3328], 'НЕВСКИЙ ПРОСПЕКТ', 14)
street([59.9404, 30.3331], 'МИХАЙЛОВСКИЙ САД', 11)

const cathedral = [59.9343, 30.3245]
stopAt(cathedral, 'В / Казанский собор')

const el = id => document.getElementById(id)
function panel(name, fields) {
  const box = document.createElement('section')
  box.innerHTML = '<h2>' + name + '</h2>' + fields
  el('tools').append(box)
}

const stops = [
  {name: 'Русский музей', position: museum},
  {name: 'Александринский театр', position: theatre},
  {name: 'Казанский собор', position: cathedral},
]
panel('Прогулка', `
  <label for="place">Точка на карте</label>
  <select id="place">
    ${stops.map((stop, index) => `<option value="${index}">${stop.name}</option>`).join('')}
    <option value="custom" hidden>Точка на карте</option>
  </select>
  <output id="walk" aria-live="polite"></output>`)
const pin = dot(museum, '#2939b6')

function advice(meters) {
  return meters <= 500 ? 'пешком' : 'транспорт'
}

function pick(position) {
  pin.setLatLng(position).addTo(map)
  const meters = pin.getLatLng().distanceTo(museum)
  el('walk').textContent = Math.ceil(meters) + ' м от музея · ' + advice(meters)
}

map.on('click', event => {
  el('place').value = 'custom'
  pick(event.latlng)
})
el('place').addEventListener('change', event => {
  pick(stops[Number(event.target.value)].position)
})
pick(museum)

async function getJSON(url) {
  const response = await fetch(url, {signal: AbortSignal.timeout(12000)})
  if (!response.ok) throw Error('HTTP ' + response.status)
  return response.json()
}

const wiki = 'https://ru.wikipedia.org/w/api.php?action=query' +
  '&list=geosearch&gscoord=' + encodeURIComponent(theatre.join('|')) +
  '&gsradius=700&gslimit=15&format=json&origin=*'
const sights = L.layerGroup().addTo(map)
panel('Места у театра', '<button id="find" aria-pressed="false">Википедия</button>' +
  '<output id="found" aria-live="polite"></output>')
el('find').onclick = async () => {
  const button = el('find')
  const result = el('found')
  if (sights.getLayers().length) {
    sights.clearLayers()
    button.setAttribute('aria-pressed', 'false')
    result.textContent = 'Слой скрыт'
    return
  }

  button.disabled = true
  result.textContent = 'Загружаем места…'
  try {
    const data = await getJSON(wiki)
    if (data.error) throw Error(data.error.info)
    for (const item of data.query.geosearch) {
      const link = document.createElement('a')
      link.href = 'https://ru.wikipedia.org/?curid=' + item.pageid
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = item.title
      dot([item.lat, item.lon], '#087860', 6).bindPopup(link).addTo(sights)
    }
    button.setAttribute('aria-pressed', String(sights.getLayers().length > 0))
    result.textContent = 'Мест: ' + sights.getLayers().length
  } catch (error) {
    result.textContent = 'Википедия недоступна: ' + error.message
  } finally {
    button.disabled = false
  }
}

const query = '[out:json][timeout:12];node[amenity=cafe][name](59.933,30.323,59.943,30.344);out body;'
const api = 'https://maps.mail.ru/osm/tools/overpass/api/interpreter?data='
const cafesURL = api + encodeURIComponent(query)
panel('Кафе у Русского музея', `
  <button id="load">Найти кафе</button>
  <button id="heat" aria-pressed="false" disabled>Плотность</button>
  <label for="radius">Радиус поиска</label>
  <select id="radius" disabled>
    <option value="100">100 м</option>
    <option value="300" selected>300 м</option>
    <option value="500">500 м</option>
  </select>
  <button id="export" disabled>GeoJSON ↓</button>
  <output id="count" aria-live="polite">Данные OpenStreetMap</output>
  <output id="near-count" aria-live="polite"></output>`)

let cafes = []
const spots = L.layerGroup().addTo(map)
let heat
const searchArea = L.circle(museum, {
  radius: 300, stroke: true, weight: 2, color: '#2939b6',
  dashArray: '5 5', fillOpacity: 0.06, interactive: false,
})

function nearby(list, center, radius) {
  return list.filter(cafe =>
    Number.isFinite(cafe.lat) && Number.isFinite(cafe.lon) &&
    L.latLng(cafe.lat, cafe.lon).distanceTo(center) <= radius).length
}

function showRadius() {
  const radius = Number(el('radius').value)
  searchArea.setRadius(radius).addTo(map)
  el('near-count').textContent =
    'В радиусе ' + radius + ' м: ' + nearby(cafes, museum, radius)
}

function drawCafes() {
  spots.clearLayers().addTo(map)
  if (heat) heat.remove()
  const points = []
  for (const cafe of cafes) {
    const position = [cafe.lat, cafe.lon]
    const label = document.createElement('b')
    label.textContent = cafe.tags.name
    dot(position, '#2939b6', 5).bindPopup(label).addTo(spots)
    points.push(position)
  }
  heat = L.heatLayer(points, {radius: 30, blur: 20, maxZoom: 16})
  el('heat').setAttribute('aria-pressed', 'false')
}

el('load').onclick = async () => {
  el('load').disabled = true
  el('count').textContent = 'Ищем кафе…'
  try {
    const data = await getJSON(cafesURL)
    if (!Array.isArray(data.elements) || data.remark) {
      throw Error(data.remark || 'Некорректный ответ Overpass')
    }
    cafes = data.elements.filter(cafe =>
      cafe.type === 'node' && Number.isFinite(cafe.lat) &&
      Number.isFinite(cafe.lon) && cafe.tags?.name)
    drawCafes()
    showRadius()
    el('heat').disabled = cafes.length === 0
    el('export').disabled = cafes.length === 0
    el('radius').disabled = false
    showOutage()
    el('count').textContent = 'Всего в выборке: ' + cafes.length
  } catch (error) {
    const previous = cafes.length ? ' Показана предыдущая выборка.' : ''
    el('count').textContent = 'Overpass недоступен: ' + error.message + '.' + previous
  } finally {
    el('load').disabled = false
  }
}

el('radius').addEventListener('change', showRadius)

el('heat').onclick = () => {
  const showHeat = map.hasLayer(spots)
  if (showHeat) {
    spots.remove()
    heat.addTo(map)
  } else {
    heat.remove()
    spots.addTo(map)
  }
  el('heat').setAttribute('aria-pressed', String(showHeat))
}

function action(id, label, fn) {
  const button = document.createElement('button')
  button.textContent = label
  button.onclick = fn
  el(id).before(button)
}

el('export').onclick = () => {
  const features = cafes.map(cafe => ({
    type: 'Feature',
    properties: {name: cafe.tags.name},
    geometry: {type: 'Point', coordinates: [cafe.lon, cafe.lat]},
  }))
  const data = {
    type: 'FeatureCollection',
    attribution: '© OpenStreetMap contributors · ODbL · https://www.openstreetmap.org/copyright',
    features,
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(
    [JSON.stringify(data, null, 2)], {type: 'application/geo+json'}))
  link.download = 'cafes.geojson'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

const routeBase = 'https://router.project-osrm.org/route/v1/driving/'
const coords = [museum, theatre].map(([lat, lon]) => lon + ',' + lat).join(';')
const routeURL = routeBase + coords + '?overview=full&geometries=geojson'
const tariffKey = 'piter06-kilometer-tariff'
const defaultTariff = 30
panel('Поездка от музея до театра', `
  <button id="drive">Маршрут А → Б</button>
  <button id="play" disabled>Пуск</button>
  <output id="info" aria-live="polite">Автомобиль · OSRM</output>
  <label for="tariff">Тариф, ₽ за км</label>
  <input id="tariff" type="number" min="0" step="0.01" value="${defaultTariff}">
  <output id="price" aria-live="polite"></output>`)

let trip, road, car, path, frame

function fare(meters, tariff = defaultTariff) {
  return 100 + tariff * Math.ceil(meters / 1000)
}

function showPrice() {
  const tariff = el('tariff')
  if (tariff.value === '' || !tariff.validity.valid ||
      !Number.isFinite(tariff.valueAsNumber)) {
    el('price').textContent = 'Укажите тариф от 0 ₽ за км.'
    return
  }
  el('price').textContent = trip
    ? 'Цена · ' + fare(trip.distance, tariff.valueAsNumber)
        .toLocaleString('ru-RU', {maximumFractionDigits: 2}) + ' ₽'
    : 'Цена появится после построения маршрута.'
}

try {
  const saved = localStorage.getItem(tariffKey)
  if (saved !== null && saved.trim() && Number.isFinite(Number(saved)) && Number(saved) >= 0) {
    el('tariff').value = saved
  }
} catch (error) {
  console.warn('Не удалось прочитать тариф', error)
}
el('tariff').addEventListener('input', () => {
  const tariff = el('tariff')
  if (tariff.value !== '' && tariff.validity.valid && Number.isFinite(tariff.valueAsNumber)) {
    try {
      localStorage.setItem(tariffKey, String(tariff.valueAsNumber))
    } catch (error) {
      console.warn('Не удалось сохранить тариф', error)
    }
  }
  showPrice()
})
showPrice()

function paint() {
  cancelAnimationFrame(frame)
  if (road) road.remove()
  if (car) car.remove()
  road = L.geoJSON(trip.geometry, {color: orange, weight: 5}).addTo(map)
  path = trip.geometry.coordinates.map(([lon, lat]) => [lat, lon])
  car = dot(path[0], '#172529', 10).addTo(map)
  map.fitBounds(road.getBounds(), {padding: [42, 42], maxZoom: 17})
}

el('drive').onclick = async () => {
  el('drive').disabled = true
  el('info').textContent = 'Строим маршрут…'
  try {
    const data = await getJSON(routeURL)
    const result = data.routes?.[0]
    if (!result || !Number.isFinite(result.distance) || !Number.isFinite(result.duration) ||
        result.geometry?.type !== 'LineString' || result.geometry.coordinates.length < 2) {
      throw Error('Нет маршрута')
    }
    trip = result
    paint()
    el('play').disabled = false
    el('info').textContent = Math.round(trip.distance) + ' м · ' +
      Math.ceil(trip.duration / 60) + ' мин'
    showPrice()
  } catch (error) {
    el('info').textContent = 'OSRM: ' + error.message +
      (trip ? '. Показан предыдущий маршрут.' : '')
  } finally {
    el('drive').disabled = false
  }
}

el('play').onclick = () => {
  cancelAnimationFrame(frame)
  car.setLatLng(path[0])
  const start = performance.now()
  function move(now) {
    const progress = Math.min(1, (now - start) / 8000)
    const index = Math.floor(progress * (path.length - 1))
    car.setLatLng(path[index])
    if (progress < 1) frame = requestAnimationFrame(move)
  }
  frame = requestAnimationFrame(move)
}

const weatherURL = 'https://api.open-meteo.com/v1/forecast?' +
  'latitude=' + theatre[0] + '&longitude=' + theatre[1] +
  '&hourly=temperature_2m&timezone=Europe%2FMoscow&forecast_days=1'
panel('Погода у театра', `
  <button id="weather">Прогноз</button>
  <output id="temp" aria-live="polite">Open-Meteo · МСК</output>
  <canvas id="plot" role="img" aria-label="График температуры за сутки" hidden></canvas>
  <label for="threshold">Температурный порог, °C</label>
  <input id="threshold" type="number" value="0" step="any" disabled>
  <output id="cold-hours" aria-live="polite"></output>`)

let hours, chart
function cold(values, threshold = 0) {
  return values.filter(value => Number.isFinite(value) && value < threshold).length
}

function showColdHours() {
  const threshold = el('threshold').valueAsNumber
  el('cold-hours').textContent = Number.isFinite(threshold)
    ? 'Часов ниже ' + threshold + ' °C: ' + cold(hours.temperature_2m, threshold)
    : 'Укажите температурный порог.'
}

function graph() {
  if (chart) chart.destroy()
  el('plot').hidden = false
  chart = new Chart(el('plot'), {
    type: 'line',
    data: {
      labels: hours.time.map(time => time.slice(11, 16)),
      datasets: [{
        label: '°C', data: hours.temperature_2m,
        borderColor: orange, pointRadius: 2, borderWidth: 2,
      }],
    },
    options: {
      animation: false,
      plugins: {legend: {display: false}},
      scales: {x: {ticks: {maxTicksLimit: 5}}},
    },
  })
}

el('threshold').addEventListener('input', showColdHours)
el('weather').onclick = async () => {
  el('weather').disabled = true
  el('temp').textContent = 'Загружаем прогноз…'
  try {
    const result = (await getJSON(weatherURL)).hourly
    if (!Array.isArray(result?.time) || !Array.isArray(result.temperature_2m) ||
        result.time.length !== 24 || result.temperature_2m.length !== 24) {
      throw Error('Не получен почасовой прогноз на сутки')
    }
    hours = result
    graph()
    el('threshold').disabled = false
    const noon = hours.temperature_2m[12]
    el('temp').textContent = hours.time[0].slice(0, 10) + ' · 12:00 · ' +
      (Number.isFinite(noon) ? noon + ' °C' : 'нет значения') + ' · МСК'
    showColdHours()
  } catch (error) {
    el('temp').textContent = 'Open-Meteo: ' + error.message +
      (hours ? '. Показан предыдущий прогноз.' : '')
  } finally {
    el('weather').disabled = false
  }
}

const cellResolution = 10
const center = h3.latLngToCell(...theatre, cellResolution)
const cells = h3.gridDisk(center, 2)
const grid = L.layerGroup().addTo(map)
let off = new Set()
let elapsed = 0
panel('Учебное отключение', `
  <button id="reset">Сначала</button>
  <button id="next" disabled>+5 мин</button>
  <output id="stat" aria-live="polite"></output>`)

function showOutage() {
  if (!off.size) return
  const affected = cafes.filter(cafe => off.has(
    h3.latLngToCell(cafe.lat, cafe.lon, cellResolution))).length
  el('stat').textContent = elapsed + ' мин · без света: ' + off.size +
    ' из ' + cells.length + (el('radius').disabled
      ? ' · загрузите кафе'
      : ' · кафе в выборке: ' + affected)
}

function renderGrid() {
  grid.clearLayers()
  for (const id of cells) {
    L.polygon(h3.cellToBoundary(id), {
      color: '#172529', weight: 1, fillOpacity: 0.55,
      fillColor: off.has(id) ? orange : '#9ddca2', interactive: false,
    }).addTo(grid)
  }
  showOutage()
  el('next').disabled = off.size === cells.length
}

el('reset').onclick = () => {
  off = new Set([center])
  elapsed = 0
  map.setView(theatre, 16)
  renderGrid()
}
el('next').onclick = () => {
  const next = new Set(off)
  for (const id of cells) {
    if (h3.gridDisk(id, 1).some(neighbor => off.has(neighbor))) next.add(id)
  }
  off = next
  elapsed += 5
  renderGrid()
}
