import { useState } from 'react';
import { User, Stethoscope, Clock, ShieldCheck, ChevronRight } from 'lucide-react';

const DoctorRegister = () => {
    const [formData, setFormData] = useState({ name: '', specialty: '', license: '', experience: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); alert("Registration Submitted!"); };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-blue-600 to-brand-navy p-8 rounded-3xl text-white shadow-xl flex items-center gap-6 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                    <Stethoscope size={40} className="text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">Doctor Registration</h1>
                    <p className="text-blue-100 text-lg font-medium">ਡਾਕਟਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ</p>
                    <p className="text-blue-200 text-sm mt-1">Join the network to serve rural patients.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 space-y-6 relative overflow-hidden">
                {/* Subtle decorative background */}
                <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-brand-orange via-white to-brand-green"></div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-brand-navy mb-2 ml-1">Full Name (ਪੂਰਾ ਨਾਮ)</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={20} />
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-orange rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="Dr. John Doe"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-brand-navy mb-2 ml-1">Specialty (ਵਿਸ਼ੇਸ਼ਤਾ)</label>
                            <div className="relative">
                                <select
                                    name="specialty"
                                    value={formData.specialty}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-orange rounded-xl outline-none appearance-none font-medium text-gray-700 cursor-pointer focus:bg-white transition-all"
                                >
                                    <option value="">Select...</option>
                                    <option value="General">General Physician</option>
                                    <option value="Pediatrics">Pediatrics (ਬੱਚਿਆਂ ਦੇ ਡਾਕਟਰ)</option>
                                    <option value="Gynecology">Gynecology (ਔਰਤਾਂ ਦੇ ਰੋਗ)</option>
                                    <option value="Cardiology">Cardiology (ਦਿਲ ਦੇ ਰੋਗ)</option>
                                </select>
                                <ChevronRight className="absolute right-4 top-3.5 text-gray-400 rotate-90" size={18} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-brand-navy mb-2 ml-1">Experience (ਤਜਰਬਾ)</label>
                            <div className="relative group">
                                <Clock className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={20} />
                                <input
                                    type="number"
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-orange rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                    placeholder="Years"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-brand-navy mb-2 ml-1">License Number (ਲਾਇਸੰਸ ਨੰਬਰ)</label>
                        <div className="relative group">
                            <ShieldCheck className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-green transition-colors" size={20} />
                            <input
                                type="text"
                                name="license"
                                value={formData.license}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-green rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="MCI-XXXXXX"
                                required
                            />
                        </div>
                    </div>
                </div>

                <button type="submit" className="w-full bg-brand-navy text-white circle py-4 rounded-xl font-bold text-lg hover:bg-blue-900 transition-all transform hover:scale-[1.02] shadow-xl flex justify-center items-center gap-3 mt-4">
                    <span>Submit Registration</span>
                    <span className="text-sm opacity-70 font-normal">(ਜਮ੍ਹਾਂ ਕਰੋ)</span>
                    <ChevronRight size={20} />
                </button>
            </form>
        </div>
    );
};

export default DoctorRegister;
