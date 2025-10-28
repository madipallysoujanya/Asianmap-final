import globeImage from "../assets/logo.jpg";

export default function Header() {
  return (
    <div>
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={globeImage}
            alt="Asia Globe"
            className="h-14 w-16 object-contain"
          />

          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-[#020264] leading-tight">
              Asia Risk Platform
            </h1>
            <p className="text-sm text-[#2B83F6] font-medium">
              Annotated by a Risk Management for a Sales Asia
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-6">
          <a href="#" className="text-[#020264] font-semibold">
            Risk Database
          </a>
          <a href="#" className="text-[#2B83F6] hover:text-[#020264]">
            Risk Assessment Tool
          </a>
          <a href="#" className="text-[#2B83F6] hover:text-[#020264]">
            Knowledge Repository
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#2B83F6] rounded-full flex items-center justify-center text-white">
              👤
            </div>
            <span className="text-sm font-semibold text-gray-700">
              Ida Farida ▼
            </span>
          </div>
        </div>
      </header>

      <div className="w-full h-[1px] bg-gradient-to-r from-[#020264] to-[#2B83F8]"></div>
    </div>
  );
}
