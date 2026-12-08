import { cert, getApp, getApps, initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { env } from './env';

function initializeFirebaseApp() {
  if (getApps().length > 0) return getApp();

  if (env.GOOGLE_APPLICATION_CREDENTIALS) {
    // Google Application Default Credentials reads the configured service-account file.
    return initializeApp({ credential: applicationDefault(), projectId: env.FIREBASE_PROJECT_ID });
  }

  if (env.FIREBASE_PROJECT_ID && env.FIREBASE_CLIENT_EMAIL && env.FIREBASE_PRIVATE_KEY) {
    return initializeApp({
      credential: cert({
        projectId: env.FIREBASE_PROJECT_ID,
        clientEmail: env.FIREBASE_CLIENT_EMAIL,
        privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
      })
    });
  }

  if (env.NODE_ENV === 'test') {
    // Tests may run without Firebase if no Firestore integration test is executed.
    throw new Error('Firebase credentials are required for Firebase integration tests.');
  }

  throw new Error(
    'Firebase credentials missing. Configure GOOGLE_APPLICATION_CREDENTIALS or FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY.'
  );
}

const firebaseApp = initializeFirebaseApp();
export const firestore: Firestore = getFirestore(firebaseApp);
