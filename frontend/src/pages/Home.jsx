import { useEffect, useState } from 'react'
import { getHome } from '../api'
import DestinationCard from '../components/DestinationCard'

export default function Home() {
  const [hero, setHero] = useState(null)
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.title = 'Home|Travel Diaries'
    getHome()
      .then((res) => {
        setHero(res.data?.hero || null)
        // Safely parse destination data whether it comes as an array or inside an object key
        const destData = Array.isArray(res.data)
          ? res.data
          : res.data?.destinations || []
        setDestinations(destData)
      })
      .catch(() => setError('Could not reach the Django API. Is it running on port 8000?'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return null
  if (error) return <div className="container my-4 alert alert-danger">{error}</div>

  return (
    <>
      {/* Full-width hero: no padding, no margin */}
      <div className="container-fluid p-0">
        <div id="carouselExampleCaptions" className="carousel slide">
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src={hero?.image}
                className="d-block w-100"
                style={{ height: '85vh', objectFit: 'cover' }}
                alt={hero?.heading || 'Travel Diaries'}
              />
              <div className="carousel-caption d-none d-md-block">
                <h5>{hero?.heading}</h5>
                <p>{hero?.subheading}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" id="destinations">
        <h1 className="my-4 text-center">Choose your Destination</h1>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          {/* Safe optional chaining prevents crashes if destinations is temporarily undefined */}
          {destinations?.map((d) => (
            <DestinationCard
              key={d.id}
              id={d.id}
              image={d.image}
              title={d.title}
              text={d.text}
              duration={d.duration}
            />
          ))}
        </div>
      </div>
    </>
  )
}