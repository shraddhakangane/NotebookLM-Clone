import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 120000,
});

// --------------------------------------------------
// Upload PDFs
// --------------------------------------------------

export const uploadPDFs = async (files) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await api.post(
    "/upload/",
    formData
  );

  return response.data;
};

// --------------------------------------------------
// Ask AI
// --------------------------------------------------

export const askAI = async (
  question,
  filename
) => {
  const response = await api.post(
    "/chat/",
    {
      question,
      filename,
    }
  );

  return response.data;
};

// --------------------------------------------------
// Delete document
// --------------------------------------------------

export const deleteDocument = async (
  filename
) => {
  const response = await api.delete(
    `/documents/${encodeURIComponent(filename)}`
  );

  return response.data;
};

// --------------------------------------------------
// Get documents
// --------------------------------------------------

export const getDocuments = async () => {
  const response = await api.get(
    "/documents/"
  );

  return response.data;
};

// --------------------------------------------------
// Generate summary
// --------------------------------------------------

export const generateSummary = async (
  filename
) => {
  const response = await api.post(
    "/summary/",
    {
      filename,
    }
  );

  return response.data;
};

export default api;