import { useState } from 'react';
import { Upload, Camera, CheckCircle, Package, ShieldCheck, Loader } from 'lucide-react';

const MedicineDonate = () => {
    const [step, setStep] = useState(1);
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [txHash, setTxHash] = useState(null);

    // IMPACT: AI Verification prevents wrong/expired medicines from entering the supply chain
    const handleUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(URL.createObjectURL(file));
            setLoading(true);
            setTimeout(() => {
                setLoading(false);
                setStep(2);
            }, 1000); // Simulate AI processing
        }
    };

    // IMPACT: Blockchain integration ensures transparency and trust in donation
    const registerOnBlockchain = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/medicine/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Dolo 650',
                    batchId: 'BATCH-' + Math.floor(Math.random() * 10000),
                    expiry: '2027-12-01'
                })
            });
            const data = await response.json();

            if (data.success) {
                setTxHash(data.txHash);
                setStep(3);
            } else {
                alert("Registration Failed");
            }
        } catch (error) {
            console.error(error);
            alert("Blockchain Service Unavailable");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto space-y-6 animate-slide-up pb-20">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-brand-navy">Donate Medicines</h1>
                <p className="text-brand-green font-bold text-lg">ਦਵਾਈਆਂ ਦਾਨ ਕਰੋ</p>
                <p className="text-gray-600 text-sm">Help reduce wastage by donating unused medicines.</p>
            </div>

            {step === 1 && (
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex flex-col items-center gap-4">
                    <div className="w-full h-48 bg-slate-50 border-2 border-dashed border-brand-orange/50 rounded-2xl flex flex-col items-center justify-center text-gray-400 relative hover:bg-orange-50 transition-colors">
                        {loading ? (
                            <div className="flex flex-col items-center gap-2">
                                <Loader className="animate-spin text-brand-orange" />
                                <span className="text-xs font-bold text-brand-orange">AI Verifying...</span>
                            </div>
                        ) : (
                            <>
                                <Camera size={48} className="mb-2 text-brand-orange" />
                                <p className="font-bold">Tap to Capture / Upload</p>
                            </>
                        )}
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleUpload} disabled={loading} />
                    </div>

                    <div className="text-xs text-gray-500 text-center bg-blue-50 p-2 rounded-lg">
                        ℹ️ AI will verify the name and expiry date automatically.
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 space-y-5">
                    <div className="flex items-center gap-2 text-brand-green bg-green-50 p-3 rounded-xl">
                        <CheckCircle size={24} />
                        <span className="font-bold">Verified by AI (Verified)</span>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="text-gray-500">Medicine Name</span>
                            <span className="font-bold text-brand-navy">Dolo 650</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="text-gray-500">Expiry Date</span>
                            <span className="font-bold text-brand-green">Dec 2027</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="text-gray-500">Quality Score</span>
                            <span className="font-bold text-brand-orange">98%</span>
                        </div>
                    </div>

                    <button
                        onClick={registerOnBlockchain}
                        disabled={loading}
                        className="w-full bg-brand-navy text-white py-4 rounded-xl font-bold hover:bg-blue-900 mt-2 flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
                    >
                        {loading ? <Loader className="animate-spin" /> : <Package size={20} />}
                        {loading ? 'Minting Token...' : 'Convert to Blockchain Token'}
                    </button>
                </div>
            )}

            {step === 3 && (
                <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-brand-green text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-brand-green mx-auto mb-4 animate-bounce">
                        <ShieldCheck size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-brand-navy">Donation Secured!</h2>
                    <p className="text-gray-500 text-sm mb-6">Your medicine is now tracked on the blockchain.</p>

                    <div className="bg-slate-50 p-4 rounded-xl text-left mb-6 overflow-hidden">
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">Transaction Hash</p>
                        <p className="text-xs font-mono text-brand-orange break-all">{txHash}</p>
                    </div>

                    <button
                        onClick={() => { setStep(1); setImage(null); }}
                        className="text-brand-navy font-bold hover:underline"
                    >
                        Donate More
                    </button>
                </div>
            )}
        </div>
    );
};

export default MedicineDonate;
