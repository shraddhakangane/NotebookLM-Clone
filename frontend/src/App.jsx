import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import PDFViewer from "./components/PDFViewer";

import {
  uploadPDFs,
  askAI,
  deleteDocument,
  getDocuments,
} from "./services/api";
import Workspace from "./components/Workspace";

function App() {
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDocuments();

    const savedHistory = localStorage.getItem(
      "eclipse-chat-history"
    );

    if (savedHistory) {
      setChatHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "eclipse-chat-history",
      JSON.stringify(chatHistory)
    );
  }, [chatHistory]);

  const loadDocuments = async () => {
    try {
      const data = await getDocuments();

      const loadedDocuments = data.map((doc) => ({
  name: doc,
  size: 0,
  time: "",
  url: `http://localhost:8000/viewer/${doc}`,
}));

      setDocuments(loadedDocuments);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files);

    if (files.length === 0) return;

    try {
      await uploadPDFs(files);

      const uploaded = files.map((file) => ({
        name: file.name,
        size: file.size,
        time: new Date().toLocaleTimeString(),
        url: URL.createObjectURL(file),
      }));

      setDocuments((prev) => [...prev, ...uploaded]);
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    }
  };

  const removeDocument = async (index) => {
    const doc = documents[index];

    try {
      await deleteDocument(doc.name);

      setDocuments((prev) =>
        prev.filter((_, i) => i !== index)
      );

      if (selectedDocument?.name === doc.name) {
        setSelectedDocument(null);
        setMessages([]);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to delete the document.");
    }
  };

  const selectDocument = (doc) => {
    console.log("Selected document:", doc);

    setSelectedDocument(doc);

    setMessages(chatHistory[doc.name] || []);
};

  const askQuestion = async () => {
    if (!question.trim()) return;

    if (!selectedDocument) {
      alert("Please select a document.");
      return;
    }

    const userQuestion = question;

    setQuestion("");
    setLoading(true);

    const userMessage = {
      role: "user",
      text: userQuestion,
    };

    setMessages((prev) => [...prev, userMessage]);

    setChatHistory((prev) => ({
      ...prev,
      [selectedDocument.name]: [
        ...(prev[selectedDocument.name] || []),
        userMessage,
      ],
    }));

    try {
      const data = await askAI(
        userQuestion,
        selectedDocument.name
      );

      const assistantMessage = {
        role: "assistant",
        text: data.answer,
        sources: data.sources || [],
      };

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ]);

      setChatHistory((prev) => ({
        ...prev,
        [selectedDocument.name]: [
          ...(prev[selectedDocument.name] || []),
          assistantMessage,
        ],
      }));
    } catch (error) {
      console.error(error);

      const errorMessage = {
        role: "assistant",
        text: "Something went wrong while contacting the AI.",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0f1117] text-white">
      <Sidebar
  handleUpload={handleUpload}
  documents={documents}
  removeDocument={removeDocument}
  setSelectedDocument={selectDocument}
  selectedDocument={selectedDocument}
/>

      <div className="flex flex-1 overflow-hidden">
    <PDFViewer selectedDocument={selectedDocument} />

    <ChatArea
        messages={messages}
        question={question}
        setQuestion={setQuestion}
        askQuestion={askQuestion}
        loading={loading}
    />

    <Workspace
        selectedDocument={selectedDocument}
    />
</div>
    </div>
  );
}

export default App;