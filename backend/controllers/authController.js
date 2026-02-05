const fs = require('fs');
const path = require('path');

const usersFile = path.join(__dirname, '../data/users.json');

// Helper to read users
const getUsers = () => {
    if (!fs.existsSync(usersFile)) return [];
    const data = fs.readFileSync(usersFile);
    return JSON.parse(data);
};

// Helper to write users
const saveUsers = (users) => {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

exports.signup = (req, res) => {
    const { name, email, password, role = 'patient' } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ error: "User already exists" });
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password, // In real app, hash this!
        role
    };

    users.push(newUser);
    saveUsers(users);

    res.status(201).json({ success: true, user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role } });
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    const users = getUsers();

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
    }

    res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
};
