import React, { useEffect, useState } from "react";
import { db } from "../firebase"; // adjust if needed
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useToast } from "../context/ToastContext";

const Messages = () => {
  const { showToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgData);
    });
    return () => unsubscribe();
  }, []);

  // 🗑 Delete message
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this message?");
    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      await deleteDoc(doc(db, "messages", id));
      showToast("Message deleted successfully","success");
    } catch (error) {
      console.error("Error deleting message: ", error);
      showToast("Failed to delete message", "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-4 bg-dark message_container text-white">
      <h2 className="text-2xl font-bold mb-4 text-center">📩 Messages</h2>

      {messages.length === 0 ? (
        <div className="text-center text-gray-500">No messages yet.</div>
      ) : (
        <div className="overflow-x-auto">
<table className="table table-dark table-striped">
  <thead>
    <tr>
      <th>#</th>
      <th>Name</th>
      <th>Email</th>
      <th>Phone</th>
      <th>Message</th>
      <th>Date</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {messages.map((msg, index) => (
      <tr key={msg.id}>
        <td>{index + 1}</td>
        <td>{msg.name}</td>
        <td>{msg.email}</td>
        <td>{msg.phone}</td>
        <td>{msg.message}</td>
        <td className="text-sm">
          {msg.createdAt?.toDate
            ? msg.createdAt.toDate().toLocaleString()
            : "-"}
        </td>
        <td>
          <button
            className="btn btn-danger btn-sm"
            onClick={() => handleDelete(msg.id)}
            disabled={deletingId === msg.id}
          >
            {deletingId === msg.id ? "Deleting..." : "Delete"}
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

        </div>
      )}
    </div>
  );
};

export default Messages;
