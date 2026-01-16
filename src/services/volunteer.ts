import { db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

export const registerVolunteer = async (uid: string, data: any) => {
  await setDoc(doc(db, "volunteers", uid), {
    ...data,
    available: true,
  });
};
