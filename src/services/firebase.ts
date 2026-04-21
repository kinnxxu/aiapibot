import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import { CONFIG } from '../config/settings';

/**
 * React Native Firebase Service.
 * 
 * IMPORTANT: For Android, place 'google-services.json' in 'android/app/'.
 * For iOS, place 'GoogleService-Info.plist' in 'ios/' via Xcode.
 */

export const firebaseAuth = auth();
export const firebaseFirestore = firestore();
export const firebaseStorage = storage();

// Note: CONFIG.FIREBASE_PROJECT_ID is mainly for your reference here, 
// as RN Firebase config is handled by the native JSON/Plist files.
console.log('Firebase initialized for project:', CONFIG.FIREBASE_PROJECT_ID);
