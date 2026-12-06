
import { db } from "./firebase.js";

import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const container = document.getElementById("publicDocuments");

async function loadPublicDocuments() {
  if (!container) return;

  container.textContent = "Consultando archivo nacional...";

  try {
    const documentsQuery = query(
      collection(db, "documentos"),
      where("estado", "==", "publicado")
    );

    const snapshot = await getDocs(documentsQuery);

    container.replaceChildren();

    if (snapshot.empty) {
      container.textContent =
        "Todavía no hay publicaciones disponibles.";
      return;
    }

    snapshot.forEach(documentSnapshot => {
      const doc = documentSnapshot.data();

      const article = document.createElement("article");
      article.style.cssText = `
        background:linear-gradient(145deg,#112943,#091729);
        border:1px solid #e2bd7050;
        border-radius:9px;
        padding:22px;
      `;

      const department = document.createElement("small");
      department.style.color = "#69d9ed";
      department.textContent = doc.department || "Archivo nacional";

      const title = document.createElement("h3");
      title.style.cssText = "color:#e2bd70;margin:10px 0;";
      title.textContent = doc.title || "Documento sin título";

      const description = document.createElement("p");
      description.style.cssText = "color:#aabbd0;font-size:13px;";
      description.textContent = doc.description || "";

      const details = document.createElement("details");

      const summary = document.createElement("summary");
      summary.style.cssText = "color:#69d9ed;cursor:pointer;";
      summary.textContent = "LEER DOCUMENTO";

      const content = document.createElement("div");
      content.style.cssText = `
        color:#edf4ff;
        white-space:pre-wrap;
        overflow-wrap:anywhere;
        font-size:13px;
        line-height:1.8;
        margin-top:15px;
      `;
      content.textContent = doc.content || "";

      const author = document.createElement("small");
      author.style.cssText =
        "display:block;color:#8295ad;margin-top:15px;";
      author.textContent = "Publicado por: " + (doc.author || "Gobierno colombiano");

      details.append(summary, content);
      article.append(department, title, description, details, author);
      container.appendChild(article);
    });

  } catch (error) {
    console.error(error);
    container.textContent =
      "No fue posible consultar el archivo. Inténtalo más tarde.";
  }
}

window.loadPublicDocuments = loadPublicDocuments;

loadPublicDocuments();
