import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import PDFViewer from "./components/PDFViewer";
import Workspace from "./components/Workspace";

import {
  uploadPDFs,
  askAI,
  deleteDocument,
  getDocuments,
} from "./services/api";

function App() {
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState({});

  const [loading, setLoading] = useState(false);

  // Load documents + saved chat history
  useEffect(() => {
    loadDocuments();

    const savedHistory = localStorage.getItem(
      "eclipse-chat-history"
    );

    if (savedHistory) {
      try {
        setChatHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error(
          "Failed to load chat history:",
          error
        );
      }
    }
  }, []);

  // Save chat history
  useEffect(() => {
    localStorage.setItem(
      "eclipse-chat-history",
      JSON.stringify(chatHistory)
    );
  }, [chatHistory]);

  // Load documents from backend
  const loadDocuments = async () => {
    try {
      const data = await getDocuments();

      const loadedDocuments = data.map((doc) => ({
        name: doc,
        size: 0,
        time: "",
        url: `http://localhost:8000/viewer/${encodeURIComponent(
          doc
        )}`,
      }));

      setDocuments(loadedDocuments);
    } catch (error) {
      console.error(
        "Failed to load documents:",
        error
      );
    }
  };

  // Upload PDFs
  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) {
      return;
    }

    try {
      await uploadPDFs(files);

      // Reload from backend so the frontend and backend
      // always contain the same document list.
      await loadDocuments();
    } catch (error) {
      console.error("Upload failed:", error);

      alert(
        "Upload failed. Please check that the backend is running."
      );
    }

    // Allow selecting the same file again
    event.target.value = "";
  };

  // Delete document
  const removeDocument = async (index) => {
    const doc = documents[index];

    if (!doc) {
      return;
    }

    try {
      await deleteDocument(doc.name);

      setDocuments((prev) =>
        prev.filter((_, i) => i !== index)
      );

      if (selectedDocument?.name === doc.name) {
        setSelectedDocument(null);
        setMessages([]);
      }

      // Remove saved chat history for deleted document
      setChatHistory((prev) => {
        const updated = { ...prev };
        delete updated[doc.name];
        return updated;
      });
    } catch (error) {
      console.error(
        "Failed to delete document:",
        error
      );

      alert(
        "Failed to delete the document."
      );
    }
  };

  // Select document
  const selectDocument = (doc) => {
    setSelectedDocument(doc);

    setMessages(
      chatHistory[doc.name] || []
    );
  };

  // Ask AI
  const askQuestion = async () => {
    if (!question.trim()) {
      return;
    }

    if (!selectedDocument) {
      alert("Please select a document first.");
      return;
    }

    const userQuestion = question.trim();

    setQuestion("");
    setLoading(true);

    const userMessage = {
      role: "user",
      text: userQuestion,
    };

    // Show user message immediately
    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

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
        text:
          data?.answer ||
          "I couldn't generate an answer.",
        sources: data?.sources || [],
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
      console.error(
        "AI request failed:",
        error
      );

      const errorMessage = {
        role: "assistant",
        text:
          "Something went wrong while contacting the AI. Please try again.",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);

      setChatHistory((prev) => ({
        ...prev,
        [selectedDocument.name]: [
          ...(prev[selectedDocument.name] || []),
          errorMessage,
        ],
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#0B0B0E] text-white">
      <div className="flex h-full min-h-0 w-full overflow-hidden">

        {/* LEFT — Documents */}
        <div className="h-full min-h-0 w-[350px] flex-shrink-0 overflow-y-auto">
          <Sidebar
            handleUpload={handleUpload}
            documents={documents}
            removeDocument={removeDocument}
            setSelectedDocument={selectDocument}
            selectedDocument={selectedDocument}
          />
        </div>

        {/* CENTER APPLICATION AREA */}
        <div className="flex h-full min-h-0 min-w-0 flex-1 overflow-hidden">

          {/* PDF VIEWER */}
          <div className="h-full min-h-0 w-[30%] min-w-[360px] flex-shrink-0 overflow-hidden">
            <PDFViewer
              selectedDocument={selectedDocument}
            />
          </div>

          {/* CHAT */}
          <div className="h-full min-h-0 min-w-0 flex-1 overflow-hidden">
            <ChatArea
              messages={messages}
              question={question}
              setQuestion={setQuestion}
              askQuestion={askQuestion}
              loading={loading}
            />
          </div>

          {/* WORKSPACE */}
          <div className="h-full min-h-0 w-[330px] flex-shrink-0 overflow-y-auto border-l border-purple-500/10">
            <Workspace
              selectedDocument={selectedDocument}
            />
          </div>

        </div>
      </div>
    </main>
  );
}

export default App;