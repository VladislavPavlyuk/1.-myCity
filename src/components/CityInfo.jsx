import React from 'react'
import './CityInfo.css'

const CityInfo = () => {
  const attractions = [
    {
      name: 'Bratislava Castle',
      image: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Bratislava_-_Burg_%28b%29.JPG',
      description: 'Castle on a hill overlooking the city'
    },
    {
      name: 'Old Town',
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Hlavn%C3%A9_n%C3%A1mestie-The_napoleonic_soldier%2C_Old_Town_Hall_and_Roland_Fountain-Bratislava.JPG',
      description: 'Historic center of Bratislava'
    },
    {
      name: 'St. Martin\'s Cathedral',
      image: 'https://www.historyhit.com/app/uploads/bis-images/5160961/St-Martins-Cathedral-788x537.jpg?x81146',
      description: 'Gothic cathedral from the 14th century'
    },
    {
      name: 'SNP Bridge',
      image: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Most_SNP%2C_Bratislava_%28by_Pudelek%29.JPG',
      description: 'Cable-stayed bridge over the Danube'
    },
    {
      name: 'Michael\'s Gate',
      image: 'https://www.bratislava-slovakia.eu/photo/34/ufaehvanq8u99c5fs4m6.jpg',
      description: 'Medieval gate tower and the only preserved gate from the city fortifications'
    },
    {
      name: 'Blue Church',
      image: 'https://www.visitbratislava.com/wp-content/uploads/2015/02/modry_kostolik01.jpg',
      description: 'Art Nouveau church painted in pale blue, a unique architectural gem'
    }
  ]

  return (
    <div className="city-info">
      <header className="city-header">
        <div className="city-title-wrapper">
          <img 
            src="/Coat_of_Arms_of_Bratislava.svg.png" 
            alt="Coat of Arms of Bratislava"
            className="coat-of-arms"
          />
          <h1>Bratislava</h1>
        </div>
        <div className="city-details">
          <p className="country">Slovakia</p>
          <p className="founded">Founded: 907</p>
        </div>
      </header>

      <section className="attractions">
        <h2>Attractions</h2>
        <div className="attractions-grid">
          {attractions.map((attraction, index) => (
            <div key={index} className="attraction-card">
              <img 
                src={attraction.image} 
                alt={attraction.name}
                className="attraction-image"
              />
              <div className="attraction-info">
                <h3>{attraction.name}</h3>
                <p>{attraction.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default CityInfo

