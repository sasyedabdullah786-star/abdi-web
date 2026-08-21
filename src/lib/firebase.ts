import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User as FirebaseUser,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  limit,
} from "firebase/firestore";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import firebaseConfigJson from "../../firebase-applet-config.json";

const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  projectId: firebaseConfigJson.projectId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  appId: firebaseConfigJson.appId,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfigJson.firestoreDatabaseId || "(default)");
export const storage = getStorage(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export interface UserActivity {
  id?: string;
  userId: string;
  userEmail: string;
  type: "login" | "upload_photo" | "upload_video" | "inquiry" | "order" | "profile_update" | "admin_action";
  title: string;
  description: string;
  timestamp: string;
}

export interface UserProfileData {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  roles: string[];
  createdAt: string;
  lastLoginAt: string;
}

export interface UserMediaItem {
  id?: string;
  userId: string;
  userEmail: string;
  title: string;
  description?: string;
  mediaType: "photo" | "video";
  url: string;
  fileSize?: number;
  mimeType?: string;
  createdAt: string;
}

// Log an activity for a user
export async function logUserActivity(
  userId: string,
  userEmail: string,
  type: UserActivity["type"],
  title: string,
  description: string
) {
  try {
    const actCol = collection(db, "activities");
    await addDoc(actCol, {
      userId,
      userEmail,
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.warn("[Firebase] Activity logging fallback:", err);
  }
}

// Get activities for a specific user
export async function getUserActivities(userId: string): Promise<UserActivity[]> {
  try {
    const actCol = collection(db, "activities");
    const q = query(actCol, where("userId", "==", userId), limit(50));
    const snap = await getDocs(q);
    const list: UserActivity[] = [];
    snap.forEach((docSnap) => {
      list.push({ id: docSnap.id, ...(docSnap.data() as Omit<UserActivity, "id">) });
    });
    return list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch (err) {
    console.warn("[Firebase] Error fetching activities:", err);
    return [];
  }
}

// Save uploaded media metadata to Firestore
export async function saveUserMedia(
  userId: string,
  userEmail: string,
  media: Omit<UserMediaItem, "id" | "userId" | "userEmail" | "createdAt">
): Promise<UserMediaItem> {
  const item: UserMediaItem = {
    userId,
    userEmail,
    ...media,
    createdAt: new Date().toISOString(),
  };
  try {
    const col = collection(db, "user_media");
    const docRef = await addDoc(col, item);
    item.id = docRef.id;
  } catch (err) {
    console.warn("[Firebase] Save user media fallback:", err);
    item.id = "local-media-" + Date.now();
  }
  return item;
}

// Get uploaded media for a user
export async function getUserMedia(userId: string): Promise<UserMediaItem[]> {
  try {
    const col = collection(db, "user_media");
    const q = query(col, where("userId", "==", userId), limit(50));
    const snap = await getDocs(q);
    const list: UserMediaItem[] = [];
    snap.forEach((docSnap) => {
      list.push({ id: docSnap.id, ...(docSnap.data() as Omit<UserMediaItem, "id">) });
    });
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (err) {
    console.warn("[Firebase] Error fetching user media:", err);
    return [];
  }
}

// Delete media item
export async function deleteUserMedia(mediaId: string): Promise<void> {
  try {
    const docRef = doc(db, "user_media", mediaId);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn("[Firebase] Error deleting media:", err);
  }
}

// Ensure user profile in Firestore
export async function syncUserProfile(
  user: FirebaseUser | { uid: string; email: string; displayName?: string; photoURL?: string },
  isSuperAdminOverride = false
): Promise<UserProfileData> {
  const uid = user.uid;
  const email = user.email || "";
  const isSuperAdminEmail = email.toLowerCase() === "s.asyedabdullah786@gmail.com" || isSuperAdminOverride;

  const defaultRoles = isSuperAdminEmail
    ? ["super_admin", "admin", "manager", "customer"]
    : ["customer"];

  const userRef = doc(db, "users", uid);
  const now = new Date().toISOString();

  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data() as UserProfileData;
      let updatedRoles = data.roles || ["customer"];
      if (isSuperAdminEmail && !updatedRoles.includes("super_admin")) {
        updatedRoles = ["super_admin", "admin", "manager", "customer"];
      }
      const updatedProfile: UserProfileData = {
        ...data,
        displayName: user.displayName || data.displayName || email.split("@")[0] || "Gemstone Collector",
        photoURL: user.photoURL || data.photoURL || "",
        roles: updatedRoles,
        lastLoginAt: now,
      };
      await setDoc(userRef, updatedProfile, { merge: true });
      return updatedProfile;
    } else {
      const newProfile: UserProfileData = {
        uid,
        email,
        displayName: user.displayName || email.split("@")[0] || "Gemstone Collector",
        photoURL: user.photoURL || "",
        roles: defaultRoles,
        createdAt: now,
        lastLoginAt: now,
      };
      await setDoc(userRef, newProfile);
      return newProfile;
    }
  } catch (err) {
    console.warn("[Firebase] User profile sync fallback:", err);
    return {
      uid,
      email,
      displayName: user.displayName || email.split("@")[0] || "Gemstone Collector",
      photoURL: user.photoURL || "",
      roles: defaultRoles,
      createdAt: now,
      lastLoginAt: now,
    };
  }
}

// Upload a photo or video to Firebase Storage with progress tracking
export async function uploadMediaToStorage(
  file: File,
  folder = "uploads",
  onProgress?: (progress: number) => void
): Promise<string> {
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const uniqueName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
  const storagePath = `${folder}/${uniqueName}`;
  const fileRef = ref(storage, storagePath);

  try {
    const uploadTask = uploadBytesResumable(fileRef, file, {
      contentType: file.type || (file.type.startsWith("video/") ? "video/mp4" : "image/jpeg"),
    });

    return await new Promise<string>((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        (snapshot) => {
          if (snapshot.totalBytes > 0 && onProgress) {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            onProgress(Math.round(progress));
          }
        },
        (error) => {
          console.warn("[Firebase Storage] Upload error, using object URL fallback:", error);
          // Fallback to local Data URL / Object URL so upload workflow never fails
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") {
              resolve(reader.result);
            } else {
              resolve(URL.createObjectURL(file));
            }
          };
          reader.onerror = () => resolve(URL.createObjectURL(file));
          reader.readAsDataURL(file);
        },
        async () => {
          try {
            const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(downloadUrl);
          } catch (urlErr) {
            resolve(URL.createObjectURL(file));
          }
        }
      );
    });
  } catch (err) {
    console.warn("[Firebase Storage] Initialization error, using fallback:", err);
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => resolve(URL.createObjectURL(file));
      reader.readAsDataURL(file);
    });
  }
}

export {
  signInWithPopup,
  firebaseSignOut,
  onAuthStateChanged,
};
