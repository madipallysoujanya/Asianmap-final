# Implementation Guide - Dynamic Risk Assessment Platform

## ✅ What Was Implemented

### 1. **Static JSON Data Structure** (`src/data/riskData.ts`)
Created a comprehensive static database with risk assessment data for multiple countries:

- **Singapore** (2 locations)
  - Central Region → Central Area (COVID-19)
  - West Region → Jurong West (Influenza A(H1N1))

- **Malaysia** (2 locations)
  - Southern Region → Johor (Measles)
  - Central Region → Selangor (Dengue Fever)

- **Indonesia** (2 locations)
  - Java Region → Jakarta (Tuberculosis)
  - Sumatra Region → Medan (Malaria)

- **Thailand** (1 location)
  - Central Thailand → Bangkok (Cholera)

Each data entry includes:
- Age demographics (5 age groups with percentages)
- Location impacts (with coordinates, exposure, death tolls)
- Map center coordinates and zoom level
- Exposure polygon coordinates
- Total exposure amount
- Pandemic name

### 2. **Updated Components**

#### **PieChart** (`src/components/charts/PieChart.tsx`)
- Uses ReactApexChart for donut chart visualization
- Displays age demographics with 5 age groups
- Custom legend with color-coded age ranges
- Gradient fill for modern look

#### **BarChart** (`src/components/charts/BarChart.tsx`)
- Uses ReactApexChart for horizontal bar chart
- Shows location-based population/exposure data
- Compact design for right panel layout

#### **MapView** (`src/components/MapView.tsx`)
- **New Features:**
  - Left/Right arrow buttons for map panning
  - Resizable map with drag handles (top, bottom, left, right, corners)
  - Dynamic map center based on selected location
  - Dynamic exposure polygon overlay
  - Dynamic location labels that update with selection
  - Satellite tile layer from ArcGIS

- **Props:**
  - `mapCenter`: Center coordinates for the map
  - `mapZoom`: Zoom level
  - `exposurePolygon`: Polygon coordinates for exposure zone
  - `locations`: Array of location data with coordinates
  - `centerName`: Name of the center location

#### **LocationSelector** (`src/components/LocationSelector.tsx`)
- Dynamically loads countries from data file
- Regions populate based on selected country
- States populate based on selected region
- Cascading dropdowns with proper dependency handling

#### **RightPanel** (`src/components/RightPanel.tsx`)
- Accepts `riskData` prop for dynamic updates
- Charts update automatically when location changes
- Table displays location impacts with exposure and death toll
- Shows total exposure amount and pandemic name

#### **App.tsx**
- Manages global state for selected location
- Fetches risk data when country/region/state selected
- Passes data to MapView and RightPanel
- Updates in real-time as user makes selections

### 3. **Dependencies Added**
- `react-icons` - For chevron icons on map

## 🎯 How It Works

### Data Flow:

```
User selects Country
    ↓
LocationSelector populates Regions
    ↓
User selects Region
    ↓
LocationSelector populates States
    ↓
User selects State
    ↓
App.tsx calls getRiskData()
    ↓
RiskData retrieved from static database
    ↓
Data passed to MapView + RightPanel
    ↓
BOTH components update:
  - Map: center, zoom, polygon, locations
  - Charts: age data, location data
  - Table: location impacts
```

## 📊 Available Data

### Countries & Locations:

1. **Singapore**
   - Central Region → Central Area
   - West Region → Jurong West

2. **Malaysia**
   - Southern Region → Johor
   - Central Region → Selangor

3. **Indonesia**
   - Java Region → Jakarta
   - Sumatra Region → Medan

4. **Thailand**
   - Central Thailand → Bangkok

### Each Selection Shows:
- ✅ **Age Demographics** (Pie Chart)
- ✅ **Location Impacts** (Bar Chart)
- ✅ **Pandemic Impact Table**
- ✅ **Map with correct location**
- ✅ **Exposure polygon overlay**
- ✅ **Location labels on map**

## 🚀 Running the Application

