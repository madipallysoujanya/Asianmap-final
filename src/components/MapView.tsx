import { useEffect } from "react";
import { MapContainer, TileLayer, Polygon, CircleMarker, Popup, useMap } from "react-leaflet";
import { Search, ZoomIn, ZoomOut, Home, Layers, Menu, MapIcon, Locate, BarChart3, Activity, Settings } from "lucide-react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { MdTableChart, MdPerson } from "react-icons/md";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface LocationData {
  location_name: string;
  coords: [number, number];
}

interface MapViewProps {
  mapCenter?: [number, number];
  mapZoom?: number;
  exposurePolygon?: [number, number][];
  locations?: LocationData[];
  centerName?: string;
}

const MapUpdater = ({ center, zoom }: { center: [number, number], zoom: number }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
};

const MapControls = () => {
  const map = useMap();

  const handleZoomIn = () => map.zoomIn();
  const handleZoomOut = () => map.zoomOut();

  const handleLeftArrow = () => {
    const currentCenter = map.getCenter();
    map.setView([currentCenter.lat, currentCenter.lng - 0.05], map.getZoom());
  };

  const handleRightArrow = () => {
    const currentCenter = map.getCenter();
    map.setView([currentCenter.lat, currentCenter.lng + 0.05], map.getZoom());
  };

  return (
    <>
      {/* Left column - all controls in vertical stack */}
      <div className="absolute top-3 left-3 flex flex-col gap-1 z-[1000]">
        <button
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Search"
        >
          <Search className="w-4 h-4 text-gray-700" />
        </button>
        <button
          onClick={handleZoomIn}
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Zoom in"
        >
          <ZoomIn className="w-4 h-4 text-gray-700" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Zoom out"
        >
          <ZoomOut className="w-4 h-4 text-gray-700" />
        </button>
        <button
          onClick={() => map.setView(map.getCenter(), 10)}
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Reset to home"
        >
          <Home className="w-4 h-4 text-gray-700" />
        </button>
        <button
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Locate me"
        >
          <Locate className="w-4 h-4 text-gray-700" />
        </button>
      </div>

      {/* Right column - map controls */}
      <div className="absolute top-3 right-3 flex flex-col gap-1 z-[1000]">
        <button
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Map settings"
        >
          <MapIcon className="w-4 h-4 text-gray-700" />
        </button>
        <button
          className="w-8 h-8 bg-blue-600 rounded shadow flex items-center justify-center hover:bg-blue-700 transition-colors"
          aria-label="Layers"
        >
          <Layers className="w-4 h-4 text-white" />
        </button>
        <button
          className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Menu"
        >
          <Menu className="w-4 h-4 text-gray-700" />
        </button>
      </div>

      {/* Left arrow - positioned at middle left */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-[1000]">
        <button
          onClick={handleLeftArrow}
          className="w-4 h-16 bg-white/90 rounded shadow-md flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Pan left"
        >
          <FaChevronLeft className="w-4 h-4 text-gray-800" />
        </button>
      </div>

      {/* Right arrow - positioned at middle right */}
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 z-[1000]">
        <button
          onClick={handleRightArrow}
          className="w-4 h-16 bg-white/90 rounded shadow-md flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Pan right"
        >
          <FaChevronRight className="w-4 h-4 text-gray-800" />
        </button>
      </div>

      {/* Bottom controls - 5 circular icons */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 -translate-x-8 z-[1000] flex items-center gap-2">
        <button
          className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Bar chart"
        >
          <BarChart3 className="w-3.5 h-3.5 text-gray-700" />
        </button>
        <button
          className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Activity"
        >
          <Activity className="w-3.5 h-3.5 text-gray-700" />
        </button>
        <button
          className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Settings"
        >
          <Settings className="w-3.5 h-3.5 text-gray-700" />
        </button>
        <button
          className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Table"
        >
          <MdTableChart className="w-3.5 h-3.5 text-gray-700" />
        </button>
        <button
          className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="User"
        >
          <MdPerson className="w-3.5 h-3.5 text-gray-700" />
        </button>
      </div>

      {/* Legend - Exposure */}
      <div className="absolute bottom-20 right-4 z-[1000] bg-white rounded shadow-lg overflow-hidden">
        <div className="bg-[#020264] text-white text-xs font-bold px-3 py-2">Legend</div>
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-4 h-3 bg-yellow-400 border border-gray-400"></div>
          <span className="text-xs text-gray-700">Exposure</span>
        </div>
      </div>
    </>
  );
};

interface LocationLabelsProps {
  locations: LocationData[];
  centerName: string;
}

const LocationLabels = ({ locations, centerName }: LocationLabelsProps) => {
  const map = useMap();

  useEffect(() => {
    const markers: L.Marker[] = [];

    locations.forEach((location) => {
      const label = L.divIcon({
        className: "location-label",
        html: `<div style="color:white;font-size:11px;font-weight:600;text-shadow:0 2px 4px rgba(0,0,0,0.8);white-space:pre-line;text-align:center;">${location.location_name}</div>`,
        iconSize: [0, 0],
      });
      const marker = L.marker(location.coords, { icon: label }).addTo(map);
      markers.push(marker);
    });

    const centerLabel = L.divIcon({
      className: "singapore-label",
      html: `<div style="color:white;font-size:14px;font-weight:bold;text-shadow:0 2px 4px rgba(0,0,0,0.8);">${centerName}</div>`,
      iconSize: [0, 0],
    });
    const centerCoords = locations[0]?.coords || [0, 0];
    const centerMarker = L.marker(centerCoords, { icon: centerLabel }).addTo(map);
    markers.push(centerMarker);

    return () => {
      markers.forEach(marker => marker.remove());
    };
  }, [map, locations, centerName]);

  return null;
};

const MapView = ({
  mapCenter = [1.3521, 103.8198],
  mapZoom = 10,
  exposurePolygon = [
    [1.45, 103.65], [1.48, 103.72], [1.5, 103.8], [1.52, 103.88],
    [1.5, 103.95], [1.45, 104.0], [1.38, 104.02], [1.3, 104.0],
    [1.25, 103.95], [1.22, 103.88], [1.2, 103.8], [1.22, 103.72],
    [1.25, 103.68], [1.3, 103.65], [1.38, 103.64]
  ],
  locations = [
    { location_name: 'Central Area', coords: [1.29, 103.85] },
    { location_name: 'Bukit Merah', coords: [1.28, 103.81] },
    { location_name: 'Central Water Catchment', coords: [1.38, 103.80] },
    { location_name: 'Marine Parade', coords: [1.30, 103.91] },
    { location_name: 'Outram', coords: [1.28, 103.84] }
  ],
  centerName = "Singapore"
}: MapViewProps) => {
  return (
    <div className="w-full h-full m-0 p-0 overflow-hidden bg-gray-100">
      <MapContainer
        key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
        center={mapCenter as [number, number]}
        zoom={mapZoom}
        className="w-full h-full m-0 p-0"
        zoomControl={false}
      >
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution=""
        />

        {exposurePolygon && exposurePolygon.length > 0 && (
          <Polygon
            positions={exposurePolygon as [number, number][]}
            pathOptions={{
              fillOpacity: 0,
              color: "#404040",
              weight: 2,
              opacity: 0.8
            }}
          >
            <Popup>
              <div className="text-center">
                <strong>Exposure Zone</strong>
                <br />
                {centerName} Region
              </div>
            </Popup>
          </Polygon>
        )}

        <CircleMarker
          center={mapCenter as [number, number]}
          radius={8}
          pathOptions={{
            fillOpacity: 0,
            color: "#404040",
            weight: 2
          }}
        >
          <Popup><strong>{centerName}</strong></Popup>
        </CircleMarker>

        <MapUpdater center={mapCenter as [number, number]} zoom={mapZoom} />
        <MapControls />
        {locations && locations.length > 0 && (
          <LocationLabels locations={locations} centerName={centerName} />
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;











// import { useEffect } from "react";
// import { MapContainer, TileLayer, Polygon, CircleMarker, Popup, useMap } from "react-leaflet";
// import { Search, ZoomIn, ZoomOut, Home, Layers, Menu, MapIcon, Locate, BarChart3, Activity, Settings } from "lucide-react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import { MdTableChart, MdPerson } from "react-icons/md";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// interface LocationData {
//   location_name: string;
//   coords: [number, number];
// }

// interface MapViewProps {
//   mapCenter?: [number, number];
//   mapZoom?: number;
//   exposurePolygon?: [number, number][];
//   locations?: LocationData[];
//   centerName?: string;
// }

// const MapUpdater = ({ center, zoom }: { center: [number, number], zoom: number }) => {
//   const map = useMap();

//   useEffect(() => {
//     map.setView(center, zoom);
//   }, [center, zoom, map]);

//   return null;
// };

// const MapControls = () => {
//   const map = useMap();

//   const handleZoomIn = () => map.zoomIn();
//   const handleZoomOut = () => map.zoomOut();

//   const handleLeftArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng - 0.05], map.getZoom());
//   };

//   const handleRightArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng + 0.05], map.getZoom());
//   };

//   return (
//     <>
//       {/* Left column - all controls in vertical stack */}
//       <div className="absolute top-3 left-3 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Search"
//         >
//           <Search className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomIn}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom in"
//         >
//           <ZoomIn className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomOut}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom out"
//         >
//           <ZoomOut className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={() => map.setView(map.getCenter(), 10)}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Reset to home"
//         >
//           <Home className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Locate me"
//         >
//           <Locate className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Right column - map controls */}
//       <div className="absolute top-3 right-3 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Map settings"
//         >
//           <MapIcon className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-blue-600 rounded shadow flex items-center justify-center hover:bg-blue-700 transition-colors"
//           aria-label="Layers"
//         >
//           <Layers className="w-4 h-4 text-white" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Menu"
//         >
//           <Menu className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Left arrow - positioned at middle left */}
//       <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleLeftArrow}
//           className="w-4 h-16 bg-white/90 rounded shadow-md flex items-center justify-center hover:bg-white transition-colors"
//           aria-label="Pan left"
//         >
//           <FaChevronLeft className="w-4 h-4 text-gray-800" />
//         </button>
//       </div>

//       {/* Right arrow - positioned at middle right */}
//       <div className="absolute top-1/2 right-0 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleRightArrow}
//           className="w-4 h-16 bg-white/90 rounded shadow-md flex items-center justify-center hover:bg-white transition-colors"
//           aria-label="Pan right"
//         >
//           <FaChevronRight className="w-4 h-4 text-gray-800" />
//         </button>
//       </div>

//       {/* Bottom controls - 5 circular icons */}
//       <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 -translate-x-8 z-[1000] flex items-center gap-2">
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Bar chart"
//         >
//           <BarChart3 className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Activity"
//         >
//           <Activity className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Settings"
//         >
//           <Settings className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Table"
//         >
//           <MdTableChart className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="User"
//         >
//           <MdPerson className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//       </div>

//       {/* Legend - Exposure */}
//       <div className="absolute bottom-20 right-4 z-[1000] bg-white rounded shadow-lg px-3 py-2">
//         <div className="text-xs font-bold text-blue-900 mb-2">Legend</div>
//         <div className="flex items-center gap-2">
//           <div className="w-4 h-3 bg-yellow-400 border border-gray-400"></div>
//           <span className="text-xs text-gray-700">Exposure</span>
//         </div>
//       </div>
//     </>
//   );
// };

// interface LocationLabelsProps {
//   locations: LocationData[];
//   centerName: string;
// }

// const LocationLabels = ({ locations, centerName }: LocationLabelsProps) => {
//   const map = useMap();

//   useEffect(() => {
//     const markers: L.Marker[] = [];

//     locations.forEach((location) => {
//       const label = L.divIcon({
//         className: "location-label",
//         html: `<div style="color:white;font-size:11px;font-weight:600;text-shadow:0 2px 4px rgba(0,0,0,0.8);white-space:pre-line;text-align:center;">${location.location_name}</div>`,
//         iconSize: [0, 0],
//       });
//       const marker = L.marker(location.coords, { icon: label }).addTo(map);
//       markers.push(marker);
//     });

//     const centerLabel = L.divIcon({
//       className: "singapore-label",
//       html: `<div style="color:white;font-size:14px;font-weight:bold;text-shadow:0 2px 4px rgba(0,0,0,0.8);">${centerName}</div>`,
//       iconSize: [0, 0],
//     });
//     const centerCoords = locations[0]?.coords || [0, 0];
//     const centerMarker = L.marker(centerCoords, { icon: centerLabel }).addTo(map);
//     markers.push(centerMarker);

//     return () => {
//       markers.forEach(marker => marker.remove());
//     };
//   }, [map, locations, centerName]);

//   return null;
// };

// const MapView = ({
//   mapCenter = [1.3521, 103.8198],
//   mapZoom = 10,
//   exposurePolygon = [
//     [1.45, 103.65], [1.48, 103.72], [1.5, 103.8], [1.52, 103.88],
//     [1.5, 103.95], [1.45, 104.0], [1.38, 104.02], [1.3, 104.0],
//     [1.25, 103.95], [1.22, 103.88], [1.2, 103.8], [1.22, 103.72],
//     [1.25, 103.68], [1.3, 103.65], [1.38, 103.64]
//   ],
//   locations = [
//     { location_name: 'Central Area', coords: [1.29, 103.85] },
//     { location_name: 'Bukit Merah', coords: [1.28, 103.81] },
//     { location_name: 'Central Water Catchment', coords: [1.38, 103.80] },
//     { location_name: 'Marine Parade', coords: [1.30, 103.91] },
//     { location_name: 'Outram', coords: [1.28, 103.84] }
//   ],
//   centerName = "Singapore"
// }: MapViewProps) => {
//   return (
//     <div className="w-full h-full m-0 p-0 overflow-hidden bg-gray-100">
//       <MapContainer
//         key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
//         center={mapCenter as [number, number]}
//         zoom={mapZoom}
//         className="w-full h-full m-0 p-0"
//         zoomControl={false}
//       >
//         <TileLayer
//           url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
//           attribution=""
//         />

//         {exposurePolygon && exposurePolygon.length > 0 && (
//           <Polygon
//             positions={exposurePolygon as [number, number][]}
//             pathOptions={{
//               fillOpacity: 0,
//               color: "#404040",
//               weight: 2,
//               opacity: 0.8
//             }}
//           >
//             <Popup>
//               <div className="text-center">
//                 <strong>Exposure Zone</strong>
//                 <br />
//                 {centerName} Region
//               </div>
//             </Popup>
//           </Polygon>
//         )}

//         <CircleMarker
//           center={mapCenter as [number, number]}
//           radius={8}
//           pathOptions={{
//             fillOpacity: 0,
//             color: "#404040",
//             weight: 2
//           }}
//         >
//           <Popup><strong>{centerName}</strong></Popup>
//         </CircleMarker>

//         <MapUpdater center={mapCenter as [number, number]} zoom={mapZoom} />
//         <MapControls />
//         {locations && locations.length > 0 && (
//           <LocationLabels locations={locations} centerName={centerName} />
//         )}
//       </MapContainer>
//     </div>
//   );
// };

// export default MapView;











// import { useEffect } from "react";
// import { MapContainer, TileLayer, Polygon, CircleMarker, Popup, useMap } from "react-leaflet";
// import { Search, ZoomIn, ZoomOut, Home, Layers, Menu, MapIcon, Locate, BarChart3, Activity, Settings } from "lucide-react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import { MdTableChart, MdPerson } from "react-icons/md";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// interface LocationData {
//   location_name: string;
//   coords: [number, number];
// }

// interface MapViewProps {
//   mapCenter?: [number, number];
//   mapZoom?: number;
//   exposurePolygon?: [number, number][];
//   locations?: LocationData[];
//   centerName?: string;
// }

// const MapUpdater = ({ center, zoom }: { center: [number, number], zoom: number }) => {
//   const map = useMap();

//   useEffect(() => {
//     map.setView(center, zoom);
//   }, [center, zoom, map]);

//   return null;
// };

// const MapControls = () => {
//   const map = useMap();

//   const handleZoomIn = () => map.zoomIn();
//   const handleZoomOut = () => map.zoomOut();

//   const handleLeftArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng - 0.05], map.getZoom());
//   };

//   const handleRightArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng + 0.05], map.getZoom());
//   };

//   return (
//     <>
//       {/* Left column - all controls in vertical stack */}
//       <div className="absolute top-3 left-3 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Search"
//         >
//           <Search className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomIn}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom in"
//         >
//           <ZoomIn className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomOut}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom out"
//         >
//           <ZoomOut className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={() => map.setView(map.getCenter(), 10)}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Reset to home"
//         >
//           <Home className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Locate me"
//         >
//           <Locate className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Right column - map controls */}
//       <div className="absolute top-3 right-3 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Map settings"
//         >
//           <MapIcon className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-blue-600 rounded shadow flex items-center justify-center hover:bg-blue-700 transition-colors"
//           aria-label="Layers"
//         >
//           <Layers className="w-4 h-4 text-white" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Menu"
//         >
//           <Menu className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Left arrow - positioned at middle left */}
//       <div className="absolute top-1/2 left-2 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleLeftArrow}
//           className="w-6 h-10 bg-white/95 rounded shadow-md flex items-center justify-center hover:bg-white transition-colors p-0.5"
//           aria-label="Pan left"
//         >
//           <FaChevronLeft className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Right arrow - positioned at middle right */}
//       <div className="absolute top-1/2 right-2 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleRightArrow}
//           className="w-6 h-10 bg-white/95 rounded shadow-md flex items-center justify-center hover:bg-white transition-colors p-0.5"
//           aria-label="Pan right"
//         >
//           <FaChevronRight className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Bottom controls - 5 circular icons */}
//       <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 -translate-x-8 z-[1000] flex items-center gap-2">
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Bar chart"
//         >
//           <BarChart3 className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Activity"
//         >
//           <Activity className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Settings"
//         >
//           <Settings className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Table"
//         >
//           <MdTableChart className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="User"
//         >
//           <MdPerson className="w-3.5 h-3.5 text-gray-700" />
//         </button>
//       </div>

//       {/* Legend - Exposure */}
//       <div className="absolute bottom-20 right-4 z-[1000] bg-white rounded shadow-lg px-3 py-2">
//         <div className="text-xs font-bold text-blue-900 mb-2">Legend</div>
//         <div className="flex items-center gap-2">
//           <div className="w-4 h-3 bg-yellow-400 border border-gray-400"></div>
//           <span className="text-xs text-gray-700">Exposure</span>
//         </div>
//       </div>
//     </>
//   );
// };

// interface LocationLabelsProps {
//   locations: LocationData[];
//   centerName: string;
// }

// const LocationLabels = ({ locations, centerName }: LocationLabelsProps) => {
//   const map = useMap();

//   useEffect(() => {
//     const markers: L.Marker[] = [];

//     locations.forEach((location) => {
//       const label = L.divIcon({
//         className: "location-label",
//         html: `<div style="color:white;font-size:11px;font-weight:600;text-shadow:0 2px 4px rgba(0,0,0,0.8);white-space:pre-line;text-align:center;">${location.location_name}</div>`,
//         iconSize: [0, 0],
//       });
//       const marker = L.marker(location.coords, { icon: label }).addTo(map);
//       markers.push(marker);
//     });

//     const centerLabel = L.divIcon({
//       className: "singapore-label",
//       html: `<div style="color:white;font-size:14px;font-weight:bold;text-shadow:0 2px 4px rgba(0,0,0,0.8);">${centerName}</div>`,
//       iconSize: [0, 0],
//     });
//     const centerCoords = locations[0]?.coords || [0, 0];
//     const centerMarker = L.marker(centerCoords, { icon: centerLabel }).addTo(map);
//     markers.push(centerMarker);

//     return () => {
//       markers.forEach(marker => marker.remove());
//     };
//   }, [map, locations, centerName]);

//   return null;
// };

// const MapView = ({
//   mapCenter = [1.3521, 103.8198],
//   mapZoom = 10,
//   exposurePolygon = [
//     [1.45, 103.65], [1.48, 103.72], [1.5, 103.8], [1.52, 103.88],
//     [1.5, 103.95], [1.45, 104.0], [1.38, 104.02], [1.3, 104.0],
//     [1.25, 103.95], [1.22, 103.88], [1.2, 103.8], [1.22, 103.72],
//     [1.25, 103.68], [1.3, 103.65], [1.38, 103.64]
//   ],
//   locations = [
//     { location_name: 'Central Area', coords: [1.29, 103.85] },
//     { location_name: 'Bukit Merah', coords: [1.28, 103.81] },
//     { location_name: 'Central Water Catchment', coords: [1.38, 103.80] },
//     { location_name: 'Marine Parade', coords: [1.30, 103.91] },
//     { location_name: 'Outram', coords: [1.28, 103.84] }
//   ],
//   centerName = "Singapore"
// }: MapViewProps) => {
//   return (
//     <div className="w-full h-full m-0 p-0 overflow-hidden bg-gray-100">
//       <MapContainer
//         key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
//         center={mapCenter as [number, number]}
//         zoom={mapZoom}
//         className="w-full h-full m-0 p-0"
//         zoomControl={false}
//       >
//         <TileLayer
//           url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
//           attribution=""
//         />

//         {exposurePolygon && exposurePolygon.length > 0 && (
//           <Polygon
//             positions={exposurePolygon as [number, number][]}
//             pathOptions={{
//               fillOpacity: 0,
//               color: "#404040",
//               weight: 2,
//               opacity: 0.8
//             }}
//           >
//             <Popup>
//               <div className="text-center">
//                 <strong>Exposure Zone</strong>
//                 <br />
//                 {centerName} Region
//               </div>
//             </Popup>
//           </Polygon>
//         )}

//         <CircleMarker
//           center={mapCenter as [number, number]}
//           radius={8}
//           pathOptions={{
//             fillOpacity: 0,
//             color: "#404040",
//             weight: 2
//           }}
//         >
//           <Popup><strong>{centerName}</strong></Popup>
//         </CircleMarker>

//         <MapUpdater center={mapCenter as [number, number]} zoom={mapZoom} />
//         <MapControls />
//         {locations && locations.length > 0 && (
//           <LocationLabels locations={locations} centerName={centerName} />
//         )}
//       </MapContainer>
//     </div>
//   );
// };

// export default MapView;


















// import { useEffect } from "react";
// import { MapContainer, TileLayer, Polygon, CircleMarker, Popup, useMap } from "react-leaflet";
// import { Search, ZoomIn, ZoomOut, Home, Layers, Menu, MapIcon, Locate } from "lucide-react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// interface LocationData {
//   location_name: string;
//   coords: [number, number];
// }

// interface MapViewProps {
//   mapCenter?: [number, number];
//   mapZoom?: number;
//   exposurePolygon?: [number, number][];
//   locations?: LocationData[];
//   centerName?: string;
// }

// const MapUpdater = ({ center, zoom }: { center: [number, number], zoom: number }) => {
//   const map = useMap();

//   useEffect(() => {
//     map.setView(center, zoom);
//   }, [center, zoom, map]);

//   return null;
// };

// const MapControls = () => {
//   const map = useMap();

//   const handleZoomIn = () => map.zoomIn();
//   const handleZoomOut = () => map.zoomOut();

//   const handleLeftArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng - 0.05], map.getZoom());
//   };

//   const handleRightArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng + 0.05], map.getZoom());
//   };

//   return (
//     <>
//       {/* Left column - all controls in vertical stack */}
//       <div className="absolute top-3 left-3 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Search"
//         >
//           <Search className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomIn}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom in"
//         >
//           <ZoomIn className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomOut}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom out"
//         >
//           <ZoomOut className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={() => map.setView(map.getCenter(), 10)}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Reset to home"
//         >
//           <Home className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Locate me"
//         >
//           <Locate className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       {/* Right column - map controls */}
//       <div className="absolute top-3 right-3 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Map settings"
//         >
//           <MapIcon className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-blue-600 rounded shadow flex items-center justify-center hover:bg-blue-700 transition-colors"
//           aria-label="Layers"
//         >
//           <Layers className="w-4 h-4 text-white" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Menu"
//         >
//           <Menu className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-1/2 left-1 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleLeftArrow}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 opacity-80 transition-colors"
//           aria-label="Pan left"
//         >
//           <FaChevronLeft className="w-3 h-3 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-1/2 right-3 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleRightArrow}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 opacity-80 transition-colors"
//           aria-label="Pan right"
//         >
//           <FaChevronRight className="w-3 h-3 text-gray-700" />
//         </button>
//       </div>
//     </>
//   );
// };

// interface LocationLabelsProps {
//   locations: LocationData[];
//   centerName: string;
// }

// const LocationLabels = ({ locations, centerName }: LocationLabelsProps) => {
//   const map = useMap();

//   useEffect(() => {
//     const markers: L.Marker[] = [];

//     locations.forEach((location) => {
//       const label = L.divIcon({
//         className: "location-label",
//         html: `<div style="color:white;font-size:11px;font-weight:600;text-shadow:0 2px 4px rgba(0,0,0,0.8);white-space:pre-line;text-align:center;">${location.location_name}</div>`,
//         iconSize: [0, 0],
//       });
//       const marker = L.marker(location.coords, { icon: label }).addTo(map);
//       markers.push(marker);
//     });

//     const centerLabel = L.divIcon({
//       className: "singapore-label",
//       html: `<div style="color:white;font-size:14px;font-weight:bold;text-shadow:0 2px 4px rgba(0,0,0,0.8);">${centerName}</div>`,
//       iconSize: [0, 0],
//     });
//     const centerCoords = locations[0]?.coords || [0, 0];
//     const centerMarker = L.marker(centerCoords, { icon: centerLabel }).addTo(map);
//     markers.push(centerMarker);

//     return () => {
//       markers.forEach(marker => marker.remove());
//     };
//   }, [map, locations, centerName]);

//   return null;
// };

// const MapView = ({
//   mapCenter = [1.3521, 103.8198],
//   mapZoom = 10,
//   exposurePolygon = [
//     [1.45, 103.65], [1.48, 103.72], [1.5, 103.8], [1.52, 103.88],
//     [1.5, 103.95], [1.45, 104.0], [1.38, 104.02], [1.3, 104.0],
//     [1.25, 103.95], [1.22, 103.88], [1.2, 103.8], [1.22, 103.72],
//     [1.25, 103.68], [1.3, 103.65], [1.38, 103.64]
//   ],
//   locations = [
//     { location_name: 'Central Area', coords: [1.29, 103.85] },
//     { location_name: 'Bukit Merah', coords: [1.28, 103.81] },
//     { location_name: 'Central Water Catchment', coords: [1.38, 103.80] },
//     { location_name: 'Marine Parade', coords: [1.30, 103.91] },
//     { location_name: 'Outram', coords: [1.28, 103.84] }
//   ],
//   centerName = "Singapore"
// }: MapViewProps) => {
//   return (
//     <div className="w-full h-full m-0 p-0 overflow-hidden bg-gray-100">
//       <MapContainer
//         key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
//         center={mapCenter as [number, number]}
//         zoom={mapZoom}
//         className="w-full h-full m-0 p-0"
//         zoomControl={false}
//       >
//         <TileLayer
//           url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
//           attribution="&copy; Esri"
//         />

//         {exposurePolygon && exposurePolygon.length > 0 && (
//           <Polygon
//             positions={exposurePolygon as [number, number][]}
//             pathOptions={{
//               fillOpacity: 0,
//               color: "#404040",
//               weight: 2,
//               opacity: 0.8
//             }}
//           >
//             <Popup>
//               <div className="text-center">
//                 <strong>Exposure Zone</strong>
//                 <br />
//                 {centerName} Region
//               </div>
//             </Popup>
//           </Polygon>
//         )}

//         <CircleMarker
//           center={mapCenter as [number, number]}
//           radius={8}
//           pathOptions={{
//             fillOpacity: 0,
//             color: "#404040",
//             weight: 2
//           }}
//         >
//           <Popup><strong>{centerName}</strong></Popup>
//         </CircleMarker>

//         <MapUpdater center={mapCenter as [number, number]} zoom={mapZoom} />
//         <MapControls />
//         {locations && locations.length > 0 && (
//           <LocationLabels locations={locations} centerName={centerName} />
//         )}
//       </MapContainer>
//     </div>
//   );
// };

// export default MapView;









// import { useEffect } from "react";
// import { MapContainer, TileLayer, Polygon, CircleMarker, Popup, useMap } from "react-leaflet";
// import { Search, ZoomIn, ZoomOut, Home, Layers, Menu, MapIcon, Locate } from "lucide-react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// interface LocationData {
//   location_name: string;
//   coords: [number, number];
// }

// interface MapViewProps {
//   mapCenter?: [number, number];
//   mapZoom?: number;
//   exposurePolygon?: [number, number][];
//   locations?: LocationData[];
//   centerName?: string;
// }

// const MapUpdater = ({ center, zoom }: { center: [number, number], zoom: number }) => {
//   const map = useMap();

//   useEffect(() => {
//     map.setView(center, zoom);
//   }, [center, zoom, map]);

//   return null;
// };

// const MapControls = () => {
//   const map = useMap();

//   const handleZoomIn = () => map.zoomIn();
//   const handleZoomOut = () => map.zoomOut();

//   const handleLeftArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng - 0.05], map.getZoom());
//   };

//   const handleRightArrow = () => {
//     const currentCenter = map.getCenter();
//     map.setView([currentCenter.lat, currentCenter.lng + 0.05], map.getZoom());
//   };

//   return (
//     <>
//       <div className="absolute top-3 left-3 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Search"
//         >
//           <Search className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-3 left-12 flex flex-col gap-1 z-[1000]">
//         <button
//           onClick={handleZoomIn}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom in"
//         >
//           <ZoomIn className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           onClick={handleZoomOut}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Zoom out"
//         >
//           <ZoomOut className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-16 left-3 flex flex-col gap-1 z-[1000]">
//         <button
//           onClick={() => map.setView(map.getCenter(), 10)}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Reset to home"
//         >
//           <Home className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Locate me"
//         >
//           <Locate className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-3 right-12 flex flex-col gap-1 z-[1000]">
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Map settings"
//         >
//           <MapIcon className="w-4 h-4 text-gray-700" />
//         </button>
//         <button
//           className="w-8 h-8 bg-blue-600 rounded shadow flex items-center justify-center hover:bg-blue-700 transition-colors"
//           aria-label="Layers"
//         >
//           <Layers className="w-4 h-4 text-white" />
//         </button>
//         <button
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
//           aria-label="Menu"
//         >
//           <Menu className="w-4 h-4 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-1/2 left-1 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleLeftArrow}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 opacity-80 transition-colors"
//           aria-label="Pan left"
//         >
//           <FaChevronLeft className="w-3 h-3 text-gray-700" />
//         </button>
//       </div>

//       <div className="absolute top-1/2 right-3 transform -translate-y-1/2 z-[1000]">
//         <button
//           onClick={handleRightArrow}
//           className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50 opacity-80 transition-colors"
//           aria-label="Pan right"
//         >
//           <FaChevronRight className="w-3 h-3 text-gray-700" />
//         </button>
//       </div>
//     </>
//   );
// };

// interface LocationLabelsProps {
//   locations: LocationData[];
//   centerName: string;
// }

// const LocationLabels = ({ locations, centerName }: LocationLabelsProps) => {
//   const map = useMap();

//   useEffect(() => {
//     const markers: L.Marker[] = [];

//     locations.forEach((location) => {
//       const label = L.divIcon({
//         className: "location-label",
//         html: `<div style="color:white;font-size:11px;font-weight:600;text-shadow:0 2px 4px rgba(0,0,0,0.8);white-space:pre-line;text-align:center;">${location.location_name}</div>`,
//         iconSize: [0, 0],
//       });
//       const marker = L.marker(location.coords, { icon: label }).addTo(map);
//       markers.push(marker);
//     });

//     const centerLabel = L.divIcon({
//       className: "singapore-label",
//       html: `<div style="color:white;font-size:14px;font-weight:bold;text-shadow:0 2px 4px rgba(0,0,0,0.8);">${centerName}</div>`,
//       iconSize: [0, 0],
//     });
//     const centerCoords = locations[0]?.coords || [0, 0];
//     const centerMarker = L.marker(centerCoords, { icon: centerLabel }).addTo(map);
//     markers.push(centerMarker);

//     return () => {
//       markers.forEach(marker => marker.remove());
//     };
//   }, [map, locations, centerName]);

//   return null;
// };

// const MapView = ({
//   mapCenter = [1.3521, 103.8198],
//   mapZoom = 10,
//   exposurePolygon = [
//     [1.45, 103.65], [1.48, 103.72], [1.5, 103.8], [1.52, 103.88],
//     [1.5, 103.95], [1.45, 104.0], [1.38, 104.02], [1.3, 104.0],
//     [1.25, 103.95], [1.22, 103.88], [1.2, 103.8], [1.22, 103.72],
//     [1.25, 103.68], [1.3, 103.65], [1.38, 103.64]
//   ],
//   locations = [
//     { location_name: 'Central Area', coords: [1.29, 103.85] },
//     { location_name: 'Bukit Merah', coords: [1.28, 103.81] },
//     { location_name: 'Central Water Catchment', coords: [1.38, 103.80] },
//     { location_name: 'Marine Parade', coords: [1.30, 103.91] },
//     { location_name: 'Outram', coords: [1.28, 103.84] }
//   ],
//   centerName = "Singapore"
// }: MapViewProps) => {
//   return (
//     <div className="w-full h-full m-0 p-0 overflow-hidden bg-gray-100">
//       <MapContainer
//         key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
//         center={mapCenter as [number, number]}
//         zoom={mapZoom}
//         className="w-full h-full m-0 p-0"
//         zoomControl={false}
//       >
//         <TileLayer
//           url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
//           attribution="&copy; Esri"
//         />

//         {exposurePolygon && exposurePolygon.length > 0 && (
//           <Polygon
//             positions={exposurePolygon as [number, number][]}
//             pathOptions={{
//               fillOpacity: 0,
//               color: "#404040",
//               weight: 2,
//               opacity: 0.8
//             }}
//           >
//             <Popup>
//               <div className="text-center">
//                 <strong>Exposure Zone</strong>
//                 <br />
//                 {centerName} Region
//               </div>
//             </Popup>
//           </Polygon>
//         )}

//         <CircleMarker
//           center={mapCenter as [number, number]}
//           radius={8}
//           pathOptions={{
//             fillOpacity: 0,
//             color: "#404040",
//             weight: 2
//           }}
//         >
//           <Popup><strong>{centerName}</strong></Popup>
//         </CircleMarker>

//         <MapUpdater center={mapCenter as [number, number]} zoom={mapZoom} />
//         <MapControls />
//         {locations && locations.length > 0 && (
//           <LocationLabels locations={locations} centerName={centerName} />
//         )}
//       </MapContainer>
//     </div>
//   );
// };

// export default MapView;
