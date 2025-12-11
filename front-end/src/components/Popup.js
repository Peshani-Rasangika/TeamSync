import React from "react";

function Popup({ message, onClose, onConfirm, showConfirm = false }) {
  if (!message) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-80 text-center">
        <p className="text-gray-800 text-lg mb-6 font-medium">{message}</p>
        {showConfirm ? (
          <div className="flex justify-center space-x-4">
            <button
              className="px-4 py-2 rounded-xl border border-gray-400 hover:bg-gray-100 transition"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
              onClick={onConfirm}
            >
              Confirm
            </button>
          </div>
        ) : (
          <button
            className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
            onClick={onClose}
          >
            Ok
          </button>
        )}
      </div>
    </div>
  );
}

export default Popup;
