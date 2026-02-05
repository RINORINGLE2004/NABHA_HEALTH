import { Search, MapPin, Pill } from 'lucide-react';

const MedicineRequest = () => {
    const requests = [
        { id: 1, medicine: 'Insulin (Lantus)', status: 'Searching...', date: 'Today' },
        { id: 2, medicine: 'Metformin 500mg', status: 'Found in Kishanpur', date: 'Yesterday', found: true },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold text-brand-navy">Request Medicines</h1>
                <p className="text-brand-green font-bold text-lg">ਦਵਾਈ ਦੀ ਮੰਗ ਕਰੋ</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                        <Pill size={24} />
                    </div>
                    <h3 className="font-bold text-brand-navy text-lg">What do you need?</h3>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-4 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Type medicine name (e.g. Paracetamol)..."
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all font-medium text-gray-800"
                        />
                    </div>
                    <button className="bg-brand-navy text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-900 shadow-md active:scale-95 transition-all">
                        Request
                    </button>
                </div>
                <p className="text-xs text-gray-400 mt-3 text-center sm:text-left">Based on availability in nearby villages & PHCs.</p>
            </div>

            <h2 className="font-bold text-brand-navy text-xl mt-8">Your Requests (ਤੁਹਾਡੀਆਂ ਬੇਨਤੀਆਂ)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requests.map(req => (
                    <div key={req.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition-shadow">
                        <div>
                            <h3 className="font-bold text-lg text-brand-navy">{req.medicine}</h3>
                            <p className="text-xs font-medium text-gray-500">{req.date}</p>
                        </div>
                        <div className={`px-4 py-2 rounded-xl text-xs font-bold border ${req.found ? 'bg-green-50 text-green-700 border-green-100' : 'bg-yellow-50 text-yellow-700 border-yellow-100'}`}>
                            {req.found && <span className="block w-2 h-2 bg-green-500 rounded-full mb-1 mx-auto"></span>}
                            {req.found ? 'Unknown' : <span className="animate-pulse">Searching...</span>}
                            {req.found ? 'Found' : ''}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MedicineRequest;
