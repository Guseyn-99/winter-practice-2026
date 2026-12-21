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
