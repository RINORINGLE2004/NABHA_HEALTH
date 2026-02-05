import { useState } from 'react';
import { AlertCircle, CheckCircle, Activity, Thermometer, ShieldAlert } from 'lucide-react';

const SymptomReport = () => {
    const [step, setStep] = useState(1);
    const [symptoms, setSymptoms] = useState([]);
    const [prediction, setPrediction] = useState(null);

    const symptomList = [
        { en: "Fever", pu: "ਬੁਖਾਰ" },
        { en: "Cough", pu: "ਖੰਘ" },
        { en: "Headache", pu: "ਸਿਰ ਦਰਦ" },
        { en: "Fatigue", pu: "ਥਕਾਵਟ" },
        { en: "Body Pain", pu: "ਸਰੀਰ ਦਰਦ" },
        { en: "Nausea", pu: "ਉਲਟੀ ਆਉਣਾ" },
        { en: "Rash", pu: "ਦਾਣੇ" },
        { en: "Breathlessness", pu: "ਸਾਹ ਲੈਣ ਵਿੱਚ ਤਕਲੀਫ" },
        { en: "Stomach Pain", pu: "ਪੇਟ ਦਰਦ" },
        { en: "Chills", pu: "ਠੰਡ ਲੱਗਣਾ" },
        { en: "Diarrhea", pu: "ਦਸਤ" },
        { en: "Chest Pain", pu: "ਛਾਤੀ ਦਰਦ" }
    ];

    const toggleSymptom = (s) => {
        setSymptoms(prev =>
            prev.includes(s) ? prev.filter(i => i !== s) : [...prev, s]
        );
    };

    const analyzeSymptoms = async () => {
        try {
            setStep(1.5);
            const response = await fetch('/api/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ symptoms }),
            });
            const data = await response.json();

            // Fallback if backend returns error or empty
            if (!data.disease) throw new Error("Invalid response");

            setPrediction(data);
            setStep(2);
        } catch (error) {
            console.error("Backend Error:", error);
            // Fallback for demo/offline
            alert("Backend unreachable. Showing offline prediction.");
            let risk = "Low";
            let disease = "Viral Flu (Offline)";
            if (symptoms.includes("Fever") && symptoms.includes("Rash")) {
                risk = "High";
                disease = "Dengue";
            }
            setPrediction({ risk, disease, confidence: 90, recommendation: "Visit PHC (Offline Mode)" });
            setStep(2);
        }
    };

    return (
        <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
            <div className="bg-white p-6 rounded-3xl border-2 border-brand-orange shadow-lg text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <Activity className="w-14 h-14 text-brand-orange mx-auto mb-3 relative z-10" />
                <h1 className="text-3xl font-bold text-brand-navy relative z-10">Symptom Reporter</h1>
                <p className="text-brand-green font-bold text-lg relative z-10">ਬਿਮਾਰੀ ਦੱਸੋ</p>
                <p className="text-gray-500 text-sm mt-2 relative z-10">AI-powered early diagnosis tool.</p>
            </div>

            {step === 1 || step === 1.5 ? (
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                    <h2 className="font-bold text-xl mb-6 text-brand-navy flex items-center gap-2">
                        <Thermometer className="text-brand-orange" /> Select Symptoms <span className="text-sm text-gray-500 font-normal">(ਲੱਛਣ ਚੁਣੋ)</span>
                    </h2>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {symptomList.map(item => (
                            <button
                                key={item.en}
                                onClick={() => toggleSymptom(item.en)}
                                className={`p-4 rounded-xl text-left transition-all duration-300 border-2 ${symptoms.includes(item.en)
                                    ? 'bg-brand-orange border-brand-orange text-white transform scale-105 shadow-md'
                                    : 'bg-slate-50 border-transparent text-gray-700 hover:border-brand-orange hover:bg-orange-50'
                                    }`}
                            >
                                <div className="font-bold text-sm sm:text-base">{item.en}</div>
                                <div className="text-xs opacity-80 font-medium">{item.pu}</div>
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={analyzeSymptoms}
                        disabled={symptoms.length === 0 || step === 1.5}
                        className={`w-full py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 transition-all shadow-lg ${symptoms.length > 0 ? 'bg-gradient-to-r from-brand-green to-green-700 text-white hover:scale-105 hover:shadow-green-200' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {step === 1.5 ? (
                            <span className="animate-pulse">Analyzing (ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ)...</span>
                        ) : (
                            <>Check Result <span className="text-sm font-normal">(ਨਤੀਜਾ ਦੇਖੋ)</span></>
                        )}
                    </button>
                </div>
            ) : (
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 text-center animate-slide-up">
                    <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg ${prediction.risk === 'High' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-brand-green'
                        }`}>
                        {prediction.risk === 'High' ? <ShieldAlert size={40} /> : <CheckCircle size={40} />}
                    </div>

                    <h2 className="text-2xl font-bold text-brand-navy mb-1">{prediction.disease} Detected</h2>
                    <p className="text-gray-500 text-sm mb-4">ਸੰਭਾਵਿਤ ਬਿਮਾਰੀ</p>

                    <span className={`inline-block px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-8 ${prediction.risk === 'High' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                        {prediction.risk} Risk • {prediction.confidence}% Confidence
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {/* Consultation Chance */}
                        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Consultation Chance</p>
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-extrabold text-blue-600">{prediction.consultationChance}%</span>
                                <span className="text-sm font-medium text-blue-400 mb-1">Likelihood</span>
                            </div>
                            <div className="w-full bg-blue-200 h-2 rounded-full mt-2">
                                <div className="bg-blue-600 h-2 rounded-full transition-all duration-1000" style={{ width: `${prediction.consultationChance}%` }}></div>
                            </div>
                        </div>

                        {/* Transport Recommendation */}
                        <div className={`p-4 rounded-2xl border ${prediction.risk === 'Critical' ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Recommended Transport</p>
                            <p className={`text-lg font-bold leading-tight ${prediction.risk === 'Critical' ? 'text-red-600' : 'text-green-700'}`}>
                                {prediction.transport || "Private Vehicle"}
                            </p>
                            {prediction.risk === 'Critical' && <p className="text-xs text-red-500 font-bold mt-1 animate-pulse">🚑 Emergency!</p>}
                        </div>
                    </div>

                    <div className="bg-orange-50 p-6 rounded-2xl text-left border border-orange-100 mb-8">
                        <p className="font-bold text-brand-navy mb-2 flex items-center gap-2">
                            <Activity size={18} className="text-brand-orange" /> Recommended Actions (ਸਲਾਹ):
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed">{prediction.recommendation}</p>
                    </div>

                    {/* Volunteer Doctors Section */}
                    {prediction.volunteers && prediction.volunteers.length > 0 && (
                        <div className="mb-8 text-left animate-fade-in">
                            <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2">
                                <ShieldAlert className="text-brand-green" size={20} /> Available Volunteer Doctors
                            </h3>
                            <div className="space-y-3">
                                {prediction.volunteers.map((doc, i) => (
                                    <div key={i} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
                                        <div>
                                            <p className="font-bold text-brand-navy">{doc.name}</p>
                                            <p className="text-xs text-gray-500">{doc.specialty} • {doc.location}</p>
                                        </div>
                                        <div className="text-right">
                                            <a href={`tel:${doc.phone}`} className="bg-brand-green text-white px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-green-700 transition-colors">
                                                Call Now
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        onClick={() => setStep(1)}
                        className="w-full border-2 border-brand-navy text-brand-navy py-3 rounded-xl font-bold hover:bg-brand-navy hover:text-white transition-colors"
                    >
                        Report Another (ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ)
                    </button>
                </div>
            )}
        </div>
    );
};

export default SymptomReport;
