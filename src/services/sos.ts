import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

export const triggerSOS = async (
  userId: string,
  location: { lat: number; lng: number }
) => {
  await addDoc(collection(db, "incidents"), {
    userId,
    location,
    time: Date.now(),
    status: "active",
  });
};
