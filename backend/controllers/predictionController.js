exports.analyzeSymptoms = (req, res) => {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.length === 0) {
        return res.status(400).json({ error: "No symptoms provided" });
    }

    let risk = "Low";
    let disease = "General Viral Infection";
    let confidence = 70;
    let consultationChance = 30; // Percentage
    let transport = "Private Vehicle / Public Transport"; // Default
    let recommendation = "Rest and Hydration";

    // 1. Logic Engine for Disease & Risk
    if (symptoms.includes("Chest Pain") || symptoms.includes("Breathlessness")) {
        risk = "Critical"; // Emergency
        disease = "Cardiac Issue / Severe Respiratory Distress";
        confidence = 95;
        consultationChance = 100;
        transport = "Ambulance (108) - Immediate";
        recommendation = "Do NOT delay. Head to the nearest Trauma Center immediately.";
    }
    else if (symptoms.includes("Fever") && symptoms.includes("Rash") && symptoms.includes("Joint Pain")) {
        risk = "High";
        disease = "Dengue / Chikungunya";
        confidence = 90;
        consultationChance = 90;
        transport = "Private Vehicle (Avoid Public Transport)";
        recommendation = "Visit a doctor for blood tests (platelet count). Stay hydrated.";
    }
    else if (symptoms.includes("Fever") && symptoms.includes("Cough") && symptoms.includes("Fatigue")) {
        risk = "Medium";
        disease = "Viral Fever / Influenza";
        confidence = 85;
        consultationChance = 60;
        recommendation = "Monitor temperature. Visit clinic if fever persists > 3 days.";
    }
    else if (symptoms.includes("Stomach Pain") || symptoms.includes("Diarrhea")) {
        risk = "Medium";
        disease = "Gastroenteritis / Food Poisoning";
        confidence = 80;
        consultationChance = 75;
        recommendation = "ORS intake is crucial. Consult doctor if dehydration occurs.";
    }

    // 2. Volunteer Doctors (Mocked or Filtered)
    // Ideally fetch from DB, here we assume active volunteers
    const volunteerDoctors = [
        { name: "Dr. Aman Singh", specialty: "General Physician", location: "Rampur PHC", status: "Available", phone: "+91-98765-43210" },
        { name: "Dr. Priya Kaur", specialty: "Community Health", location: "Nabha Civil Hospital", status: "On Call", phone: "+91-98765-12345" }
    ];

    res.json({
        disease,
        risk,
        confidence,
        consultationChance,
        transport,
        recommendation,
        volunteers: risk === 'Critical' || risk === 'High' ? volunteerDoctors : []
    });
};

exports.getRecentReports = (req, res) => {
    // Generate dynamic mock reports
    const names = ["Jagdish P.", "Manpreet K.", "Gurdeep S.", "Sukhwinder R.", "Harman B.", "Rajinder K."];
    const villages = ["Rampur", "Kishanpur", "Sohana", "Banur", "Zirakpur", "Mohali"];
    const issues = [
        { symptom: "Fever (ਬੁਖਾਰ)", severity: "High" },
        { symptom: "Cough (ਖਾਂਸੀ)", severity: "Medium" },
        { symptom: "Skin Rash (ਧੱਫੜ)", severity: "Low" },
        { symptom: "Breathing Issue", severity: "Critical" }
    ];

    const reports = Array.from({ length: 5 }).map((_, i) => {
        const randomIssue = issues[Math.floor(Math.random() * issues.length)];
        return {
            id: i + Date.now(),
            name: names[Math.floor(Math.random() * names.length)],
            village: villages[Math.floor(Math.random() * villages.length)],
            symptom: randomIssue.symptom,
            severity: randomIssue.severity,
            time: `${Math.floor(Math.random() * 10) + 1} mins ago`
        };
    });

    res.json(reports);
};
