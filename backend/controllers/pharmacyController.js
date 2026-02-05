const fs = require('fs');
const path = require('path');

const medicinesFile = path.join(__dirname, '../data/medicines.json');

const getMedicines = () => JSON.parse(fs.readFileSync(medicinesFile));

exports.getAllMedicines = (req, res) => {
    try {
        const medicines = getMedicines();
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch inventory" });
    }
};

exports.scanMedicine = (req, res) => {
    const { batchId } = req.body;
    const medicines = getMedicines();

    // Simulate finding via scan
    const found = medicines.find(m => m.batch.toLowerCase() === batchId.toLowerCase());

    if (found) {
        res.json({ success: true, medicine: found });
    } else {
        res.status(404).json({ error: "Batch not found in system" });
    }
};
