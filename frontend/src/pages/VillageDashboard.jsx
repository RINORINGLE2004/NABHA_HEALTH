import { BarChart3, TrendingUp, Thermometer } from 'lucide-react';
import DiseaseMap from '../components/DiseaseMap';

const VillageDashboard = () => {
    const mockVillages = [
        { name: 'Rampur', risk: 'medium', cases: 5 },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="bg-gradient-to-r from-brand-green/10 to-teal-50 p-8 rounded-3xl border border-brand-green/20 relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-brand-navy mb-2">Village Digital Twin: Rampur</h1>
                    <p className="text-brand-green font-bold text-lg">ਪਿੰਡ ਦਾ ਡਿਜੀਟਲ ਨਕਸ਼ਾ</p>
                    <p className="text-gray-600 mt-2">Real-time health monitoring and resource tracking.</p>
                </div>
                <div className="absolute right-0 top-0 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Disease Trends */}
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-700 flex items-center gap-2 text-lg">
                            <TrendingUp className="text-brand-orange" size={24} /> Disease Trends (ਸਿਹਤ ਰੁਝਾਨ)
                        </h3>
                    </div>

                    <div className="h-48 flex items-end gap-3 justify-between px-2">
                        {[40, 60, 30, 80, 50, 70, 45].map((h, i) => (
                            <div key={i} className="w-full bg-blue-100 hover:bg-brand-navy rounded-t-xl relative group transition-all duration-500 cursor-pointer" style={{ height: `${h}%` }}>
                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm font-bold text-brand-navy bg-white shadow-md px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">{h}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs font-bold text-gray-400 mt-4 uppercase tracking-wider">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                <div className="bg-white p-2 rounded-3xl shadow-lg border border-gray-100">
                    <DiseaseMap villages={mockVillages} />
                </div>
            </div>

            {/* AI Predictions */}
            <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-3xl border border-purple-100 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                    <div className="bg-white p-3 rounded-full text-purple-600 shadow-sm">
                        <BarChart3 size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-brand-navy text-xl">AI Outbreak Prediction</h3>
                        <p className="text-sm font-bold text-purple-600">ਭਵਿੱਖਬਾਣੀ (Prediction)</p>
                    </div>
                </div>
                <p className="text-gray-600 mb-6 text-lg">
                    Based on reports, there is a <span className="font-bold text-white bg-orange-500 px-2 py-0.5 rounded-lg shadow-sm">Moderate Risk</span> of Dengue within 14 days.
                </p>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full rounded-full transition-all duration-1000" style={{ width: '45%' }}></div>
                </div>
                <div className="flex justify-between text-xs font-bold text-gray-400 mt-2">
                    <span>Low Risk</span>
                    <span>Critical</span>
                </div>
            </div>
        </div>
    );
};

export default VillageDashboard;
