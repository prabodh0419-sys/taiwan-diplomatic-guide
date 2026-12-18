// Geographic coordinates, world-atlas ISO 3166-1 numeric IDs, and projection presets
// for all 60 countries/entities in the Taiwan Diplomatic Atlas.

export const TAIPEI_COORDS = {
  lat: 25.033,
  lng: 121.5654,
};

export const TAIWAN_NUMERIC_ID = '158';

const EU_MEMBER_NUMERIC_IDS = [
  '040', '056', '100', '191', '196', '203', '208', '233', '246', '250',
  '276', '300', '348', '372', '380', '428', '440', '442', '470', '528',
  '616', '620', '642', '703', '705', '724', '752',
];

export const GEO_COORDINATES = {
  // === 12 Diplomatic Allies ===
  guatemala: {
    numericIds: ['320'],
    capitalCoords: { lat: 14.6349, lng: -90.5069 },
    zoomCenter: [-90.2, 15.7],
    zoomScale: 1400,
  },
  palau: {
    numericIds: ['585'],
    capitalCoords: { lat: 7.5004, lng: 134.6243 },
    zoomCenter: [134.5, 7.5],
    zoomScale: 1600,
  },
  eswatini: {
    numericIds: ['748'],
    capitalCoords: { lat: -26.3054, lng: 31.1367 },
    zoomCenter: [31.5, -26.5],
    zoomScale: 1600,
  },
  'holy-see': {
    numericIds: ['336'],
    capitalCoords: { lat: 41.9029, lng: 12.4534 },
    zoomCenter: [12.5, 41.9],
    zoomScale: 1800,
  },
  paraguay: {
    numericIds: ['600'],
    capitalCoords: { lat: -25.2637, lng: -57.5759 },
    zoomCenter: [-58.4, -23.4],
    zoomScale: 950,
  },
  belize: {
    numericIds: ['084'],
    capitalCoords: { lat: 17.251, lng: -88.759 },
    zoomCenter: [-88.5, 17.2],
    zoomScale: 1500,
  },
  haiti: {
    numericIds: ['332'],
    capitalCoords: { lat: 18.5944, lng: -72.3074 },
    zoomCenter: [-72.3, 19.0],
    zoomScale: 1500,
  },
  'saint-kitts-and-nevis': {
    numericIds: ['659'],
    capitalCoords: { lat: 17.3026, lng: -62.7177 },
    zoomCenter: [-62.7, 17.3],
    zoomScale: 1800,
  },
  'saint-lucia': {
    numericIds: ['662'],
    capitalCoords: { lat: 14.0101, lng: -60.9875 },
    zoomCenter: [-61.0, 13.9],
    zoomScale: 1800,
  },
  'saint-vincent-and-the-grenadines': {
    numericIds: ['670'],
    capitalCoords: { lat: 13.1587, lng: -61.2248 },
    zoomCenter: [-61.2, 13.2],
    zoomScale: 1800,
  },
  'marshall-islands': {
    numericIds: ['584'],
    capitalCoords: { lat: 7.1164, lng: 171.1858 },
    zoomCenter: [168.0, 9.0],
    zoomScale: 1100,
  },
  tuvalu: {
    numericIds: ['798'],
    capitalCoords: { lat: -8.5209, lng: 179.1983 },
    zoomCenter: [178.0, -7.5],
    zoomScale: 1200,
  },

  // === 13 Asia-Pacific ===
  japan: {
    numericIds: ['392'],
    capitalCoords: { lat: 35.6762, lng: 139.6503 },
    zoomCenter: [138.0, 36.2],
    zoomScale: 750,
  },
  'south-korea': {
    numericIds: ['410'],
    capitalCoords: { lat: 37.5665, lng: 126.978 },
    zoomCenter: [127.8, 36.2],
    zoomScale: 1200,
  },
  singapore: {
    numericIds: ['702'],
    capitalCoords: { lat: 1.3521, lng: 103.8198 },
    zoomCenter: [103.8, 1.35],
    zoomScale: 1600,
  },
  australia: {
    numericIds: ['036'],
    capitalCoords: { lat: -35.2809, lng: 149.13 },
    zoomCenter: [134.0, -25.5],
    zoomScale: 420,
  },
  'new-zealand': {
    numericIds: ['554'],
    capitalCoords: { lat: -41.2865, lng: 174.7762 },
    zoomCenter: [172.5, -41.5],
    zoomScale: 750,
  },
  india: {
    numericIds: ['356'],
    capitalCoords: { lat: 28.6139, lng: 77.209 },
    zoomCenter: [79.0, 21.5],
    zoomScale: 520,
  },
  indonesia: {
    numericIds: ['360'],
    capitalCoords: { lat: -6.2088, lng: 106.8456 },
    zoomCenter: [117.0, -2.0],
    zoomScale: 450,
  },
  malaysia: {
    numericIds: ['458'],
    capitalCoords: { lat: 3.139, lng: 101.6869 },
    zoomCenter: [109.5, 4.0],
    zoomScale: 750,
  },
  philippines: {
    numericIds: ['608'],
    capitalCoords: { lat: 14.5995, lng: 120.9842 },
    zoomCenter: [122.0, 12.8],
    zoomScale: 800,
  },
  thailand: {
    numericIds: ['764'],
    capitalCoords: { lat: 13.7563, lng: 100.5018 },
    zoomCenter: [101.0, 13.2],
    zoomScale: 800,
  },
  vietnam: {
    numericIds: ['704'],
    capitalCoords: { lat: 21.0285, lng: 105.8542 },
    zoomCenter: [106.0, 16.0],
    zoomScale: 750,
  },
  brunei: {
    numericIds: ['096'],
    capitalCoords: { lat: 4.9031, lng: 114.9398 },
    zoomCenter: [114.7, 4.5],
    zoomScale: 1400,
  },
  mongolia: {
    numericIds: ['496'],
    capitalCoords: { lat: 47.8864, lng: 106.9057 },
    zoomCenter: [103.8, 46.8],
    zoomScale: 650,
  },

  // === 20 Europe ===
  'european-union': {
    numericIds: EU_MEMBER_NUMERIC_IDS,
    capitalCoords: { lat: 50.8503, lng: 4.3517 },
    zoomCenter: [12.0, 51.0],
    zoomScale: 450,
  },
  france: {
    numericIds: ['250'],
    capitalCoords: { lat: 48.8566, lng: 2.3522 },
    zoomCenter: [2.5, 46.5],
    zoomScale: 850,
  },
  'united-kingdom': {
    numericIds: ['826'],
    capitalCoords: { lat: 51.5072, lng: -0.1276 },
    zoomCenter: [-2.5, 54.0],
    zoomScale: 900,
  },
  germany: {
    numericIds: ['276'],
    capitalCoords: { lat: 52.52, lng: 13.405 },
    zoomCenter: [10.4, 51.2],
    zoomScale: 950,
  },
  netherlands: {
    numericIds: ['528'],
    capitalCoords: { lat: 52.3676, lng: 4.9041 },
    zoomCenter: [5.3, 52.2],
    zoomScale: 1300,
  },
  belgium: {
    numericIds: ['056'],
    capitalCoords: { lat: 50.8503, lng: 4.3517 },
    zoomCenter: [4.5, 50.6],
    zoomScale: 1350,
  },
  italy: {
    numericIds: ['380'],
    capitalCoords: { lat: 41.9028, lng: 12.4964 },
    zoomCenter: [12.5, 42.5],
    zoomScale: 850,
  },
  spain: {
    numericIds: ['724'],
    capitalCoords: { lat: 40.4168, lng: -3.7038 },
    zoomCenter: [-3.7, 40.2],
    zoomScale: 850,
  },
  switzerland: {
    numericIds: ['756'],
    capitalCoords: { lat: 46.948, lng: 7.4474 },
    zoomCenter: [8.2, 46.8],
    zoomScale: 1350,
  },
  austria: {
    numericIds: ['040'],
    capitalCoords: { lat: 48.2082, lng: 16.3738 },
    zoomCenter: [14.5, 47.6],
    zoomScale: 1200,
  },
  luxembourg: {
    numericIds: ['442'],
    capitalCoords: { lat: 49.6116, lng: 6.1319 },
    zoomCenter: [6.1, 49.8],
    zoomScale: 1600,
  },
  czechia: {
    numericIds: ['203'],
    capitalCoords: { lat: 50.0755, lng: 14.4378 },
    zoomCenter: [15.5, 49.8],
    zoomScale: 1200,
  },
  poland: {
    numericIds: ['616'],
    capitalCoords: { lat: 52.2297, lng: 21.0122 },
    zoomCenter: [19.4, 52.0],
    zoomScale: 950,
  },
  hungary: {
    numericIds: ['348'],
    capitalCoords: { lat: 47.4979, lng: 19.0402 },
    zoomCenter: [19.4, 47.2],
    zoomScale: 1200,
  },
  slovakia: {
    numericIds: ['703'],
    capitalCoords: { lat: 48.1486, lng: 17.1077 },
    zoomCenter: [19.5, 48.7],
    zoomScale: 1250,
  },
  lithuania: {
    numericIds: ['440'],
    capitalCoords: { lat: 54.6872, lng: 25.2797 },
    zoomCenter: [23.9, 55.2],
    zoomScale: 1200,
  },
  sweden: {
    numericIds: ['752'],
    capitalCoords: { lat: 59.3293, lng: 18.0686 },
    zoomCenter: [16.5, 62.0],
    zoomScale: 680,
  },
  denmark: {
    numericIds: ['208'],
    capitalCoords: { lat: 55.6761, lng: 12.5683 },
    zoomCenter: [10.0, 56.0],
    zoomScale: 1150,
  },
  finland: {
    numericIds: ['246'],
    capitalCoords: { lat: 60.1699, lng: 24.9384 },
    zoomCenter: [26.0, 64.5],
    zoomScale: 700,
  },
  russia: {
    numericIds: ['643'],
    capitalCoords: { lat: 55.7558, lng: 37.6173 },
    zoomCenter: [85.0, 61.0],
    zoomScale: 280,
  },

  // === 7 Americas ===
  usa: {
    numericIds: ['840'],
    capitalCoords: { lat: 38.9072, lng: -77.0369 },
    zoomCenter: [-97.0, 39.0],
    zoomScale: 420,
  },
  canada: {
    numericIds: ['124'],
    capitalCoords: { lat: 45.4215, lng: -75.6972 },
    zoomCenter: [-96.0, 57.0],
    zoomScale: 340,
  },
  mexico: {
    numericIds: ['484'],
    capitalCoords: { lat: 19.4326, lng: -99.1332 },
    zoomCenter: [-102.0, 23.5],
    zoomScale: 600,
  },
  brazil: {
    numericIds: ['076'],
    capitalCoords: { lat: -15.7975, lng: -47.8919 },
    zoomCenter: [-53.0, -14.0],
    zoomScale: 420,
  },
  argentina: {
    numericIds: ['032'],
    capitalCoords: { lat: -34.6037, lng: -58.3816 },
    zoomCenter: [-64.0, -38.0],
    zoomScale: 450,
  },
  chile: {
    numericIds: ['152'],
    capitalCoords: { lat: -33.4489, lng: -70.6693 },
    zoomCenter: [-71.0, -35.0],
    zoomScale: 450,
  },
  peru: {
    numericIds: ['604'],
    capitalCoords: { lat: -12.0464, lng: -77.0428 },
    zoomCenter: [-75.5, -10.0],
    zoomScale: 700,
  },

  // === 3 Africa ===
  'south-africa': {
    numericIds: ['710'],
    capitalCoords: { lat: -25.7479, lng: 28.2293 },
    zoomCenter: [24.5, -29.0],
    zoomScale: 680,
  },
  nigeria: {
    numericIds: ['566'],
    capitalCoords: { lat: 9.0765, lng: 7.3986 },
    zoomCenter: [8.6, 9.1],
    zoomScale: 850,
  },
  somaliland: {
    numericIds: [],
    featureNames: ['Somaliland'],
    capitalCoords: { lat: 9.5624, lng: 44.077 },
    zoomCenter: [45.0, 9.8],
    zoomScale: 950,
  },

  // === 5 West Asia ===
  israel: {
    numericIds: ['376'],
    capitalCoords: { lat: 31.7683, lng: 35.2137 },
    zoomCenter: [35.0, 31.5],
    zoomScale: 1350,
  },
  turkiye: {
    numericIds: ['792'],
    capitalCoords: { lat: 39.9334, lng: 32.8597 },
    zoomCenter: [35.2, 39.0],
    zoomScale: 750,
  },
  'saudi-arabia': {
    numericIds: ['682'],
    capitalCoords: { lat: 24.7136, lng: 46.6753 },
    zoomCenter: [45.0, 24.0],
    zoomScale: 650,
  },
  jordan: {
    numericIds: ['400'],
    capitalCoords: { lat: 31.9454, lng: 35.9284 },
    zoomCenter: [36.5, 31.2],
    zoomScale: 1200,
  },
  oman: {
    numericIds: ['512'],
    capitalCoords: { lat: 23.588, lng: 58.3829 },
    zoomCenter: [56.0, 21.0],
    zoomScale: 850,
  },
};

export function calculateDistanceKm(coordA, coordB) {
  if (!coordA || !coordB) return null;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(coordB.lat - coordA.lat);
  const dLng = toRad(coordB.lng - coordA.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(coordA.lat)) *
      Math.cos(toRad(coordB.lat)) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
