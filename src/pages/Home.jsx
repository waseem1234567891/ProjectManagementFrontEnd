import { useState } from "react";
import Modal from "../components/Modal";
import RegistrationForm from "../components/forms/RegistrationForm";
import LoginForm from "../components/forms/LoginForm";

export default function Home() {
  const [modalType, setModalType] = useState(null); // "register" | "login" | null

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-8">Welcome to Our Website</h1>

      <div className="flex space-x-4">
        <button
          onClick={() => setModalType("register")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          Register
        </button>

        <button
          onClick={() => setModalType("login")}
          className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Login
        </button>
      </div>

      <Modal isOpen={!!modalType} onClose={() => setModalType(null)}>
        {modalType === "register" && (
          <RegistrationForm onSuccess={() => setModalType(null)} />
        )}
        {modalType === "login" && (
          <LoginForm onSuccess={() => setModalType(null)} />
        )}
      </Modal>
    </div>
  );
}
