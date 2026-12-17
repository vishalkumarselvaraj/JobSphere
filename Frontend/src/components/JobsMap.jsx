// Map of jobs grouped by city (OpenStreetMap tiles via Leaflet).
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from 'react-leaflet'
import { Link } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import { coordsFor } from '../lib/cities.js'
import { useT } from '../lib/prefs.jsx'

export default function JobsMap({ jobs }) {
  const t = useT()
  const groups = new Map()
  let skipped = 0
  for (const job of jobs) {
    const c = coordsFor(job.location)
    if (!c) {
      skipped++
      continue
    }
    const key = c.join(',')
    if (!groups.has(key)) groups.set(key, { coords: c, city: job.location, jobs: [] })
    groups.get(key).jobs.push(job)
  }

  return (
    <div>
      <div className="h-[520px] overflow-hidden rounded-xl border border-line">
        <MapContainer center={[20.5, 78.9]} zoom={5} scrollWheelZoom className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {[...groups.values()].map((g) => (
            <CircleMarker
              key={g.city}
              center={g.coords}
              radius={10 + Math.min(g.jobs.length, 10) * 2}
              pathOptions={{ color: '#ffffff', weight: 2, fillColor: '#4f46e5', fillOpacity: 0.85 }}
            >
              <Tooltip direction="top" offset={[0, -8]} permanent className="font-semibold">
                {g.city} · {g.jobs.length}
              </Tooltip>
              <Popup>
                <div className="max-h-60 min-w-48 overflow-auto">
                  <div className="mb-1 font-semibold">{g.city}</div>
                  <ul className="space-y-1">
                    {g.jobs.map((j) => (
                      <li key={j.id}>
                        <Link to={`/jobs/${j.id}`} className="text-indigo-600 hover:underline">
                          {j.title}
                        </Link>
                        <span className="text-slate-500"> · {j.company}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
      {skipped > 0 && <p className="mt-2 text-sm text-muted">{t('feed.mapNote', { n: skipped })}</p>}
    </div>
  )
}
