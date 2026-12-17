
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const PORT = 3001;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const server = spawn(process.execPath, ['app.js'], {
    env: { ...process.env, PORT: String(PORT), APP_VERSION: '1.0.0' },
    stdio: 'inherit'
});

async function runTests() {
    try {
        // Wait for application startup
        for (let i = 0; i < 30; i++) {
            try {
                await fetch(`${BASE_URL}/health`);
                break;
            } catch {
                await new Promise(resolve => setTimeout(resolve, 200));
            }
        }

        // Test homepage
        const home = await fetch(BASE_URL);
        assert.equal(home.status, 200);
        assert.ok((await home.text()).includes('DevOps End-to-End Project'));
        console.log('PASS: Homepage');

        // Test health endpoint
        const health = await fetch(`${BASE_URL}/health`);
        assert.equal(health.status, 200);
        assert.equal((await health.json()).status, 'UP');
        console.log('PASS: Health endpoint');

        // Test version endpoint
        const version = await fetch(`${BASE_URL}/version`);
        assert.equal(version.status, 200);
        assert.equal((await version.json()).version, '1.0.0');
        console.log('PASS: Version endpoint');

        // Test server information
        const info = await fetch(`${BASE_URL}/info`);
        assert.equal(info.status, 200);
        assert.ok((await info.json()).hostname);
        console.log('PASS: Server information');

        // Test invalid endpoint
        const invalid = await fetch(`${BASE_URL}/invalid`);
        assert.equal(invalid.status, 404);
        console.log('PASS: Invalid endpoint');

        console.log('All tests passed successfully!');
    } catch (error) {
        console.error('TEST FAILED:', error.message);
        process.exitCode = 1;
    } finally {
        server.kill();
    }
}

runTests();