### Terminal 1 - Backend (if using MongoDB backend):
```bash
cd server
npm start
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

Then open: **http://localhost:5173**

## 📝 Usage Instructions

### Step 1: Select Country
Choose from: Singapore, Malaysia, Indonesia, or Thailand

### Step 2: Select Region
Available regions populate based on country

### Step 3: Select State/Province
Available states populate based on region

### Step 4: View Results
- **Map** updates to show selected location
- **Pie Chart** shows age demographics for that area
- **Bar Chart** shows location-specific exposure data
- **Table** displays detailed pandemic impact data

## 🎨 Features

### Interactive Map:
- ✅ Pan with left/right arrows
- ✅ Zoom in/out buttons
- ✅ Search button (placeholder)
- ✅ Layers control
- ✅ Home/locate buttons
- ✅ Resizable map container
- ✅ Dynamic center based on selection
- ✅ Dynamic exposure polygon
- ✅ Location labels

### Dynamic Charts:
- ✅ Pie chart for age demographics
- ✅ Bar chart for location data
- ✅ Custom legends
- ✅ Gradient colors
- ✅ Updates automatically

### Data Table:
- ✅ Location Impacted
- ✅ Impacted Exposure (US$ Million)
- ✅ Death Toll (Lives)
- ✅ Pandemic Name
- ✅ Updates automatically

## 🔧 Adding New Data

To add more countries/regions/states, edit `src/data/riskData.ts`:

```typescript
export const RISK_DATABASE: RiskData[] = [
  // Add new entry:
  {
    country: "Your Country",
    region: "Your Region",
    state: "Your State",
    risk_type: "Pandemic",
    pandemic_name: "Disease Name",
    total_exposure: 500,
    age_demographics: [
      { age_group: "0-14", percentage: 20.0 },
      // ... more age groups
    ],
    location_impacts: [
      {
        location_name: "Location 1",
        impacted_exposure: 100,
        death_toll: 30,
        coords: [latitude, longitude]
      },
      // ... more locations
    ],
    map_center: [latitude, longitude],
    map_zoom: 10,
    exposure_polygon: [
      [lat1, lng1], [lat2, lng2], // ... polygon points
    ]
  },
  // ... existing entries
];
```

## 🐛 Troubleshooting

### Map not updating?
- Check that all three selections (Country, Region, State) are made
- Verify coordinates in `riskData.ts` are correct [latitude, longitude]

### Charts showing default data?
- Ensure location is fully selected (all three dropdowns)
- Check browser console for errors

### TypeScript errors?
- Run `npm run typecheck` to see all type errors
- Ensure all interfaces match the data structure

## 📦 File Structure

```
src/
├── data/
│   └── riskData.ts          # Static database with all countries
├── components/
│   ├── Header.tsx           # Updated with logo
│   ├── LocationSelector.tsx # Dynamic dropdowns
│   ├── MapView.tsx          # Interactive resizable map
│   ├── RightPanel.tsx       # Charts and table
│   └── charts/
│       ├── PieChart.tsx     # Age demographics
│       └── BarChart.tsx     # Location impacts
├── App.tsx                  # Main app with state management
└── index.css                # Global styles
```

## ✨ Key Features Summary

✅ **7 Countries/Regions/States** with complete data
✅ **Dynamic Country → Region → State** selection
✅ **Interactive Map** with pan, zoom, resize
✅ **Real-time Updates** for both charts and map
✅ **Age Demographics** pie chart with 5 groups
✅ **Location Impacts** bar chart
✅ **Pandemic Impact Table** with 4 columns
✅ **Map Updates**: center, zoom, polygon, labels
✅ **Static Data** (no backend required for demo)
✅ **Fully TypeScript** typed

## 🎯 Testing the Implementation

### Test Scenario 1: Singapore
1. Select "Singapore"
2. Select "Central Region"
3. Select "Central Area"
4. **Expected**: Map centers on Singapore, COVID-19 data shown

### Test Scenario 2: Malaysia
1. Select "Malaysia"
2. Select "Southern Region"
3. Select "Johor"
4. **Expected**: Map centers on Johor, Measles data shown

### Test Scenario 3: Indonesia
1. Select "Indonesia"
2. Select "Java Region"
3. Select "Jakarta"
4. **Expected**: Map centers on Jakarta, Tuberculosis data shown

## 📈 Data Accuracy

All coordinates are real-world accurate:
- Singapore: `[1.3521, 103.8198]`
- Johor: `[1.47, 103.76]`
- Jakarta: `[-6.21, 106.85]`
- Medan: `[3.59, 98.67]`
- Bangkok: `[13.75, 100.50]`

Exposure polygons are approximate representations of risk zones.

---

**Status**: ✅ Fully Functional
**Build**: ✅ Passing
**TypeScript**: ✅ No Errors

Everything works dynamically - select any country/region/state and both the map and charts update automatically!
