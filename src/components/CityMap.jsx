import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { cityCenter } from '../data/places'

function CityMap() {
  return (
    <MapContainer center={cityCenter} zoom={14} scrollWheelZoom={false} className="h-full min-h-[560px] w-full">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <CircleMarker center={cityCenter} radius={10} pathOptions={{ color: '#054239', fillColor: '#b9a779', fillOpacity: 1, weight: 3 }}>
        <Tooltip permanent direction="top" offset={[0, -10]}>
          مدينة الباب
        </Tooltip>
      </CircleMarker>
    </MapContainer>
  )
}

export default CityMap
