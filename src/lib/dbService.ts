import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  query, 
  where, 
  onSnapshot,
  getDocFromServer
} from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { db, auth } from './firebase';
import { SocialAccount, PostDraft, RealtimeAlert } from '../types';
import { INITIAL_ACCOUNTS, INITIAL_POSTS, INITIAL_ALERTS } from '../mockData';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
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
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error info: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Google PopUp login integration
export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    if (result.user) {
      await seedUserDataIfEmpty(result.user.uid);
    }
    return result.user;
  } catch (error) {
    console.error('Google Auth Failed: ', error);
    throw error;
  }
}

// LogOut user
export async function logoutUser() {
  await signOut(auth);
}

// Test connection strictly at start as requested by guidelines
export async function testFirestoreConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firestore client is currently offline or unconfigured.");
    }
  }
}

// Seeding standard workspace if empty on first signup login
export async function seedUserDataIfEmpty(userId: string) {
  try {
    const accountsPath = 'accounts';
    const q = query(collection(db, accountsPath), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      // Seed accounts
      for (const acc of INITIAL_ACCOUNTS) {
        const id = `acc-live-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        await setDoc(doc(db, accountsPath, id), {
          ...acc,
          id,
          userId
        });
      }
      
      // Seed posts
      const postsPath = 'posts';
      for (const p of INITIAL_POSTS) {
        const id = `post-live-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        await setDoc(doc(db, postsPath, id), {
          ...p,
          id,
          userId
        });
      }

      // Seed alerts
      const alertsPath = 'alerts';
      for (const a of INITIAL_ALERTS) {
        const id = `alert-live-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        await setDoc(doc(db, alertsPath, id), {
          ...a,
          id,
          userId
        });
      }
    }
  } catch (err) {
    console.error('Seeding error: ', err);
  }
}

// Real-time subscribers
export function subscribeToAccounts(userId: string, callback: (accounts: SocialAccount[]) => void) {
  const path = 'accounts';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(q, (snapshot) => {
    const items: SocialAccount[] = [];
    snapshot.forEach((doc) => {
      items.push(doc.data() as SocialAccount);
    });
    callback(items);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
}

export function subscribeToPosts(userId: string, callback: (posts: PostDraft[]) => void) {
  const path = 'posts';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(q, (snapshot) => {
    const items: PostDraft[] = [];
    snapshot.forEach((doc) => {
      items.push(doc.data() as PostDraft);
    });
    callback(items);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
}

export function subscribeToAlerts(userId: string, callback: (alerts: RealtimeAlert[]) => void) {
  const path = 'alerts';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(q, (snapshot) => {
    const items: RealtimeAlert[] = [];
    snapshot.forEach((doc) => {
      items.push(doc.data() as RealtimeAlert);
    });
    callback(items);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
}

// Account writers
export async function addSocialAccount(userId: string, account: Omit<SocialAccount, 'userId'>) {
  const path = `accounts/${account.id}`;
  try {
    await setDoc(doc(db, 'accounts', account.id), {
      ...account,
      userId
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeSocialAccount(accountId: string) {
  const path = `accounts/${accountId}`;
  try {
    await deleteDoc(doc(db, 'accounts', accountId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateSocialGroup(accountId: string, groupName: string) {
  const path = `accounts/${accountId}`;
  try {
    await setDoc(doc(db, 'accounts', accountId), { channelGroup: groupName }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// Post writers
export async function addPostDraft(userId: string, post: Omit<PostDraft, 'userId'>) {
  const path = `posts/${post.id}`;
  try {
    await setDoc(doc(db, 'posts', post.id), {
      ...post,
      userId
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removePostDraft(postId: string) {
  const path = `posts/${postId}`;
  try {
    await deleteDoc(doc(db, 'posts', postId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function addRealtimeAlert(userId: string, alert: Omit<RealtimeAlert, 'userId'>) {
  const path = `alerts/${alert.id}`;
  try {
    await setDoc(doc(db, 'alerts', alert.id), {
      ...alert,
      userId
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateAlertRead(alertId: string, read: boolean) {
  const path = `alerts/${alertId}`;
  try {
    await setDoc(doc(db, 'alerts', alertId), { read }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function clearAllUserAlerts(userId: string, alertIds: string[]) {
  try {
    for (const id of alertIds) {
      await deleteDoc(doc(db, 'alerts', id));
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'alerts');
  }
}
