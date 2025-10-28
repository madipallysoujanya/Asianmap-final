import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import LocationSelector from './components/LocationSelector';
import RiskTypeSelector from './components/RiskTypeSelector';
import KnowledgeRepository from './components/KnowledgeRepository';
import MapView from './components/MapView';
import RightPanel from './components/RightPanel';
import { getRiskData, RiskData, RISK_DATABASE } from './data/riskData';

function App() {
  const [selectedLocation, setSelectedLocation] = useState({
    country: '',
    region: '',
    state: ''
  });

  // Initialize with default Singapore data
  const [currentRiskData, setCurrentRiskData] = useState<RiskData | null>(RISK_DATABASE[0]);

  // Panel widths
  const [leftPanelWidth, setLeftPanelWidth] = useState(256); // 64 = w-64
  const [rightPanelWidth, setRightPanelWidth] = useState(400);

  // Resize state
  const [isResizingLeft, setIsResizingLeft] = useState(false);
  const [isResizingRight, setIsResizingRight] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleLocationChange = (country: string, region: string, state: string) => {
    setSelectedLocation({ country, region, state });
  };

  const handleRiskTypeChange = (_riskTypeId: string) => {
    // Can be used for future filtering
  };

  // Update risk data when location changes
  useEffect(() => {
    if (selectedLocation.country && selectedLocation.region && selectedLocation.state) {
      const data = getRiskData(
        selectedLocation.country,
        selectedLocation.region,
        selectedLocation.state
      );
      if (data) {
        setCurrentRiskData(data);
      }
    } else {
      // If nothing selected, use default Singapore data
      setCurrentRiskData(RISK_DATABASE[0]);
    }
  }, [selectedLocation]);

  // Handle mouse move for resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      if (isResizingLeft) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const newWidth = e.clientX - containerRect.left;

        // Min width: 200px, Max width: 400px
        if (newWidth >= 200 && newWidth <= 400) {
          setLeftPanelWidth(newWidth);
        }
      }

      if (isResizingRight) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const newWidth = containerRect.right - e.clientX;

        // Min width: 300px, Max width: 600px
        if (newWidth >= 300 && newWidth <= 600) {
          setRightPanelWidth(newWidth);
        }
      }
    };

    const handleMouseUp = () => {
      setIsResizingLeft(false);
      setIsResizingRight(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    if (isResizingLeft || isResizingRight) {
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizingLeft, isResizingRight]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />

      <div ref={containerRef} className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <aside
          className="bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0"
          style={{ width: `${leftPanelWidth}px` }}
        >
          <div className="p-4">
            <LocationSelector onLocationChange={handleLocationChange} />
            <RiskTypeSelector onRiskTypeChange={handleRiskTypeChange} />
            <KnowledgeRepository />
          </div>
        </aside>

        {/* Left Resize Handle */}
        <div
          className="w-1 bg-gray-200 hover:bg-blue-500 cursor-col-resize flex-shrink-0 relative group transition-colors"
          onMouseDown={() => setIsResizingLeft(true)}
        >
          <div className="absolute inset-y-0 -left-1 -right-1" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center justify-center w-4 h-12 bg-blue-500 rounded text-white text-xs">
              ⋮
            </div>
          </div>
        </div>

        {/* Map Area */}
        <main className="flex-1 relative min-w-0">
          {currentRiskData && (
            <MapView
              mapCenter={currentRiskData.map_center}
              mapZoom={currentRiskData.map_zoom}
              exposurePolygon={currentRiskData.exposure_polygon}
              locations={currentRiskData.location_impacts}
              centerName={currentRiskData.state}
            />
          )}
        </main>

        {/* Right Resize Handle */}
        <div
          className="w-1 bg-gray-200 hover:bg-blue-500 cursor-col-resize flex-shrink-0 relative group transition-colors"
          onMouseDown={() => setIsResizingRight(true)}
        >
          <div className="absolute inset-y-0 -left-1 -right-1" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center justify-center w-4 h-12 bg-blue-500 rounded text-white text-xs">
              ⋮
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <aside
          className="bg-white border-l border-gray-200 overflow-hidden flex-shrink-0"
          style={{ width: `${rightPanelWidth}px` }}
        >
          <RightPanel riskData={currentRiskData} />
        </aside>
      </div>

      {/* <footer className="bg-gradient-to-r from-[#020264] to-[#1e3a8a] text-white text-center py-2 text-xs">
        Copyright © 2025 Asia Risk Platform. All rights reserved
      </footer> */}
    </div>
  );
}

export default App;
