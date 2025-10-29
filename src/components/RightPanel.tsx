import { useState } from 'react';
import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
import { BsBriefcase } from "react-icons/bs";
import { TiExport } from "react-icons/ti";
import { TrendingDown } from "lucide-react";
import PieChart from './charts/PieChart';
import BarChart from './charts/BarChart';
import { RiskData } from '../data/riskData';

interface RightPanelProps {
  riskData: RiskData | null;
}

export default function RightPanel({ riskData }: RightPanelProps) {
  const [activeTab, setActiveTab] = useState<string>("exposure");

  const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
  const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
  const defaultLocationData = [268.4, 115.6, 100.4, 97.4, 5];
  const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
  const defaultTotalExposure = 280;
  const defaultLocationImpacts = [
    { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, pandemic_name: "COVID-19", coords: [1.29, 103.85] as [number, number] },
    { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, pandemic_name: "Measles", coords: [1.28, 103.81] as [number, number] },
    { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, pandemic_name: "Measles", coords: [1.38, 103.80] as [number, number] },
    { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, pandemic_name: "Influenza A(H1N1)", coords: [1.30, 103.91] as [number, number] }
  ];

  const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
  const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

  const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
  const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

  const totalExposure = riskData?.total_exposure || defaultTotalExposure;
  const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

  const tabs = [
    { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
    { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
    { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
    { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
    { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="bg-white relative">
        {/* Custom underline that goes around Exposure */}
        <svg className="absolute left-0 bottom-0 w-full h-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 40">
          <path
            d="M 0,2 L 20,2 L 20,34 L 80,34 L 100,34"
            fill="none"
            stroke="#CCCCCC"
            strokeWidth="0.6"
          />
        </svg>

        {/* Single Row - All 5 Tabs */}
        <div className="flex justify-between items-center px-2">
          <button
            onClick={() => setActiveTab("exposure")}
            className={`flex items-center justify-center gap-1 py-2 transition-colors ${
              activeTab === "exposure"
                ? 'bg-white'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <BsBriefcase className={`w-3.5 h-3.5 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
            <span className={`text-[11px] font-medium whitespace-nowrap ${
              activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
            }`}>Exposure</span>
          </button>

          <button
            onClick={() => setActiveTab("loss")}
            className={`flex items-center justify-center gap-1 py-2 transition-colors ${
              activeTab === "loss"
                ? 'bg-white'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <TrendingDown className={`w-3.5 h-3.5 ${activeTab === "loss" ? 'text-black' : 'text-gray-500'}`} />
            <span className={`text-[11px] font-medium whitespace-nowrap ${
              activeTab === "loss" ? 'text-black' : 'text-gray-600'
            }`}>Loss</span>
          </button>

          <button
            onClick={() => setActiveTab("incident")}
            className={`flex items-center justify-center gap-1 py-2 transition-colors ${
              activeTab === "incident"
                ? 'bg-white'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <FaExclamationTriangle className={`w-3.5 h-3.5 ${activeTab === "incident" ? 'text-black' : 'text-gray-500'}`} />
            <span className={`text-[11px] font-medium whitespace-nowrap ${
              activeTab === "incident" ? 'text-black' : 'text-gray-600'
            }`}>Incident</span>
          </button>

          <button
            onClick={() => setActiveTab("protection")}
            className={`flex items-center justify-center gap-1 py-2 transition-colors ${
              activeTab === "protection"
                ? 'bg-white'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <FaShieldAlt className={`w-3.5 h-3.5 flex-shrink-0 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
            <span className={`text-[11px] font-medium whitespace-nowrap ${
              activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
            }`}>Protection Gap</span>
          </button>

          <button
            onClick={() => setActiveTab("insurance")}
            className={`flex items-center justify-center gap-1 py-2 transition-colors ${
              activeTab === "insurance"
                ? 'bg-white'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <FaFileAlt className={`w-3.5 h-3.5 ${activeTab === "insurance" ? 'text-black' : 'text-gray-500'}`} />
            <span className={`text-[11px] font-medium whitespace-nowrap ${
              activeTab === "insurance" ? 'text-black' : 'text-gray-600'
            }`}>Insurance</span>
          </button>
        </div>
      </div>

      <div className="px-4 pt-3 pb-2 border-b border-gray-200">
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-1 relative">
            <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="col-span-1 relative">
            <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
              <option value="">Select Return Period</option>
              <option value="1">1 Year</option>
              <option value="5">5 Years</option>
              <option value="10">10 Years</option>
            </select>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="col-span-1">
            <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
              <TiExport className="text-base" /> Export
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'exposure' && (
          <div>
            <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
              <h3 className="text-sm font-bold">Demography</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="border border-gray-200 rounded p-3">
                <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
                <PieChart series={ageSeries} labels={ageLabels} />
              </div>

              <div className="border border-gray-200 rounded p-3">
                <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
                <BarChart series={locationSeries} categories={locationCategories} />
                <div className="text-center text-[10px] text-gray-600 mt-1">
                  <p className="font-medium">Population (1US$ Million)</p>
                </div>
              </div>
            </div>

            <div className="border border-gray-400 rounded overflow-hidden shadow-sm">
              <table className="w-full text-xs">
                <thead className="bg-gray-200">
                  <tr>
                    <th colSpan={4} className="px-3 py-2.5 text-center font-bold text-gray-900 border-b-2 border-gray-400">
                      Recent Pandemic Impact - US$ {totalExposure} Million
                    </th>
                  </tr>
                </thead>
                <thead className="bg-white">
                  <tr className="border-b-2 border-gray-400">
                    <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Location Impacted</th>
                    <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Impacted Exposure<br />(US$ Million)</th>
                    <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Death Toll<br />(Lives)</th>
                    <th className="px-3 py-2 text-left font-bold text-gray-800">Pandemic Name</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {locationImpacts.map((row, index) => (
                    <tr key={index} className="border-b border-gray-300 hover:bg-gray-50">
                      <td className="px-3 py-2.5 text-gray-500 border-r border-gray-300 font-medium">{row.location_name}</td>
                      <td className="px-3 py-2.5 text-gray-500 border-r border-gray-300 text-center font-medium">{row.impacted_exposure}</td>
                      <td className="px-3 py-2.5 text-gray-500 border-r border-gray-300 text-center font-medium">{row.death_toll}</td>
                      <td className="px-3 py-2.5 text-gray-500 font-medium">{row.pandemic_name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'loss' && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-sm">Loss data will be displayed here</p>
          </div>
        )}

        {activeTab === 'incident' && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-sm">Incident data will be displayed here</p>
          </div>
        )}

        {activeTab === 'protection' && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-sm">Protection gap analysis will be displayed here</p>
          </div>
        )}

        {activeTab === 'insurance' && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-sm">Insurance data will be displayed here</p>
          </div>
        )}
      </div>
    </div>
  );
}











// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
//   const defaultLocationData = [268.4, 115.6, 100.4, 97.4, 5];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, pandemic_name: "COVID-19", coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, pandemic_name: "Measles", coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, pandemic_name: "Measles", coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, pandemic_name: "Influenza A(H1N1)", coords: [1.30, 103.91] as [number, number] }
//   ];

//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       <div className="bg-white relative">
//         {/* Custom underline that goes around Exposure */}
//         <svg className="absolute left-0 bottom-0 w-full h-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 40">
//           <path
//             d="M 0,2 L 20,2 L 20,34 L 80,34 L 100,34"
//             fill="none"
//             stroke="#CCCCCC"
//             strokeWidth="0.6"
//           />
//         </svg>

//         {/* Single Row - All 5 Tabs */}
//         <div className="flex justify-between items-center px-2">
//           <button
//             onClick={() => setActiveTab("exposure")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "exposure"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <BsBriefcase className={`w-3.5 h-3.5 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
//             }`}>Exposure</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("loss")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "loss"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <TrendingDown className={`w-3.5 h-3.5 ${activeTab === "loss" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "loss" ? 'text-black' : 'text-gray-600'
//             }`}>Loss</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("incident")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "incident"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaExclamationTriangle className={`w-3.5 h-3.5 ${activeTab === "incident" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "incident" ? 'text-black' : 'text-gray-600'
//             }`}>Incident</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("protection")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "protection"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaShieldAlt className={`w-3.5 h-3.5 flex-shrink-0 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Protection Gap</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("insurance")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "insurance"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaFileAlt className={`w-3.5 h-3.5 ${activeTab === "insurance" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "insurance" ? 'text-black' : 'text-gray-600'
//             }`}>Insurance</span>
//           </button>
//         </div>
//       </div>

//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//                 <div className="text-center text-[10px] text-gray-600 mt-1">
//                   <p className="font-medium">Population (1US$ Million)</p>
//                 </div>
//               </div>
//             </div>

//             <div className="border border-gray-400 rounded overflow-hidden shadow-sm">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th colSpan={4} className="px-3 py-2.5 text-center font-bold text-gray-900 border-b-2 border-gray-400">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b-2 border-gray-400">
//                     <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Location Impacted</th>
//                     <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Impacted Exposure<br />(US$ Million)</th>
//                     <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Death Toll<br />(Lives)</th>
//                     <th className="px-3 py-2 text-left font-bold text-gray-800">Pandemic Name</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="border-b border-gray-300 hover:bg-gray-50">
//                       <td className="px-3 py-2.5 text-gray-500 border-r border-gray-300 font-medium">{row.location_name}</td>
//                       <td className="px-3 py-2.5 text-gray-500 border-r border-gray-300 text-center font-medium">{row.impacted_exposure}</td>
//                       <td className="px-3 py-2.5 text-gray-500 border-r border-gray-300 text-center font-medium">{row.death_toll}</td>
//                       <td className="px-3 py-2.5 text-gray-900 font-medium">{row.pandemic_name}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }













// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
//   const defaultLocationData = [268.4, 115.6, 100.4, 97.4, 5];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, pandemic_name: "COVID-19", coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, pandemic_name: "Measles", coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, pandemic_name: "Measles", coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, pandemic_name: "Influenza A(H1N1)", coords: [1.30, 103.91] as [number, number] }
//   ];

//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       <div className="bg-white relative">
//         {/* Custom underline that goes around Exposure */}
//         <svg className="absolute left-0 bottom-0 w-full h-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 40">
//           <path
//             d="M 0,2 L 20,2 L 20,34 L 80,34 L 100,34"
//             fill="none"
//             stroke="#CCCCCC"
//             strokeWidth="0.6"
//           />
//         </svg>

//         {/* Single Row - All 5 Tabs */}
//         <div className="flex justify-between items-center px-2">
//           <button
//             onClick={() => setActiveTab("exposure")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "exposure"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <BsBriefcase className={`w-3.5 h-3.5 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
//             }`}>Exposure</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("loss")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "loss"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <TrendingDown className={`w-3.5 h-3.5 ${activeTab === "loss" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "loss" ? 'text-black' : 'text-gray-600'
//             }`}>Loss</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("incident")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "incident"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaExclamationTriangle className={`w-3.5 h-3.5 ${activeTab === "incident" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "incident" ? 'text-black' : 'text-gray-600'
//             }`}>Incident</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("protection")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "protection"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaShieldAlt className={`w-3.5 h-3.5 flex-shrink-0 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Protection Gap</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("insurance")}
//             className={`flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "insurance"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaFileAlt className={`w-3.5 h-3.5 ${activeTab === "insurance" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-[11px] font-medium whitespace-nowrap ${
//               activeTab === "insurance" ? 'text-black' : 'text-gray-600'
//             }`}>Insurance</span>
//           </button>
//         </div>
//       </div>

//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             <div className="border border-gray-400 rounded overflow-hidden shadow-sm">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th colSpan={4} className="px-3 py-2.5 text-center font-bold text-gray-900 border-b-2 border-gray-400">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b-2 border-gray-400">
//                     <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Location Impacted</th>
//                     <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Impacted Exposure<br />(US$ Million)</th>
//                     <th className="px-3 py-2 text-left font-bold text-gray-800 border-r border-gray-400">Death Toll<br />(Lives)</th>
//                     <th className="px-3 py-2 text-left font-bold text-gray-800">Pandemic Name</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="border-b border-gray-300 hover:bg-gray-50">
//                       <td className="px-3 py-2.5 text-gray-900 border-r border-gray-300 font-medium">{row.location_name}</td>
//                       <td className="px-3 py-2.5 text-gray-900 border-r border-gray-300 text-center font-medium">{row.impacted_exposure}</td>
//                       <td className="px-3 py-2.5 text-gray-900 border-r border-gray-300 text-center font-medium">{row.death_toll}</td>
//                       <td className="px-3 py-2.5 text-gray-900 font-medium">{row.pandemic_name}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }












// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       <div className="bg-white relative">
//         {/* Custom underline that goes around Exposure */}
//         <svg className="absolute left-0 bottom-0 w-full h-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 40">
//           <path
//             d="M 0,2 L 20,2 L 20,34 L 80,34 L 100,34"
//             fill="none"
//             stroke="#CCCCCC"
//             strokeWidth="0.6"
//           />
//         </svg>

//         {/* Single Row - All 5 Tabs */}
//         <div className="flex">
//           <button
//             onClick={() => setActiveTab("exposure")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "exposure"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <BsBriefcase className={`w-4 h-4 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
//             }`}>Exposure</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("loss")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "loss"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <TrendingDown className={`w-4 h-4 ${activeTab === "loss" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "loss" ? 'text-black' : 'text-gray-600'
//             }`}>Loss</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("incident")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "incident"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaExclamationTriangle className={`w-4 h-4 ${activeTab === "incident" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "incident" ? 'text-black' : 'text-gray-600'
//             }`}>Incident</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("protection")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "protection"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaShieldAlt className={`w-4 h-4 flex-shrink-0 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-[10px] font-medium whitespace-nowrap ${
//               activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Protection Gap</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("insurance")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "insurance"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaFileAlt className={`w-4 h-4 ${activeTab === "insurance" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "insurance" ? 'text-black' : 'text-gray-600'
//             }`}>Insurance</span>
//           </button>
//         </div>
//       </div>

//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Location Impacted</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Impacted Exposure (US$ Million)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Death Toll (Lives)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">Pandemic Name</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.location_name}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.impacted_exposure}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.death_toll}</td>
//                       <td className="px-2 py-2 text-gray-800">{pandemicName}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }












// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       <div className="bg-white relative">
//         {/* Custom underline that goes around Exposure */}
//         <svg className="absolute left-0 bottom-0 w-full h-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 40">
//           <path
//             d="M 0,2 L 20,2 L 20,34 L 80,34 L 100,34"
//             fill="none"
//             stroke="#CCCCCC"
//             strokeWidth="0.6"
//           />
//         </svg>

//         {/* Single Row - All 5 Tabs */}
//         <div className="flex">
//           <button
//             onClick={() => setActiveTab("exposure")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "exposure"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <BsBriefcase className={`w-4 h-4 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
//             }`}>Exposure</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("loss")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "loss"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <TrendingDown className={`w-4 h-4 ${activeTab === "loss" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "loss" ? 'text-black' : 'text-gray-600'
//             }`}>Loss</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("incident")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "incident"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaExclamationTriangle className={`w-4 h-4 ${activeTab === "incident" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "incident" ? 'text-black' : 'text-gray-600'
//             }`}>Incident</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("protection")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "protection"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaShieldAlt className={`w-4 h-4 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Protection Gap</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("insurance")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "insurance"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaFileAlt className={`w-4 h-4 ${activeTab === "insurance" ? 'text-black' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "insurance" ? 'text-black' : 'text-gray-600'
//             }`}>Insurance</span>
//           </button>
//         </div>
//       </div>

//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Location Impacted</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Impacted Exposure (US$ Million)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Death Toll (Lives)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">Pandemic Name</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.location_name}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.impacted_exposure}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.death_toll}</td>
//                       <td className="px-2 py-2 text-gray-800">{pandemicName}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }














// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       <div className="bg-white relative">
//         {/* Custom underline that goes around Exposure */}
//         <svg className="absolute left-0 bottom-0 w-full h-12 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 48">
//           <path
//             d="M 0,10 L 20,10 L 20,38 L 80,38 L 100,38"
//             fill="none"
//             stroke="#444444"
//             strokeWidth="0.8"
//           />
//         </svg>

//         {/* Single Row - All 5 Tabs */}
//         <div className="flex">
//           <button
//             onClick={() => setActiveTab("exposure")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "exposure"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <BsBriefcase className={`w-4 h-4 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
//             }`}>Exposure</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("loss")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "loss"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <TrendingDown className={`w-4 h-4 ${activeTab === "loss" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "loss" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Loss</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("incident")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "incident"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaExclamationTriangle className={`w-4 h-4 ${activeTab === "incident" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "incident" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Incident</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("protection")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "protection"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaShieldAlt className={`w-4 h-4 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Protection Gap</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("insurance")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "insurance"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaFileAlt className={`w-4 h-4 ${activeTab === "insurance" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "insurance" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Insurance</span>
//           </button>
//         </div>
//       </div>

//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Location Impacted</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Impacted Exposure (US$ Million)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Death Toll (Lives)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">Pandemic Name</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.location_name}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.impacted_exposure}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.death_toll}</td>
//                       <td className="px-2 py-2 text-gray-800">{pandemicName}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }











// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65+"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       <div className="bg-white border-b-2 border-gray-300">
//         {/* Single Row - All 5 Tabs */}
//         <div className="flex">
//           <button
//             onClick={() => setActiveTab("exposure")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "exposure"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <BsBriefcase className={`w-4 h-4 ${activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "exposure" ? 'text-[#2B83F6]' : 'text-gray-600'
//             }`}>Exposure</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("loss")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "loss"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <TrendingDown className={`w-4 h-4 ${activeTab === "loss" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "loss" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Loss</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("incident")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "incident"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaExclamationTriangle className={`w-4 h-4 ${activeTab === "incident" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "incident" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Incident</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("protection")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 border-r border-gray-200 transition-colors ${
//               activeTab === "protection"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaShieldAlt className={`w-4 h-4 ${activeTab === "protection" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "protection" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Protection Gap</span>
//           </button>

//           <button
//             onClick={() => setActiveTab("insurance")}
//             className={`flex-1 flex items-center justify-center gap-1 py-2 transition-colors ${
//               activeTab === "insurance"
//                 ? 'bg-white'
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <FaFileAlt className={`w-4 h-4 ${activeTab === "insurance" ? 'text-gray-700' : 'text-gray-500'}`} />
//             <span className={`text-xs font-medium ${
//               activeTab === "insurance" ? 'text-gray-900' : 'text-gray-600'
//             }`}>Insurance</span>
//           </button>
//         </div>
//       </div>

//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Location Impacted</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Impacted Exposure (US$ Million)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">Death Toll (Lives)</th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">Pandemic Name</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.location_name}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.impacted_exposure}</td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">{row.death_toll}</td>
//                       <td className="px-2 py-2 text-gray-800">{pandemicName}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

















// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   // Default data to show when nothing is selected
//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65 and above"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   // Use risk data if available, otherwise use defaults
//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       {/* Tabs Header */}
//       <div className="bg-white flex border-b border-gray-200">
//         {tabs.map((tab) => (
//           <button
//             key={tab.value}
//             onClick={() => setActiveTab(tab.value)}
//             className={`flex-1 flex items-center justify-center gap-1 py-3 px-1 text-[10px] font-medium transition-colors border-r border-gray-200 last:border-r-0 ${
//               activeTab === tab.value
//                 ? 'bg-white text-gray-800'
//                 : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
//             }`}
//           >
//             {tab.icon}
//             <span className="text-center leading-tight">{tab.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Year, Return Period, and Export in single row */}
//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Tabs Content */}
//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>

//             {/* Demography Section */}
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             {/* Charts Grid */}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             {/* Population Label */}
//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             {/* Pandemic Impact Table */}
//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Location Impacted
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Impacted Exposure (US$ Million)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Death Toll (Lives)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">
//                       Pandemic Name
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.location_name}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.impacted_exposure}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.death_toll}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800">
//                         {pandemicName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaMapMarkedAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaExclamationTriangle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaShieldAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaFileAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }









// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   // Default data to show when nothing is selected
//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65 and above"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   // Use risk data if available, otherwise use defaults
//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       {/* Tabs Header */}
//       <div className="bg-white flex border-b border-gray-200">
//         {tabs.map((tab) => (
//           <button
//             key={tab.value}
//             onClick={() => setActiveTab(tab.value)}
//             className={`flex-1 flex items-center justify-center gap-1 py-3 px-1 text-[10px] font-medium transition-colors border-r border-gray-200 last:border-r-0 ${
//               activeTab === tab.value
//                 ? 'bg-white text-blue-600'
//                 : 'text-black hover:bg-gray-50'
//             }`}
//           >
//             {tab.icon}
//             <span className="text-center leading-tight">{tab.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Year, Return Period, and Export in single row */}
//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Tabs Content */}
//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>

//             {/* Demography Section */}
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             {/* Charts Grid */}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             {/* Population Label */}
//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             {/* Pandemic Impact Table */}
//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Location Impacted
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Impacted Exposure (US$ Million)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Death Toll (Lives)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">
//                       Pandemic Name
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.location_name}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.impacted_exposure}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.death_toll}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800">
//                         {pandemicName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaMapMarkedAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaExclamationTriangle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaShieldAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaFileAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }










// import { useState } from 'react';
// import { FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { BsBriefcase } from "react-icons/bs";
// import { TiExport } from "react-icons/ti";
// import { TrendingDown } from "lucide-react";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   // Default data to show when nothing is selected
//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65 and above"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   // Use risk data if available, otherwise use defaults
//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <BsBriefcase className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <TrendingDown className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       {/* Tabs Header */}
//       <div className="bg-white flex border-b border-gray-200">
//         {tabs.map((tab) => (
//           <button
//             key={tab.value}
//             onClick={() => setActiveTab(tab.value)}
//             className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 px-1 text-[10px] font-medium transition-colors border-r border-gray-200 last:border-r-0 ${
//               activeTab === tab.value
//                 ? 'bg-white text-blue-600'
//                 : 'text-black hover:bg-gray-50'
//             }`}
//           >
//             {tab.icon}
//             <span className="text-center leading-tight">{tab.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Year, Return Period, and Export in single row */}
//       <div className="px-4 pt-3 pb-2 border-b border-gray-200">
//         <div className="grid grid-cols-3 gap-2">
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="2025">2025</option>
//               <option value="2024">2024</option>
//               <option value="2023">2023</option>
//               <option value="2022">2022</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1 relative">
//             <select className="w-full px-2 py-1.5 pr-7 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-400">
//               <option value="">Select Return Period</option>
//               <option value="1">1 Year</option>
//               <option value="5">5 Years</option>
//               <option value="10">10 Years</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//           <div className="col-span-1">
//             <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//               <TiExport className="text-base" /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Tabs Content */}
//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>

//             {/* Demography Section */}
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             {/* Charts Grid */}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             {/* Population Label */}
//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             {/* Pandemic Impact Table */}
//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Location Impacted
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Impacted Exposure (US$ Million)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Death Toll (Lives)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">
//                       Pandemic Name
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.location_name}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.impacted_exposure}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.death_toll}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800">
//                         {pandemicName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaMapMarkedAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaExclamationTriangle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaShieldAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaFileAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }














// import { useState } from 'react';
// import { FaUsers, FaMapMarkedAlt, FaExclamationTriangle, FaShieldAlt, FaFileAlt } from "react-icons/fa";
// import { TiExport } from "react-icons/ti";
// import PieChart from './charts/PieChart';
// import BarChart from './charts/BarChart';
// import { RiskData } from '../data/riskData';

// interface RightPanelProps {
//   riskData: RiskData | null;
// }

// export default function RightPanel({ riskData }: RightPanelProps) {
//   const [activeTab, setActiveTab] = useState<string>("exposure");

//   // Default data to show when nothing is selected
//   const defaultAgeData = [18.4, 11.2, 35.3, 15.6, 19.5];
//   const defaultAgeLabels = ["0-14", "15-24", "25-54", "55-64", "65 and above"];
//   const defaultLocationData = [50, 100, 30, 40, 60];
//   const defaultLocationLabels = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'];
//   const defaultTotalExposure = 280;
//   const defaultLocationImpacts = [
//     { location_name: "Central Area", impacted_exposure: 50, death_toll: 20, coords: [1.29, 103.85] as [number, number] },
//     { location_name: "Bukit Merah", impacted_exposure: 100, death_toll: 30, coords: [1.28, 103.81] as [number, number] },
//     { location_name: "Central Water Catchment", impacted_exposure: 30, death_toll: 15, coords: [1.38, 103.80] as [number, number] },
//     { location_name: "Marine Parade", impacted_exposure: 40, death_toll: 25, coords: [1.30, 103.91] as [number, number] }
//   ];

//   // Use risk data if available, otherwise use defaults
//   const ageLabels = riskData?.age_demographics.map(d => d.age_group) || defaultAgeLabels;
//   const ageSeries = riskData?.age_demographics.map(d => d.percentage) || defaultAgeData;

//   const locationCategories = riskData?.location_impacts.map(l => l.location_name) || defaultLocationLabels;
//   const locationSeries = riskData?.location_impacts.map(l => l.impacted_exposure) || defaultLocationData;

//   const totalExposure = riskData?.total_exposure || defaultTotalExposure;
//   const pandemicName = riskData?.pandemic_name || "COVID-19";
//   const locationImpacts = riskData?.location_impacts || defaultLocationImpacts;

//   const tabs = [
//     { label: "Exposure", value: "exposure", icon: <FaUsers className="w-4 h-4" /> },
//     { label: "Loss", value: "loss", icon: <FaMapMarkedAlt className="w-4 h-4" /> },
//     { label: "Incident", value: "incident", icon: <FaExclamationTriangle className="w-4 h-4" /> },
//     { label: "Protection Gap", value: "protection", icon: <FaShieldAlt className="w-4 h-4" /> },
//     { label: "Insurance", value: "insurance", icon: <FaFileAlt className="w-4 h-4" /> },
//   ];

//   return (
//     <div className="h-full bg-white flex flex-col">
//       {/* Tabs Header */}
//       <div className="bg-[#020264] flex border-b border-gray-200">
//         {tabs.map((tab) => (
//           <button
//             key={tab.value}
//             onClick={() => setActiveTab(tab.value)}
//             className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 text-xs font-medium transition-colors ${
//               activeTab === tab.value
//                 ? 'bg-white text-[#020264] border-b-2 border-[#2B83F6]'
//                 : 'text-white hover:bg-[#1a1a8a]'
//             }`}
//           >
//             {tab.icon}
//             <span className="hidden lg:inline">{tab.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Tabs Content */}
//       <div className="flex-1 overflow-y-auto p-4">
//         {activeTab === 'exposure' && (
//           <div>
//             {/* Select Dropdowns and Export */}
//             <div className="grid grid-cols-3 gap-2 mb-4">
//               <div className="col-span-1">
//                 <select className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500">
//                   <option value="">2025</option>
//                   <option value="2022">2022</option>
//                   <option value="2023">2023</option>
//                   <option value="2024">2024</option>
//                   <option value="2025">2025</option>
//                 </select>
//               </div>
//               <div className="col-span-1">
//                 <select className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500">
//                   <option value="">Select Return Period</option>
//                   <option value="1">1 Year</option>
//                   <option value="5">5 Years</option>
//                   <option value="10">10 Years</option>
//                 </select>
//               </div>
//               <div className="col-span-1">
//                 <button className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
//                   <TiExport className="text-base" /> Export
//                 </button>
//               </div>
//             </div>

//             {/* Demography Section */}
//             <div className="bg-[#020264] text-white text-center py-2 mb-4 rounded-sm">
//               <h3 className="text-sm font-bold">Demography</h3>
//             </div>

//             {/* Charts Grid */}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Age</h4>
//                 <PieChart series={ageSeries} labels={ageLabels} />
//               </div>

//               <div className="border border-gray-200 rounded p-3">
//                 <h4 className="text-center text-xs font-semibold text-gray-700 mb-2">Location</h4>
//                 <BarChart series={locationSeries} categories={locationCategories} />
//               </div>
//             </div>

//             {/* Population Label */}
//             <div className="text-center text-xs text-gray-600 mb-4">
//               <p className="font-semibold">Population (1US$ Million)</p>
//             </div>

//             {/* Pandemic Impact Table */}
//             <div className="border border-gray-300 rounded overflow-hidden">
//               <table className="w-full text-xs">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th colSpan={4} className="px-2 py-2 text-center font-bold text-gray-800 border-b border-gray-300">
//                       Recent Pandemic Impact - US$ {totalExposure} Million
//                     </th>
//                   </tr>
//                 </thead>
//                 <thead className="bg-white">
//                   <tr className="border-b border-gray-300">
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Location Impacted
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Impacted Exposure (US$ Million)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700 border-r border-gray-300">
//                       Death Toll (Lives)
//                     </th>
//                     <th className="px-2 py-2 text-left font-semibold text-gray-700">
//                       Pandemic Name
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {locationImpacts.map((row, index) => (
//                     <tr key={index} className="hover:bg-gray-50">
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.location_name}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.impacted_exposure}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800 border-r border-gray-200">
//                         {row.death_toll}
//                       </td>
//                       <td className="px-2 py-2 text-gray-800">
//                         {pandemicName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {activeTab === 'loss' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaMapMarkedAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Loss data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'incident' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaExclamationTriangle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Incident data will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'protection' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaShieldAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Protection gap analysis will be displayed here</p>
//           </div>
//         )}

//         {activeTab === 'insurance' && (
//           <div className="text-center py-12 text-gray-500">
//             <FaFileAlt className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//             <p className="text-sm">Insurance data will be displayed here</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
