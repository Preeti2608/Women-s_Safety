import { db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

export const saveUserProfile = async (uid: string, data: any) => {
  await setDoc(doc(db, "users", uid), data);
};
