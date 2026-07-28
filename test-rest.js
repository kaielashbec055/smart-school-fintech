async function testRest() {
  const url = 'https://firestore.googleapis.com/v1/projects/school-ba3ce/databases/(default)/documents/students';
  console.log('Testing REST API for project "school-ba3ce"...');
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log('REST API Response Status:', res.status);
    console.log('REST API Response Data:', JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('REST API Error:', err);
  }
}
testRest();
