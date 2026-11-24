import serviceAccount from "../serviceAccountKey.json" with { type: "json" };
import { initializeApp, cert } from "firebase-admin";

const app = initializeApp({
  credential: cert(serviceAccount)
});


export default app;