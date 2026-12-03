const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const serviceAccount = require('./serviceAccountKey.json');

initializeApp({
  credential: cert(serviceAccount),
});

const auth = getAuth();
const targetEmail = 'admin@padregarcia.gov.ph';

(async () => {
  const user = await auth.getUserByEmail(targetEmail);
  await auth.setCustomUserClaims(user.uid, {
    ...(user.customClaims || {}),
    admin: true,
  });
  const updated = await auth.getUser(user.uid);
  console.log('Success! Updated claims for', updated.email, ':', updated.customClaims);
  process.exit(0);
})().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});