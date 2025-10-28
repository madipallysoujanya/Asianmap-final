import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getAllCountries, getRegionsForCountry, getStatesForRegion } from '../data/riskData';

interface LocationSelectorProps {
  onLocationChange: (country: string, region: string, state: string) => void;
}

export default function LocationSelector({ onLocationChange }: LocationSelectorProps) {
  const [countries] = useState<string[]>(getAllCountries());
  const [regions, setRegions] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedState, setSelectedState] = useState('');

  useEffect(() => {
    if (selectedCountry) {
      const availableRegions = getRegionsForCountry(selectedCountry);
      setRegions(availableRegions);
      setSelectedRegion('');
      setSelectedState('');
      setStates([]);
    } else {
      setRegions([]);
      setStates([]);
    }
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedCountry && selectedRegion) {
      const availableStates = getStatesForRegion(selectedCountry, selectedRegion);
      setStates(availableStates);
      setSelectedState('');
    } else {
      setStates([]);
    }
  }, [selectedCountry, selectedRegion]);

  useEffect(() => {
    onLocationChange(selectedCountry, selectedRegion, selectedState);
  }, [selectedCountry, selectedRegion, selectedState, onLocationChange]);

  return (
    <div className="mb-4">
      <h3 className="text-sm font-bold text-[#020264] mb-2 flex items-center gap-2">
        {/* <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">C</span> */}
        {/* <span className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">A</span> */}
        Location
      </h3>

      <div className="space-y-2">
        <div className="relative">
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            disabled={!selectedCountry}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            <option value="">Select Region</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            disabled={!selectedRegion}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            <option value="">Select Province/State</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
