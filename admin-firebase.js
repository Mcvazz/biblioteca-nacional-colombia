
import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const DEPARTAMENTOS = [
  "Academia",
  "Defensa",
  "Economía",
  "Diplomacia",
  "Archivo Nacional",
  "Gobierno"
];

async function publicarDocumento(datos) {
  const usuario = auth.currentUser;

  if (!usuario) {
    throw new Error("Debes iniciar sesión.");
  }

  if (!datos.title?.trim() || !datos.content?.trim()) {
    throw new Error("El título y el contenido son obligatorios.");
  }

  if (!DEPARTAMENTOS.includes(datos.department)) {
    throw new Error("Departamento no válido.");
  }

  if (!["borrador", "publicado"].includes(datos.estado)) {
    throw new Error("Estado no válido.");
  }

  const referencia = await addDoc(collection(db, "documentos"), {
    title: datos.title.trim(),
    department: datos.department,
    description: (datos.description || "").trim(),
    content: datos.content.trim(),
    author: usuario.displayName || usuario.email,
    estado: datos.estado,
    createdBy: usuario.uid,
    createdAt: serverTimestamp()
  });

  return referencia.id;
}

async function consultarDocumentosGabinete() {
  const usuario = auth.currentUser;

  if (!usuario) {
    throw new Error("Debes iniciar sesión.");
  }

  const referencia = query(
    collection(db, "documentos"),
    where("createdBy", "==", usuario.uid)
  );

  const resultado = await getDocs(referencia);

  return resultado.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

window.BNC = {
  publicarDocumento,
  consultarDocumentosGabinete
};
