// Static Risk Assessment Data

export interface LocationData {
  location_name: string;
  impacted_exposure: number;
  death_toll: number;
  pandemic_name?: string;
  coords: [number, number];
}

export interface AgeData {
  age_group: string;
  percentage: number;
}

export interface RiskData {
  country: string;
  region: string;
  state: string;
  risk_type: string;
  pandemic_name: string;
  total_exposure: number;
  age_demographics: AgeData[];
  location_impacts: LocationData[];
  map_center: [number, number];
  map_zoom: number;
  exposure_polygon: [number, number][];
}

export const RISK_DATABASE: RiskData[] = [
  // SINGAPORE DATA
  {
    country: "Singapore",
    region: "Central Region",
    state: "Central Area",
    risk_type: "Pandemic",
    pandemic_name: "COVID-19",
    total_exposure: 280,
    age_demographics: [
      { age_group: "0-14", percentage: 18.4 },
      { age_group: "15-24", percentage: 11.2 },
      { age_group: "25-54", percentage: 35.3 },
      { age_group: "55-64", percentage: 15.6 },
      { age_group: "65 and above", percentage: 19.5 }
    ],
    location_impacts: [
      { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, pandemic_name: "COVID-19", coords: [1.29, 103.85] },
      { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, pandemic_name: "Measles", coords: [1.28, 103.81] },
      { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, pandemic_name: "Measles", coords: [1.38, 103.80] },
      { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, pandemic_name: "Influenza A(H1N1)", coords: [1.30, 103.91] },
      { location_name: "Outram", impacted_exposure: 60, death_toll: 18, pandemic_name: "COVID-19", coords: [1.28, 103.84] }
    ],
    map_center: [1.3521, 103.8198],
    map_zoom: 11,
    exposure_polygon: [
      [1.45, 103.65], [1.48, 103.72], [1.5, 103.8], [1.52, 103.88],
      [1.5, 103.95], [1.45, 104.0], [1.38, 104.02], [1.3, 104.0],
      [1.25, 103.95], [1.22, 103.88], [1.2, 103.8], [1.22, 103.72],
      [1.25, 103.68], [1.3, 103.65], [1.38, 103.64]
    ]
  },
  {
    country: "Singapore",
    region: "West Region",
    state: "Jurong West",
    risk_type: "Pandemic",
    pandemic_name: "Influenza A(H1N1)",
    total_exposure: 320,
    age_demographics: [
      { age_group: "0-14", percentage: 22.3 },
      { age_group: "15-24", percentage: 15.8 },
      { age_group: "25-54", percentage: 32.1 },
      { age_group: "55-64", percentage: 18.2 },
      { age_group: "65 and above", percentage: 11.6 }
    ],
    location_impacts: [
      { location_name: "Jurong West", impacted_exposure: 120, death_toll: 35, pandemic_name: "Influenza A(H1N1)", coords: [1.34, 103.71] },
      { location_name: "Clementi", impacted_exposure: 80, death_toll: 28, pandemic_name: "Influenza A(H1N1)", coords: [1.31, 103.76] },
      { location_name: "Bukit Batok", impacted_exposure: 70, death_toll: 22, pandemic_name: "Influenza A(H1N1)", coords: [1.35, 103.75] },
      { location_name: "Choa Chu Kang", impacted_exposure: 50, death_toll: 15, pandemic_name: "Influenza A(H1N1)", coords: [1.38, 103.74] }
    ],
    map_center: [1.34, 103.72],
    map_zoom: 12,
    exposure_polygon: [
      [1.40, 103.65], [1.42, 103.70], [1.40, 103.78], [1.35, 103.80],
      [1.30, 103.78], [1.28, 103.72], [1.30, 103.68], [1.35, 103.66]
    ]
  },

  // MALAYSIA DATA
  {
    country: "Malaysia",
    region: "Southern Region",
    state: "Johor",
    risk_type: "Pandemic",
    pandemic_name: "Measles",
    total_exposure: 420,
    age_demographics: [
      { age_group: "0-14", percentage: 28.5 },
      { age_group: "15-24", percentage: 18.3 },
      { age_group: "25-54", percentage: 30.2 },
      { age_group: "55-64", percentage: 14.8 },
      { age_group: "65 and above", percentage: 8.2 }
    ],
    location_impacts: [
      { location_name: "Johor Bahru", impacted_exposure: 150, death_toll: 45, pandemic_name: "Measles", coords: [1.47, 103.76] },
      { location_name: "Senai", impacted_exposure: 80, death_toll: 25, pandemic_name: "Measles", coords: [1.58, 103.6] },
      { location_name: "Pasir Gudang", impacted_exposure: 90, death_toll: 30, pandemic_name: "Measles", coords: [1.48, 103.9] },
      { location_name: "Tebrau", impacted_exposure: 60, death_toll: 18, pandemic_name: "Measles", coords: [1.52, 103.74] },
      { location_name: "Sungai Tiram", impacted_exposure: 40, death_toll: 12, pandemic_name: "Measles", coords: [1.48, 104.05] }
    ],
    map_center: [1.47, 103.76],
    map_zoom: 10,
    exposure_polygon: [
      [1.60, 103.55], [1.62, 103.65], [1.60, 103.95], [1.55, 104.10],
      [1.45, 104.15], [1.35, 104.10], [1.30, 103.95], [1.35, 103.65],
      [1.40, 103.55], [1.50, 103.52]
    ]
  },
  {
    country: "Malaysia",
    region: "Central Region",
    state: "Selangor",
    risk_type: "Pandemic",
    pandemic_name: "Dengue Fever",
    total_exposure: 550,
    age_demographics: [
      { age_group: "0-14", percentage: 25.2 },
      { age_group: "15-24", percentage: 20.5 },
      { age_group: "25-54", percentage: 33.8 },
      { age_group: "55-64", percentage: 13.5 },
      { age_group: "65 and above", percentage: 7.0 }
    ],
    location_impacts: [
      { location_name: "Petaling Jaya", impacted_exposure: 180, death_toll: 52, pandemic_name: "Dengue Fever", coords: [3.10, 101.65] },
      { location_name: "Shah Alam", impacted_exposure: 150, death_toll: 45, pandemic_name: "Dengue Fever", coords: [3.07, 101.50] },
      { location_name: "Subang Jaya", impacted_exposure: 120, death_toll: 38, pandemic_name: "Dengue Fever", coords: [3.04, 101.58] },
      { location_name: "Klang", impacted_exposure: 100, death_toll: 30, pandemic_name: "Dengue Fever", coords: [3.03, 101.45] }
    ],
    map_center: [3.07, 101.58],
    map_zoom: 10,
    exposure_polygon: [
      [3.20, 101.40], [3.22, 101.55], [3.18, 101.70], [3.10, 101.75],
      [3.00, 101.70], [2.95, 101.55], [2.98, 101.42], [3.08, 101.38]
    ]
  },

  // INDONESIA DATA
  {
    country: "Indonesia",
    region: "Java Region",
    state: "Jakarta",
    risk_type: "Pandemic",
    pandemic_name: "Tuberculosis",
    total_exposure: 680,
    age_demographics: [
      { age_group: "0-14", percentage: 19.8 },
      { age_group: "15-24", percentage: 22.4 },
      { age_group: "25-54", percentage: 38.6 },
      { age_group: "55-64", percentage: 12.2 },
      { age_group: "65 and above", percentage: 7.0 }
    ],
    location_impacts: [
      { location_name: "Central Jakarta", impacted_exposure: 200, death_toll: 65, pandemic_name: "Tuberculosis", coords: [-6.18, 106.83] },
      { location_name: "North Jakarta", impacted_exposure: 150, death_toll: 48, pandemic_name: "Tuberculosis", coords: [-6.13, 106.85] },
      { location_name: "West Jakarta", impacted_exposure: 140, death_toll: 45, pandemic_name: "Tuberculosis", coords: [-6.17, 106.75] },
      { location_name: "South Jakarta", impacted_exposure: 120, death_toll: 38, pandemic_name: "Tuberculosis", coords: [-6.28, 106.82] },
      { location_name: "East Jakarta", impacted_exposure: 70, death_toll: 22, pandemic_name: "Tuberculosis", coords: [-6.22, 106.92] }
    ],
    map_center: [-6.21, 106.85],
    map_zoom: 11,
    exposure_polygon: [
      [-6.08, 106.70], [-6.05, 106.80], [-6.08, 106.95], [-6.15, 107.00],
      [-6.30, 106.95], [-6.35, 106.80], [-6.30, 106.72], [-6.20, 106.68]
    ]
  },
  {
    country: "Indonesia",
    region: "Sumatra Region",
    state: "Medan",
    risk_type: "Pandemic",
    pandemic_name: "Malaria",
    total_exposure: 390,
    age_demographics: [
      { age_group: "0-14", percentage: 26.7 },
      { age_group: "15-24", percentage: 19.5 },
      { age_group: "25-54", percentage: 31.8 },
      { age_group: "55-64", percentage: 14.3 },
      { age_group: "65 and above", percentage: 7.7 }
    ],
    location_impacts: [
      { location_name: "Medan Kota", impacted_exposure: 130, death_toll: 42, pandemic_name: "Malaria", coords: [3.59, 98.68] },
      { location_name: "Medan Timur", impacted_exposure: 100, death_toll: 32, pandemic_name: "Malaria", coords: [3.60, 98.70] },
      { location_name: "Medan Barat", impacted_exposure: 90, death_toll: 28, pandemic_name: "Malaria", coords: [3.58, 98.65] },
      { location_name: "Medan Selatan", impacted_exposure: 70, death_toll: 22, pandemic_name: "Malaria", coords: [3.56, 98.67] }
    ],
    map_center: [3.59, 98.67],
    map_zoom: 12,
    exposure_polygon: [
      [3.65, 98.60], [3.67, 98.68], [3.64, 98.75], [3.58, 98.77],
      [3.52, 98.73], [3.50, 98.65], [3.53, 98.59], [3.60, 98.58]
    ]
  },

  // THAILAND DATA
  {
    country: "Thailand",
    region: "Central Thailand",
    state: "Bangkok",
    risk_type: "Pandemic",
    pandemic_name: "Cholera",
    total_exposure: 510,
    age_demographics: [
      { age_group: "0-14", percentage: 21.5 },
      { age_group: "15-24", percentage: 17.8 },
      { age_group: "25-54", percentage: 36.2 },
      { age_group: "55-64", percentage: 15.5 },
      { age_group: "65 and above", percentage: 9.0 }
    ],
    location_impacts: [
      { location_name: "Phra Nakhon", impacted_exposure: 160, death_toll: 50, pandemic_name: "Cholera", coords: [13.75, 100.50] },
      { location_name: "Bangkok Noi", impacted_exposure: 130, death_toll: 42, pandemic_name: "Cholera", coords: [13.77, 100.48] },
      { location_name: "Pathum Wan", impacted_exposure: 110, death_toll: 35, pandemic_name: "Cholera", coords: [13.74, 100.53] },
      { location_name: "Bang Rak", impacted_exposure: 110, death_toll: 33, pandemic_name: "Cholera", coords: [13.72, 100.52] }
    ],
    map_center: [13.75, 100.50],
    map_zoom: 12,
    exposure_polygon: [
      [13.82, 100.42], [13.84, 100.50], [13.80, 100.60], [13.72, 100.62],
      [13.66, 100.56], [13.68, 100.45], [13.74, 100.40]
    ]
  }
];

// Helper function to get data based on selection
export const getRiskData = (country: string, region: string, state: string): RiskData | null => {
  return RISK_DATABASE.find(
    (data) =>
      data.country === country &&
      data.region === region &&
      data.state === state
  ) || null;
};

// Get available regions for a country
export const getRegionsForCountry = (country: string): string[] => {
  const regions = RISK_DATABASE
    .filter((data) => data.country === country)
    .map((data) => data.region);
  return [...new Set(regions)];
};

// Get available states for a region
export const getStatesForRegion = (country: string, region: string): string[] => {
  const states = RISK_DATABASE
    .filter((data) => data.country === country && data.region === region)
    .map((data) => data.state);
  return [...new Set(states)];
};

// Get all unique countries
export const getAllCountries = (): string[] => {
  const countries = RISK_DATABASE.map((data) => data.country);
  return [...new Set(countries)];
};
