// using native fetch

async function testIssue() {
    try {
        console.log("Attempting to report issue...");
        const response = await fetch('http://localhost:5000/api/issues', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'test@example.com',
                name: 'Test Tester',
                opNumber: 'OP-123',
                hospitalName: 'Test Hospital',
                hospitalLocation: 'Test Loc',
                village: 'Test Village',
                description: 'This is a test issue description.'
            })
        });

        console.log(`Status: ${response.status}`);
        const text = await response.text();
        console.log(`Body: ${text}`);

    } catch (error) {
        console.error("Fetch Error:", error);
    }
}

testIssue();
