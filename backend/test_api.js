const axios = require('axios');

async function testApi() {
    try {
        console.log('Testing JioSaavn API...');
        const response = await axios.get('https://saavn.me/search/songs?query=Believer');
        console.log('Status:', response.status);
        console.log('Data:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testApi();
