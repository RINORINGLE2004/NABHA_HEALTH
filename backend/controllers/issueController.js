const fs = require('fs');
const path = require('path');

const issuesFile = path.join(__dirname, '../data/issues.json');

// Ensure file exists
if (!fs.existsSync(issuesFile)) {
    fs.writeFileSync(issuesFile, JSON.stringify([], null, 2));
}

const getIssues = () => {
    try {
        if (!fs.existsSync(issuesFile)) return [];
        const data = fs.readFileSync(issuesFile, 'utf8');
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.error("Error reading issues.json", err);
        return [];
    }
};

exports.createIssue = (req, res) => {
    try {
        const { email, name, opNumber, hospitalName, hospitalLocation, village, description } = req.body;

        if (!email || !name || !description) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const issues = getIssues();
        const newIssue = {
            id: Date.now(),
            email,
            name,
            opNumber,
            hospitalName,
            hospitalLocation,
            village,
            description,
            status: 'Pending', // Pending, Resolved
            date: new Date().toISOString()
        };

        issues.push(newIssue);
        fs.writeFileSync(issuesFile, JSON.stringify(issues, null, 2));

        res.json({ success: true, message: "Issue reported successfully", issue: newIssue });
    } catch (error) {
        console.error("Error saving issue:", error);
        res.status(500).json({ error: "Failed to save issue" });
    }
};

exports.getAllIssues = (req, res) => {
    res.json(getIssues());
};
