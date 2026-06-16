const base = 'http://localhost:3000/api';
const email = 'testuser_start2@demo.com';
const password = 'password123';

async function run() {
    try {
        const register = await fetch(`${base}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Mock User', email, password }),
        });
        console.log('register', register.status);
        console.log(await register.text());
    } catch (err) {
        console.error('register failed', err);
    }

    try {
        const otpRes = await fetch(`${base}/auth/dev-otp?email=${encodeURIComponent(email)}`);
        console.log('otp', otpRes.status);
        const otpData = await otpRes.json();
        console.log(otpData);

        const verify = await fetch(`${base}/auth/verify-register-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp: otpData.data.otp }),
        });
        console.log('verify', verify.status);
        const verifyData = await verify.json();
        console.log(verifyData);

        const token = verifyData.data.token;
        const fd = new FormData();
        fd.append('jobTitle', 'Frontend Engineer');
        fd.append('experienceLevel', 'Mid');
        fd.append('jobDescription', 'Build web apps.');

        const interview = await fetch(`${base}/interviews/start`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: fd,
        });
        console.log('interview', interview.status);
        console.log(await interview.text());
    } catch (err) {
        console.error('interview failed', err);
    }
}

run().catch((err) => console.error('run failed', err));
