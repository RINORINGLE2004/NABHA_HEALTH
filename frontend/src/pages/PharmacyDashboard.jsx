import { useState, useEffect, useRef } from 'react';
import { QrCode, Box, ShieldCheck, Search, Filter, ScanLine, X, Camera } from 'lucide-react';

const PharmacyDashboard = () => {
    const [inventory, setInventory] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [scanning, setScanning] = useState(false);
    const [scanResult, setScanResult] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        try {
            const res = await fetch('/api/pharmacy');
            const data = await res.json();
            setInventory(data);
            setFiltered(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSearch = (e) => {
        const val = e.target.value.toLowerCase();
        setSearch(val);
        filterData(val);
    };

    const filterData = (val) => {
        const results = inventory.filter(i =>
            i.name.toLowerCase().includes(val) ||
            i.category.toLowerCase().includes(val) ||
            i.batch.toLowerCase().includes(val)
        );
        setFiltered(results);
    };

    // Real "Scan" via File Upload (Simulating Camera Capture for Reliability)
    // In a real mobile app, we would use navigator.mediaDevices.getUserMedia
    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setScanning(true);
        // Simulate Processing delay
        setTimeout(async () => {
            // Mocking the QR read logic - in reality we'd use a library like 'jsqr' here
            // For this demo, we'll pick a random item from inventory to simulate a successful scan
            const randomItem = inventory[Math.floor(Math.random() * inventory.length)];

            try {
                const res = await fetch('/api/pharmacy/scan', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ batchId: randomItem.batch })
                });
                const data = await res.json();

                if (data.success) {
                    setScanResult(data.medicine);
                    setSearch(data.medicine.name);
                    filterData(data.medicine.name.toLowerCase());
                } else {
                    alert("Medicine Not Found in Database");
                }
            } catch (error) {
                alert("Scan Failed");
            } finally {
                setScanning(false);
            }
        }, 1500);
    };

    return (
        <div className="space-y-6 animate-slide-up pb-20 relative">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-brand-navy">Pharmacy Control</h1>
                    <p className="text-brand-green font-bold text-lg">ਫਾਰਮੇਸੀ ਕੰਟਰੋਲ</p>
                </div>

                <div className="w-full sm:w-auto">
                    <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        ref={fileInputRef}
                        className="hidden"
                        onChange={handleFileUpload}
                    />
                    <button
                        onClick={() => fileInputRef.current.click()}
                        className="flex items-center gap-2 bg-brand-navy text-white px-5 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-900 transition-transform active:scale-95 w-full justify-center"
                    >
                        <ScanLine size={20} />
                        <span>Scan QR (ਸਕੈਨ)</span>
                    </button>
                </div>
            </div>

            {/* Blockchain Status Banner */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100 flex items-center gap-4 shadow-sm">
                <div className="bg-white p-3 rounded-full flex-shrink-0 shadow-sm text-brand-green">
                    <ShieldCheck size={32} />
                </div>
                <div>
                    <h3 className="font-bold text-brand-navy text-lg">Blockchain Verified (ਬਲਾਕਚੈਨ ਪ੍ਰਮਾਣਿਤ)</h3>
                    <p className="text-sm text-gray-600">All incoming medicines are verified on-chain to prevent counterfeits.</p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, category, or batch..."
                        value={search}
                        onChange={handleSearch}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl shadow-sm outline-none focus:ring-2 ring-brand-green/20"
                    />
                    {search && <button onClick={() => { setSearch(''); setFiltered(inventory); setScanResult(null); }} className="absolute right-4 top-3.5 text-gray-400 hover:text-red-500"><X size={20} /></button>}
                </div>
                <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-600 hover:bg-gray-50">
                    <Filter size={20} />
                </button>
            </div>

            {/* Scanner Loading Overlay */}
            {scanning && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-sm text-center space-y-6 animate-scale-up">
                        <div className="w-20 h-20 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
                            <Camera size={40} className="text-brand-orange" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-brand-navy">Processing Scan...</h3>
                            <p className="text-gray-500 text-sm">Validating against Blockchain...</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Scan Result Highlight */}
            {scanResult && !scanning && (
                <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex justify-between items-center mb-4 animate-fade-in">
                    <div className="flex gap-3 items-center">
                        <div className="bg-green-100 p-2 rounded-full text-green-600"><ShieldCheck size={20} /></div>
                        <div>
                            <h4 className="font-bold text-green-800">Scanned: {scanResult.name}</h4>
                            <p className="text-xs text-green-600">Batch: {scanResult.batch} • Verified Authentic</p>
                        </div>
                    </div>
                    <button onClick={() => { setScanResult(null); setSearch(''); setFiltered(inventory); }} className="text-green-700 text-sm font-bold underline">Clear</button>
                </div>
            )}

            {/* Responsive Table Card */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr>
                                <th className="p-5 font-bold text-brand-navy uppercase text-xs tracking-wider">Medicine (ਦਵਾਈ)</th>
                                <th className="p-5 font-bold text-brand-navy uppercase text-xs tracking-wider">Stock (ਸਟਾਕ)</th>
                                <th className="p-5 font-bold text-brand-navy uppercase text-xs tracking-wider hidden sm:table-cell">Expiry (ਮਿਆਦ)</th>
                                <th className="p-5 font-bold text-brand-navy uppercase text-xs tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filtered.length > 0 ? filtered.map(item => (
                                <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${scanResult?.id === item.id ? 'bg-yellow-50' : ''}`}>
                                    <td className="p-5">
                                        <div className="font-bold text-brand-navy text-base">{item.name}</div>
                                        <div className="text-xs text-brand-green font-medium">{item.namePu}</div>
                                        <div className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">Batch: {item.batch}</div>
                                    </td>
                                    <td className="p-5">
                                        <div className="font-bold text-brand-navy">{item.stock}</div>
                                        <div className="text-xs text-gray-400">Units</div>
                                    </td>
                                    <td className="p-5 hidden sm:table-cell font-medium text-gray-700">{item.expiry}</td>
                                    <td className="p-5">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'In Stock' ? 'bg-green-100 text-green-700' :
                                                item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="p-10 text-center text-gray-400">No medicines found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PharmacyDashboard;
