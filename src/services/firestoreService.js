import { db } from "../firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export const createUserProfile = async (userId, email, name) => {
  const userRef = doc(db, "users", userId);
  await setDoc(userRef, {
    uid: userId,
    email: email,
    displayName: name,
    currentDay: 1,
    points: 0,
    completedDays: []
  });
};

export const getUserData = async (userId) => {
  const userRef = doc(db, "users", userId);
  const docSnap = await getDoc(userRef);
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
};

export const updateProgress = async (userId, newDay, earnedPoints) => {
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, {
    currentDay: newDay,
    points: earnedPoints
  });
};