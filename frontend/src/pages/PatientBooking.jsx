import { useState, useEffect } from 'react';
import { Calendar, Clock, Video, MapPin, Search, Star, Loader, X, CheckCircle, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PatientBooking = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [doctors, setDoctors] = useState([]);
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    // Booking Modal State
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [bookingType, setBookingType] = useState('In-Person');
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const response = await fetch('/api/doctors');
            const data = await response.json();
            if (Array.isArray(data)) {
                setDoctors(data);
                setFilteredDoctors(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);
        const filtered = doctors.filter(doc =>
            doc.name.toLowerCase().includes(term) ||
            doc.specialty.toLowerCase().includes(term) ||
            doc.location.toLowerCase().includes(term)
        );
        setFilteredDoctors(filtered);
    };

    const openBooking = (doctor, type) => {
        const user = localStorage.getItem('user');
        if (!user) {
            alert("Please Login to Book an Appointment!");
            navigate('/login');
            return;
        }
        setSelectedDoctor(doctor);
        setBookingType(type);
        setShowModal(true);
    };

    const confirmBooking = async () => {
        if (!selectedSlot) return alert("Please select a time slot");

        const user = JSON.parse(localStorage.getItem('user'));

        try {
            const response = await fetch('/api/doctors/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    doctorId: selectedDoctor.id,
                    patientName: user.name,
                    date: new Date().toISOString().split('T')[0],
                    time: selectedSlot,
                    type: bookingType
                })
            });
            const data = await response.json();
            if (data.success) {
                alert(`Booking Confirmed with ${selectedDoctor.name} at ${selectedSlot}!`);
                setShowModal(false);
                setSelectedSlot(null);
            } else {
                alert("Booking Failed");
            }
        } catch (error) {
            alert("Server Error");
        }
    };

    // Generate mock slots
    const slots = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '04:00 PM', '04:30 PM'];

    return (
        <div className="space-y-6 animate-fade-in pb-20 relative">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-brand-navy">Find a Doctor</h1>
                    <p className="text-brand-green font-bold text-lg">ਡਾਕਟਰ ਲੱਭੋ</p>
                </div>
                <button
                    onClick={() => navigate('/doctor-register')}
                    className="text-brand-orange font-bold text-sm hover:underline bg-orange-50 px-4 py-2 rounded-lg border border-orange-100"
                >
                    Are you a Doctor? Register here (ਕੀ ਤੁਸੀਂ ਡਾਕਟਰ ਹੋ?)
                </button>
            </div>

            {/* Search Filter */}
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-2 focus-within:ring-2 ring-brand-orange/50 transition-shadow">
                <div className="flex-1 flex items-center px-3 gap-3">
                    <Search className="text-gray-400" size={24} />
                    <input
                        type="text"
                        placeholder="Search by specialist (e.g. Heart, Dentist)..."
                        className="w-full outline-none text-base py-2 bg-transparent text-gray-700 font-medium placeholder:text-gray-400"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-10"><Loader className="animate-spin text-brand-navy" size={40} /></div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredDoctors.map(doc => (
                        <div key={doc.id} className="bg-white p-5 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl hover:border-brand-orange transition-all duration-300 group">
                            <div className="flex gap-5">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex-shrink-0 flex items-center justify-center text-blue-500 font-bold text-2xl shadow-inner">
                                    {doc.name.charAt(4)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-xl text-brand-navy leading-tight">{doc.name}</h3>
                                            <p className="text-sm font-bold text-brand-orange">{doc.specialty}</p>
                                            <p className="text-xs text-brand-green font-medium mb-1">{doc.specialtyPu}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500 font-medium">
                                        <div className="flex items-center gap-1">
                                            <MapPin size={14} className="text-gray-400" /> {doc.location}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="text-yellow-400 fill-current" /> {doc.rating}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} className="text-gray-400" /> {doc.exp}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => openBooking(doc, 'In-Person')}
                                    className="flex-1 bg-brand-navy text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-900 shadow-md hover:shadow-lg transition-all active:scale-95"
                                >
                                    Book Slot (ਬੁੱਕ ਕਰੋ)
                                </button>
                                <button
                                    onClick={() => openBooking(doc, 'Tele-Consult')}
                                    className="flex-1 border-2 border-brand-orange text-brand-orange py-3 rounded-xl text-sm font-bold hover:bg-orange-50 flex justify-center items-center gap-2 transition-colors active:scale-95"
                                >
                                    <Video size={18} /> Tele-Consult
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Booking Modal */}
            {showModal && selectedDoctor && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white p-6 rounded-3xl w-full max-w-sm animate-scale-up space-y-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-brand-navy">Confirm Booking</h2>
                            <button onClick={() => setShowModal(false)} className="bg-gray-100 p-2 rounded-full hover:bg-gray-200"><X size={20} /></button>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                            <h3 className="font-bold text-lg text-gray-800">{selectedDoctor.name}</h3>
                            <p className="text-sm text-brand-green">{bookingType} • {selectedDoctor.location}</p>
                        </div>

                        {/* Booking Type Selection for Tele-Consult */}
                        {bookingType === 'Tele-Consult' && (
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setBookingType('Audio Call')}
                                    className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${bookingType === 'Audio Call' ? 'border-brand-orange bg-orange-50 text-brand-orange' : 'border-gray-100 text-gray-500'}`}
                                >
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"><Phone size={20} /></div>
                                    <span className="text-xs font-bold">Audio Call</span>
                                    <span className="text-[10px] bg-green-100 text-green-700 px-2 rounded-full">Low Data</span>
                                </button>
                                <button
                                    onClick={() => setBookingType('Video Call')}
                                    className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${bookingType === 'Video Call' ? 'border-brand-navy bg-blue-50 text-brand-navy' : 'border-gray-100 text-gray-500'}`}
                                >
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"><Video size={20} /></div>
                                    <span className="text-xs font-bold">Video Call</span>
                                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 rounded-full">High Data</span>
                                </button>
                            </div>
                        )}

                        {/* Date Picker */}
                        <div>
                            <p className="text-sm font-bold text-gray-600 mb-2">Select Date (ਮਿਤੀ ਚੁਣੋ)</p>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 text-brand-orange" size={18} />
                                <input
                                    type="date"
                                    className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 font-medium text-gray-700 outline-none focus:border-brand-orange"
                                    min={new Date().toISOString().split('T')[0]}
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                    onChange={(e) => {
                                        // Store date in a ref or state if needed, but for now we can just grab it or let default work
                                        // For simplicity in this demo, let's assume 'today' or just visual for now
                                    }}
                                />
                            </div>
                        </div>

                        <div>
                            <p className="text-sm font-bold text-gray-600 mb-3">Select Time Slot</p>
                            <div className="grid grid-cols-3 gap-2">
                                {slots.map(slot => (
                                    <button
                                        key={slot}
                                        onClick={() => setSelectedSlot(slot)}
                                        className={`py-2 px-1 rounded-lg text-xs font-bold border transition-all ${selectedSlot === slot ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-orange'}`}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={confirmBooking}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${(bookingType === 'Tele-Consult' || !selectedSlot)
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-brand-orange text-white hover:bg-orange-600'
                                }`}
                            disabled={bookingType === 'Tele-Consult' || !selectedSlot}
                        >
                            Confirm Booking <CheckCircle size={20} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientBooking;
