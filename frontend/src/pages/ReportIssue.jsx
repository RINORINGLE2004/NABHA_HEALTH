import { useState } from 'react';
import { Mail, User, FileText, MapPin, Building, AlertTriangle, Send } from 'lucide-react';

const ReportIssue = () => {
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        opNumber: '',
        hospitalName: '',
        hospitalLocation: '',
        village: '',
        description: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/issues', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                alert('Issue Reported Successfully! We will look into it.');
                setFormData({
                    email: '',
                    name: '',
                    opNumber: '',
                    hospitalName: '',
                    hospitalLocation: '',
                    village: '',
                    description: ''
                });
            } else {
                alert('Failed to report issue.');
            }
        } catch (error) {
            console.error(error);
            alert('Server Error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-navy">Report an Issue (ਸਮੱਸਿਆ ਰਿਪੋਰਟ ਕਰੋ)</h1>
                <p className="text-gray-500 mt-2">Let us know about hospital issues or grievances.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 space-y-6">

                {/* Personal Details */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <User size={16} /> Name (ਨਾਮ)
                        </label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors"
                            placeholder="Your Name"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <Mail size={16} /> Email (ਈਮੇਲ)
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors"
                            placeholder="your@email.com"
                        />
                    </div>
                </div>

                {/* Hospital Details */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <Building size={16} /> Hospital Name (ਹਸਪਤਾਲ ਦਾ ਨਾਮ)
                        </label>
                        <select
                            name="hospitalName"
                            required
                            value={formData.hospitalName}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors"
                        >
                            <option value="">Select Hospital</option>
                            <option value="Nabha Civil Hospital">Nabha Civil Hospital</option>
                            <option value="Rampur PHC">Rampur PHC</option>
                            <option value="Patiala Government Hospital">Patiala Government Hospital</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <MapPin size={16} /> Hospital Location (ਸਥਾਨ)
                        </label>
                        <input
                            type="text"
                            name="hospitalLocation"
                            required
                            value={formData.hospitalLocation}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors"
                            placeholder="e.g. Near Bus Stand, Nabha"
                        />
                    </div>
                </div>

                {/* Specifics */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <FileText size={16} /> OP Number (ਓ.ਪੀ. ਨੰਬਰ)
                        </label>
                        <input
                            type="text"
                            name="opNumber"
                            required
                            value={formData.opNumber}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors"
                            placeholder="e.g. OP-12345"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <MapPin size={16} /> Village (ਪਿੰਡ)
                        </label>
                        <input
                            type="text"
                            name="village"
                            required
                            value={formData.village}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors"
                            placeholder="Your Village"
                        />
                    </div>
                </div>

                {/* Issue Description */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                        <AlertTriangle size={16} /> Issue Description (ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ)
                    </label>
                    <textarea
                        name="description"
                        required
                        value={formData.description}
                        onChange={handleChange}
                        rows="5"
                        className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-orange transition-colors resize-none"
                        placeholder="Please describe the issue in detail..."
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                    {loading ? 'Submitting...' : 'Submit Report (ਜਮ੍ਹਾਂ ਕਰੋ)'} <Send size={20} />
                </button>

            </form>
        </div>
    );
};

export default ReportIssue;
