import { useRef, useState, useEffect } from 'react';
import { Activity, Users, AlertTriangle, ArrowRight, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DiseaseMap from '../components/DiseaseMap'; // Reusing existing component but assuming we update it or it fits well
// If DiseaseMap needs updates, I'd do that too, but for UI logic it's mostly container styling

const GuardianDashboard = () => {
    const navigate = useNavigate();
    const [reports, setReports] = useState([]);
    const [activeView, setActiveView] = useState(null);

    // Expanded Mock Data for Dynamic Map
    const mockVillages = [
        { name: 'Rampur', risk: 'high', cases: 18, lat: 50, lng: 30 },
        { name: 'Kishanpur', risk: 'medium', cases: 8, lat: 20, lng: 60 },
        { name: 'Sohana', risk: 'low', cases: 2, lat: 70, lng: 80 },
        { name: 'Banur', risk: 'high', cases: 24, lat: 40, lng: 20 },
        { name: 'Zirakpur', risk: 'critical', cases: 45, lat: 60, lng: 55 },
        { name: 'Mohali', risk: 'low', cases: 5, lat: 80, lng: 10 },
        { name: 'Kharar', risk: 'medium', cases: 12, lat: 30, lng: 70 },
        { name: 'Derabassi', risk: 'low', cases: 1, lat: 85, lng: 40 },
        { name: 'Lalru', risk: 'high', cases: 15, lat: 10, lng: 30 },
        { name: 'Rajpura', risk: 'medium', cases: 9, lat: 55, lng: 90 },
        { name: 'Patiala', risk: 'critical', cases: 60, lat: 25, lng: 15 },
        { name: 'Sirhind', risk: 'low', cases: 3, lat: 75, lng: 25 },
    ];

    useEffect(() => {
        // Function to fetch reports
        const fetchReports = async () => {
            try {
                const response = await fetch('/api/predict/reports');
                const data = await response.json();
                if (Array.isArray(data)) {
                    setReports(prev => {
                        // Simple logic to make it look like "streaming" if backend was pushing, 
                        // but here we just replace or merge. 
                        // For demo feel, let's just use the fresh data from backend randomization.
                        return data;
                    });
                }
            } catch (error) {
                console.error("Error fetching reports:", error);
            }
        };

        // Initial fetch
        fetchReports();

        // Polling every 5 seconds for "Live" effect
        const interval = setInterval(fetchReports, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-brand-navy">Guardian Dashboard</h1>
                    <p className="text-brand-green font-bold text-lg">ਸਿਹਤ ਰੱਖਿਅਕ ਪੈਨਲ</p>
                </div>
                <button
                    onClick={() => navigate('/report')}
                    className="bg-brand-orange text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-orange-600 hover:scale-105 transition-all flex items-center gap-2"
                >
                    <Activity size={20} />
                    <span>New Report</span>
                </button>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div onClick={() => setActiveView('cases')} className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border-l-8 border-blue-500 hover:shadow-lg transition-all group">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 font-bold uppercase text-xs tracking-wider">Total Cases Today</p>
                            <h2 className="text-4xl font-extrabold text-brand-navy mt-1 group-hover:scale-110 transition-transform origin-left">{reports.length > 0 ? reports.length + 12 : 17}</h2>
                            <p className="text-xs text-brand-orange font-bold mt-2">ਕੁੱਲ ਕੇਸ</p>
                        </div>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:rotate-12 transition-transform">
                            <Users size={28} />
                        </div>
                    </div>
                </div>

                <div onClick={() => setActiveView('risk')} className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border-l-8 border-red-500 hover:shadow-lg transition-all group">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 font-bold uppercase text-xs tracking-wider">High Risk Villages</p>
                            <h2 className="text-4xl font-extrabold text-red-600 mt-1 group-hover:scale-110 transition-transform origin-left">
                                {mockVillages.filter(v => v.risk === 'high' || v.risk === 'critical').length}
                            </h2>
                            <p className="text-xs text-brand-orange font-bold mt-2">ਖਤਰੇ ਵਾਲੇ ਪਿੰਡ</p>
                        </div>
                        <div className="p-3 bg-red-50 text-red-600 rounded-xl group-hover:rotate-12 transition-transform">
                            <AlertTriangle size={28} />
                        </div>
                    </div>
                </div>

                <div onClick={() => setActiveView('pending')} className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border-l-8 border-brand-green hover:shadow-lg transition-all group">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 font-bold uppercase text-xs tracking-wider">Pending Actions</p>
                            <h2 className="text-4xl font-extrabold text-brand-green mt-1 group-hover:scale-110 transition-transform origin-left">4</h2>
                            <p className="text-xs text-brand-orange font-bold mt-2">ਬਾਕੀ ਕੰਮ</p>
                        </div>
                        <div className="p-3 bg-green-50 text-brand-green rounded-xl group-hover:rotate-12 transition-transform">
                            <Activity size={28} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed View Modal */}
            {activeView && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setActiveView(null)}>
                    <div className="bg-white rounded-3xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-brand-navy">
                                {activeView === 'cases' && 'Total Cases Details'}
                                {activeView === 'risk' && 'High Risk Villages List'}
                                {activeView === 'pending' && 'Pending Actions'}
                            </h3>
                            <button onClick={() => setActiveView(null)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
                                ✕
                            </button>
                        </div>

                        {activeView === 'risk' && (
                            <div className="space-y-3">
                                {mockVillages.filter(v => v.risk === 'high' || v.risk === 'critical').map((v, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 border border-red-100 bg-red-50 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-200 rounded-full flex items-center justify-center text-red-700 font-bold">
                                                {v.name[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-brand-navy">{v.name}</h4>
                                                <p className="text-xs text-red-600 font-bold uppercase">{v.risk} Risk</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-brand-navy">{v.cases}</div>
                                            <div className="text-[10px] text-gray-500 uppercase">Active Cases</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeView === 'pending' && (
                            <div className="space-y-3">
                                {[
                                    { title: "Dispatch Meds to Rampur", priority: "High", time: "2 hrs ago" },
                                    { title: "Verify Outbreak in Sirhind", priority: "Medium", time: "4 hrs ago" },
                                    { title: "Doctor Request: Kishanpur", priority: "High", time: "5 hrs ago" },
                                    { title: "Water Sample Collection", priority: "Low", time: "1 day ago" }
                                ].map((task, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 border border-gray-100 bg-slate-50 rounded-xl">
                                        <div>
                                            <h4 className="font-bold text-brand-navy">{task.title}</h4>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${task.priority === 'High' ? 'bg-red-100 text-red-600' :
                                                task.priority === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                                                }`}>{task.priority} Priority</span>
                                        </div>
                                        <div className="text-sm text-gray-400">{task.time}</div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeView === 'cases' && (
                            <div className="space-y-3">
                                {reports.slice(0, 10).map((r, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 border-b border-slate-100 last:border-0 hover:bg-slate-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">{r.name ? r.name[0] : 'U'}</div>
                                            <div>
                                                <div className="font-bold text-sm text-brand-navy">{r.name}</div>
                                                <div className="text-xs text-slate-500">{r.village} • {r.symptom}</div>
                                            </div>
                                        </div>
                                        <span className={`text-xs font-bold ${r.severity === 'Critical' ? 'text-red-500' : 'text-blue-500'}`}>{r.severity}</span>
                                    </div>
                                ))}
                                <div className="text-center text-sm text-gray-400 mt-4">Showing recent reports...</div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Map Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-100">
                    <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2">
                        <MapPin className="text-brand-orange" /> Real-time Map (ਨਕਸ਼ਾ)
                    </h3>
                    <DiseaseMap villages={mockVillages} />
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-100">
                    <h3 className="font-bold text-gray-700 mb-6 border-b pb-2 flex justify-between items-center">
                        <span>Latest Reports (ਨਵੀਨਤਮ ਰਿਪੋਰਟਾਂ)</span>
                        <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-green-600"></span> Live Updates
                        </span>
                    </h3>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {reports.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">Loading reports...</div>
                        ) : (
                            reports.map((report) => (
                                <div key={report.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-orange-50 transition-colors group cursor-pointer border border-transparent hover:border-brand-orange/20">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full shadow-sm flex items-center justify-center font-bold border border-gray-100 ${report.severity === 'Critical' ? 'bg-red-100 text-red-600' :
                                            report.severity === 'High' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                                            }`}>
                                            {report.name ? report.name.substring(0, 2).toUpperCase() : 'UR'}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="text-base font-bold text-brand-navy">{report.name}</h4>
                                                <span className="text-[10px] px-2 py-0.5 bg-gray-200 rounded-full text-gray-600">{report.village}</span>
                                            </div>
                                            <p className="text-xs text-brand-orange font-medium mt-1">
                                                {report.symptom} • <span className={
                                                    report.severity === 'Critical' ? 'text-red-500 font-bold' :
                                                        report.severity === 'High' ? 'text-orange-500' : 'text-blue-500'
                                                }>{report.severity}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className="text-[10px] text-gray-400 font-medium">{report.time}</span>
                                        <div className="bg-white p-2 rounded-full shadow-sm text-gray-400 group-hover:text-brand-orange group-hover:translate-x-1 transition-all">
                                            <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuardianDashboard;
