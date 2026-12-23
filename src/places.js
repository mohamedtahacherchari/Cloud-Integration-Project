export const places = [
  {
    id: 'medina',
    name: 'Médina de Tunis',
    area: 'Centre historique',
    type: 'Patrimoine',
    icon: 'landmark',
    query: 'Médina de Tunis, Tunis, Tunisie',
    description: 'Des ruelles, des souks et un patrimoine architectural au cœur de la capitale.',
    zoom: 15,
  },
  {
    id: 'sidi-bou-said',
    name: 'Sidi Bou Saïd',
    area: 'Côte méditerranéenne',
    type: 'Vue et promenade',
    icon: 'waves',
    query: 'Sidi Bou Saïd, Tunisie',
    description: 'Une escapade dans le village aux façades blanches et aux portes bleues.',
    zoom: 15,
  },
  {
    id: 'carthage',
    name: 'Carthage',
    area: 'Banlieue nord',
    type: 'Histoire',
    icon: 'columns',
    query: 'Site archéologique de Carthage, Tunisie',
    description: 'Un voyage dans l’histoire de la Méditerranée, entre vestiges et jardins.',
    zoom: 15,
  },
];

export function getMapUrl(place, apiKey = '') {
  const q = encodeURIComponent(place.query);
  if (apiKey.trim()) {
    return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${q}&zoom=${place.zoom}&language=fr`;
  }
  // Embedded public map (no credentials); use the official Embed API when a key is provided.
  return `https://maps.google.com/maps?q=${q}&z=${place.zoom}&hl=fr&output=embed`;
}

export function getOpenMapUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`;
}
