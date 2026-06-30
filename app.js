const ciudades = [
  {
    nombre: "Cartago",
    numeroHabitantes: 135000,
    metrosSobreNivelMar: 917,
    temperaturaPromedio: 25,
    coordenadas: [4.7464, -75.9114],
    sitiosDeInteres: {
      "01": "Parque de la Isleta",
      "02": "Casa del Virrey",
      "03": "Catedral Nuestra Señora del Carmen"
    }
  },
  {
    nombre: "Pereira",
    numeroHabitantes: 477000,
    metrosSobreNivelMar: 1411,
    temperaturaPromedio: 22,
    coordenadas: [4.8133, -75.6961],
    sitiosDeInteres: {
      "01": "Bioparque Ukumarí",
      "02": "Viaducto César Gaviria Trujillo",
      "03": "Plaza de Bolívar"
    }
  },
  {
    nombre: "Cali",
    numeroHabitantes: 2228000,
    metrosSobreNivelMar: 1018,
    temperaturaPromedio: 26,
    coordenadas: [3.4516, -76.5320],
    sitiosDeInteres: {
      "01": "Zoológico de Cali",
      "02": "Cristo Rey",
      "03": "Barrio San Antonio"
    }
  },
  {
    nombre: "Manizales",
    numeroHabitantes: 454000,
    metrosSobreNivelMar: 2160,
    temperaturaPromedio: 17,
    coordenadas: [5.0689, -75.5174],
    sitiosDeInteres: {
      "01": "Catedral Basílica de Nuestra Señora del Rosario",
      "02": "Recinto del Pensamiento",
      "03": "Monumento a los Colonizadores"
    }
  },
  {
    nombre: "Armenia",
    numeroHabitantes: 304000,
    metrosSobreNivelMar: 1483,
    temperaturaPromedio: 21,
    coordenadas: [4.5339, -75.6811],
    sitiosDeInteres: {
      "01": "Parque de la Vida",
      "02": "Museo del Oro Quimbaya",
      "03": "Plaza de Bolívar"
    }
  },
  {
    nombre: "Medellín",
    numeroHabitantes: 2650000,
    metrosSobreNivelMar: 1495,
    temperaturaPromedio: 22,
    coordenadas: [6.2442, -75.5812],
    sitiosDeInteres: {
      "01": "Parque Explora",
      "02": "Jardín Botánico de Medellín",
      "03": "Plaza Botero"
    }
  },
  {
    nombre: "Bogotá",
    numeroHabitantes: 7900000,
    metrosSobreNivelMar: 2625,
    temperaturaPromedio: 14,
    coordenadas: [4.7110, -74.0721],
    sitiosDeInteres: {
      "01": "Cerro de Monserrate",
      "02": "Museo del Oro",
      "03": "Barrio La Candelaria"
    }
  },
  {
    nombre: "Santa Marta",
    numeroHabitantes: 540000,
    metrosSobreNivelMar: 6,
    temperaturaPromedio: 28,
    coordenadas: [11.2408, -74.1990],
    sitiosDeInteres: {
      "01": "Parque Nacional Natural Tayrona",
      "02": "Quinta de San Pedro Alejandrino",
      "03": "Bahía de Santa Marta"
    }
  },
  {
    nombre: "Pasto",
    numeroHabitantes: 392000,
    metrosSobreNivelMar: 2527,
    temperaturaPromedio: 13,
    coordenadas: [1.2136, -77.2811],
    sitiosDeInteres: {
      "01": "Santuario de Las Lajas",
      "02": "Laguna de la Cocha",
      "03": "Plaza de Nariño"
    }
  },
  {
    nombre: "Bucaramanga",
    numeroHabitantes: 581000,
    metrosSobreNivelMar: 959,
    temperaturaPromedio: 23,
    coordenadas: [7.1193, -73.1227],
    sitiosDeInteres: {
      "01": "Parque del Chicamocha (Panachi)",
      "02": "Ecoparque Cerro del Santísimo",
      "03": "Parque San Pío"
    }
  }
  
];

let informacion =document.querySelector('#informacion');

ciudades.map(ciudad=>

    informacion.innerHTML+=`<tr>
   
      <td>${ciudad.nombre}</td>
      <td>${ciudad.numeroHabitantes}</td>
      <td>${ciudad.metrosSobreNivelMar} m </td>
      <td>${ciudad.temperaturaPromedio}°C</td>
      <td>${ciudad.coordenadas.join(',')}</td>
      <td>${Object.values(ciudad.sitiosDeInteres).join('-')}</td>
    </tr>`

)