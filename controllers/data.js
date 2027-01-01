const fs = require('fs');

// file nahi hai to khali list
function readData(file) {
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeData(file, data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// super admin, rector aur student sab ek sath
function allAccounts() {
    return [
        ...readData('./user.json'),
        ...readData('./rector.json'),
        ...readData('./student.json')
    ];
}

module.exports = { readData, writeData, allAccounts };
