const fs = require('fs');
const path = require('path');

const doctorsFile = path.join(__dirname, '../data/doctors.json');
const appointmentsFile = path.join(__dirname, '../data/appointments.json');

const getDoctors = () => {
    if (!fs.existsSync(doctorsFile)) return [];
    return JSON.parse(fs.readFileSync(doctorsFile));
};

const getAppointments = () => {
    if (!fs.existsSync(appointmentsFile)) return [];
    return JSON.parse(fs.readFileSync(appointmentsFile));
};

exports.getAllDoctors = (req, res) => {
    try {
        const doctors = getDoctors();
        res.json(doctors);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch doctors" });
    }
};

exports.bookAppointment = (req, res) => {
    const { doctorId, patientName, date, time, type } = req.body;

    if (!doctorId || !patientName || !date || !time) {
        return res.status(400).json({ error: "Missing booking details" });
    }

    const appointments = getAppointments();
    const newAppointment = {
        id: Date.now(),
        doctorId,
        patientName,
        date,
        time,
        type: type || 'In-Person',
        status: 'Confirmed'
    };

    appointments.push(newAppointment);
    fs.writeFileSync(appointmentsFile, JSON.stringify(appointments, null, 2));

    res.json({ success: true, booking: newAppointment });
};
