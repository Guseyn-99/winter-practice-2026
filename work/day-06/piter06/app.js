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
