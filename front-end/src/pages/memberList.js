import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import Popup from "../components/Popup";

function MemberList() {
  const [search, setSearch] = useState("");
  const [members, setMembers] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [deleteMemberId, setDeleteMemberId] = useState(null);
  const [isConfirmPopup, setIsConfirmPopup] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  // Delete Member
  const handleDelete = (id) => {
    setDeleteMemberId(id);
    setPopupMessage("Are you sure you want to delete this member?");
    setIsConfirmPopup(true);
    setShowPopup(true);
  };

  // Confirm Delete Member
  const confirmDelete = async () => {
    try {
      const response = await fetch(
        "http://localhost/teamsync/back-end/api/members.php",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({ id: deleteMemberId }).toString(),
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        setMembers(members.filter((m) => m.id !== deleteMemberId));
        setPopupMessage("Member deleted successfully.");
      } else {
        setPopupMessage("Error: " + result.message);
      }

      setDeleteMemberId(null);
      setIsConfirmPopup(false);
      setShowPopup(true);
    } catch (error) {
      console.error("Error deleting member:", error);
      setPopupMessage("Error deleting member.");
      setIsConfirmPopup(false);
      setShowPopup(true);
    }
  };

  // Fetch Members
  useEffect(() => {
    fetch("http://localhost/teamsync/back-end/api/members.php")
      .then((response) => response.json())
      .then((data) => {
        if (data.status === "success") {
          setMembers(data.members);
        } else {
          setMembers([]);
        }
      })
      .catch((error) => console.error("Error fetching members:", error));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 lg:px-32">
      {/* Page Title */}
      <h1 className="text-3xl font-semibold mb-10 text-center text-gray-800">
        Member List
      </h1>

      {/* Main Container */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        {/* Search Bar */}
        <div className="relative w-full sm:w-2/3">
          <FaSearch className="absolute top-3 left-4 text-gray-500" />
          <input
            type="text"
            className="w-full border border-gray-300 pl-10 pr-4 py-2 rounded-3xl focus:ring-2 focus:ring-blue-400 focus:outline-none"
            placeholder="search by Last Name"
            value={search}
            onChange={handleChange}
          />
        </div>

        {/* Add New Member */}
        <button
          className="px-5 py-2 bg-blue-600 text-white font-medium rounded-md shadow-md hover:bg-blue-700 transition"
          onClick={() => navigate("/add")}
        >
          Add New Member
        </button>
      </div>

      {/* Entered Member List */}
      <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg shadow-md">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left">
              <th className="p-3 border-b border-gray-300">First Name</th>
              <th className="p-3 border-b border-gray-300">Last Name</th>
              <th className="p-3 border-b border-gray-300">Date of Birth</th>
              <th className="p-3 border-b border-gray-300">DS Division</th>
              <th className="p-3 border-b border-gray-300 text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {members.length > 0 ? (
              members
                // Filter members based on search input
                .filter((m) =>
                  m.last_name.toLowerCase().includes(search.toLowerCase())
                )
                // Map members to table rows
                .map((m, index) => (
                  <tr
                    key={m.id}
                    className={`hover:bg-gray-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="p-3 border-b border-gray-200">
                      {m.first_name}
                    </td>
                    <td className="p-3 border-b border-gray-200">
                      {m.last_name}
                    </td>
                    <td className="p-3 border-b border-gray-200">{m.dob}</td>
                    <td className="p-3 border-b border-gray-200">
                      {m.ds_division}
                    </td>
                    <td className="p-3 border-b border-gray-200 text-center space-x-3">
                      <button
                        className="text-blue-600 hover:text-blue-800 font-medium underline"
                        onClick={() =>
                          navigate("/add", { state: { member: m } })
                        }
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600 hover:text-red-800 font-medium underline"
                        onClick={() => handleDelete(m.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Popup */}
      {showPopup && (
        <Popup
          message={popupMessage}
          onClose={() => setShowPopup(false)}
          onConfirm={confirmDelete}
          showConfirm={isConfirmPopup}
        />
      )}
    </div>
  );
}
export default MemberList;
