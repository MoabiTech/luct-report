const https = require('https');

const url = 'https://luct-report-gxpr-pjx61zfvj-moabitechs-projects.vercel.app/api/reports';

https.get(url, (res) => {
  let data = '';

  console.log('Status Code:', res.statusCode);

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log('Response Body:', data);
  });

}).on('error', (err) => {
  console.error('Error:', err.message);
});
