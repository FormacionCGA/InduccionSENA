import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const ADMIN_EMAIL = 'formacioncga2025@gmail.com';

export const FICHA_VALIDATION = {
  codePattern: /^[a-zA-Z0-9_\-]+$/,
  codeMin: 3,
  codeMax: 20,
  programMin: 2,
  programMax: 140,
  envMin: 2,
  envMax: 100,
  instructorMin: 2,
  instructorMax: 80,
  shifts: ['Diurna', 'Nocturna', 'Mixta', 'Fin de semana'] as const
};

export type FichaShift = (typeof FICHA_VALIDATION.shifts)[number];
export type FichaStatus = 'activa' | 'archivada';

export const ATTEMPT_VALIDATION = {
  attemptIdPattern: /^[a-zA-Z0-9_\-]+$/,
  documentPattern: /^[a-zA-Z0-9.\-]+$/,
  nameMin: 2,
  nameMax: 100,
  docMin: 4,
  docMax: 25,
  badgeIds: ['identidad', 'derechos', 'convivencia', 'productiva'] as const
};

export type AttemptBadgeId = (typeof ATTEMPT_VALIDATION.badgeIds)[number];

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write'
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email
        })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User
};
