import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function QRCodePage() {
  // Replace localhost with the actual LAN IP so phones on the same WiFi can connect.
  // window.location.origin returns "http://localhost:5173" on your laptop,
  // but your phone needs the real network IP to reach the dev server.
  const origin = window.location.origin;
  const lanUrl = origin.replace('localhost', '192.168.0.107');

  return (
    <div className="flex flex-col h-full bg-gray-50 items-center justify-center px-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-sm flex flex-col items-center text-center">
        <h1 className="text-2xl font-black text-gray-900 mb-2">Scan to View</h1>
        <p className="text-sm text-gray-500 mb-8">
          Scan this QR code with your phone camera to access the catalog directly.
        </p>
        
        <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100 mb-8">
          <QRCodeSVG 
            value={lanUrl} 
            size={200}
            bgColor={"#ffffff"}
            fgColor={"#000000"}
            level={"Q"}
            includeMargin={false}
          />
        </div>

        <p className="text-xs text-gray-400 font-mono bg-gray-50 px-3 py-2 rounded-lg break-all">
          {lanUrl}
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Make sure your phone is on the same WiFi network.
        </p>
      </div>
    </div>
  );
}
