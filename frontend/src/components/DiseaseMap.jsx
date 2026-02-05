import { MapPin } from 'lucide-react';

const DiseaseMap = ({ villages = [] }) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
            <h3 className="font-bold text-gray-700 mb-4">Village Health Map</h3>

            {/* Visual Mock of a Map */}
            <div className="relative w-full h-64 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm">
                    [ Interactive Map View ]
                </div>

                {/* Mock Pins */}
                {villages.map((village, index) => (
                    <div
                        key={index}
                        className="absolute flex flex-col items-center group cursor-pointer transition-transform hover:z-10 hover:scale-110"
                        style={{
                            top: `${village.lat || (Math.random() * 80 + 10)}%`,
                            left: `${village.lng || (Math.random() * 80 + 10)}%`
                        }}
                    >
                        <div className={`p-1.5 rounded-full shadow-lg border-2 border-white ${village.risk === 'critical' ? 'bg-purple-600 animate-ping' :
                                village.risk === 'high' ? 'bg-red-500 animate-pulse' :
                                    village.risk === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                            }`}>
                            <MapPin size={16} className="text-white" />
                        </div>
                        {/* Static Label for critical/high, hover for others to reduce clutter */}
                        <span className={`text-[10px] font-bold bg-white/90 px-2 py-0.5 rounded shadow-sm mt-1 whitespace-nowrap backdrop-blur-sm ${village.risk === 'high' || village.risk === 'critical' ? 'block' : 'hidden group-hover:block'
                            }`}>
                            {village.name} ({village.cases})
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-full"></div> High Risk</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-500 rounded-full"></div> Moderate</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"></div> Safe</div>
            </div>
        </div>
    );
};

export default DiseaseMap;
