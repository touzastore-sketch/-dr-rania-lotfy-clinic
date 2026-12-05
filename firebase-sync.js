/* ============================================================
   DR. RANIA LOTFI / LOTFY — Firebase Firestore Cloud Sync
   Paste your Firebase Web App config below from:
   Firebase Console -> Project Settings -> General -> Your apps (Web)
   ============================================================ */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDwzfwDBT0YUyiXMqeEa7eListAXtkP9tY",
  projectId: "drrania-c8c71"
};

function isFirebaseEnabled() {
  return Boolean(FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.apiKey);
}

function firestoreBaseUrl() {
  return `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents`;
}

async function fetchCMSFromFirebase() {
  if (!isFirebaseEnabled()) return null;
  try {
    const res = await fetch(
      `${firestoreBaseUrl()}/clinic/cms?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`
    );
    if (!res.ok) return null;
    const doc = await res.json();
    const rawJson = doc?.fields?.payload?.stringValue;
    if (!rawJson) return null;
    return JSON.parse(rawJson);
  } catch (e) {
    return null;
  }
}

async function saveCMSToFirebase(cmsData) {
  if (!isFirebaseEnabled()) return false;
  try {
    const res = await fetch(
      `${firestoreBaseUrl()}/clinic/cms?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: {
            payload: { stringValue: JSON.stringify(cmsData) },
            updatedAt: { stringValue: new Date().toISOString() }
          }
        })
      }
    );
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function addBookingToFirebase(entry) {
  if (!isFirebaseEnabled()) return false;
  const id = entry.id || "bk-" + Date.now();
  try {
    const res = await fetch(
      `${firestoreBaseUrl()}/bookings/${encodeURIComponent(id)}?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: {
            id: { stringValue: id },
            name: { stringValue: String(entry.name || "") },
            phone: { stringValue: String(entry.phone || "") },
            treatment: { stringValue: String(entry.treatment || "") },
            date: { stringValue: String(entry.date || "") },
            notes: { stringValue: String(entry.notes || "") },
            status: { stringValue: String(entry.status || "new") },
            createdAt: { stringValue: String(entry.createdAt || new Date().toISOString()) }
          }
        })
      }
    );
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function fetchBookingsFromFirebase() {
  if (!isFirebaseEnabled()) return null;
  try {
    const res = await fetch(
      `${firestoreBaseUrl()}/bookings?pageSize=100&key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const docs = data.documents || [];
    const list = docs.map((d) => {
      const f = d.fields || {};
      return {
        id: f.id?.stringValue || d.name.split("/").pop(),
        name: f.name?.stringValue || "",
        phone: f.phone?.stringValue || "",
        treatment: f.treatment?.stringValue || "",
        date: f.date?.stringValue || "",
        notes: f.notes?.stringValue || "",
        status: f.status?.stringValue || "new",
        createdAt: f.createdAt?.stringValue || new Date().toISOString()
      };
    });
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return list;
  } catch (e) {
    return null;
  }
}

async function updateBookingStatusInFirebase(id, status) {
  if (!isFirebaseEnabled()) return false;
  try {
    const res = await fetch(
      `${firestoreBaseUrl()}/bookings/${encodeURIComponent(id)}?updateMask.fieldPaths=status&key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: {
            status: { stringValue: status }
          }
        })
      }
    );
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function deleteBookingInFirebase(id) {
  if (!isFirebaseEnabled()) return false;
  try {
    const res = await fetch(
      `${firestoreBaseUrl()}/bookings/${encodeURIComponent(id)}?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`,
      { method: "DELETE" }
    );
    return res.ok;
  } catch (e) {
    return false;
  }
}
