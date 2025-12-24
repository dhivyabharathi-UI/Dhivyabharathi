
import React, { useState } from 'react';
import { Calculator as CalcIcon, RefreshCw } from 'lucide-react';

const Calculator: React.FC = () => {
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [tileSize, setTileSize] = useState<number>(1); // sq ft per tile
  const [wastage, setWastage] = useState<number>(10);

  const totalArea = width * height;
  const tilesNeeded = Math.ceil((totalArea * (1 + wastage / 100)) / tileSize);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E5E2D9]">
      <div className="flex items-center mb-4 text-[#8B735B]">
        <CalcIcon className="w-5 h-5 mr-2" />
        <h3 className="font-semibold text-lg">Area Calculator</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-[#8B735B] mb-1">Length (ft)</label>
          <input 
            type="number" 
            value={width || ''} 
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-full border border-[#E5E2D9] rounded-lg p-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#8B735B]"
          />
        </div>
        <div>
          <label className="block text-xs text-[#8B735B] mb-1">Width (ft)</label>
          <input 
            type="number" 
            value={height || ''} 
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full border border-[#E5E2D9] rounded-lg p-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#8B735B]"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs text-[#8B735B] mb-1">Wastage Buffer (%)</label>
        <select 
          value={wastage} 
          onChange={(e) => setWastage(Number(e.target.value))}
          className="w-full border border-[#E5E2D9] rounded-lg p-2 text-sm text-black focus:outline-none"
        >
          <option value={5}>5% (Professional)</option>
          <option value={10}>10% (Standard)</option>
          <option value={15}>15% (Diagonal patterns)</option>
        </select>
      </div>

      <div className="bg-[#F8F7F4] p-4 rounded-xl border border-[#E5E2D9]">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-[#4A4A4A]">Total Area:</span>
          <span className="font-bold text-[#4A4A4A]">{totalArea} sq ft</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-[#4A4A4A]">Approx. Tiles:</span>
          <span className="text-xl font-bold text-[#8B735B]">{tilesNeeded} Units</span>
        </div>
      </div>
      
      <button 
        onClick={() => {setWidth(0); setHeight(0);}}
        className="mt-4 w-full flex items-center justify-center text-xs text-[#8B735B] hover:text-[#6D5A47] py-2"
      >
        <RefreshCw className="w-3 h-3 mr-1" /> Reset Inputs
      </button>
    </div>
  );
};

export default Calculator;
