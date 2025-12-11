import React from "react";
import { FaAngleLeft } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import Popup from "../components/Popup";

function AddMember() {
  const navigate = useNavigate();
  const location = useLocation();
  const existingMember = location.state?.member || null;

  const [formData, setFormData] = useState(
    existingMember || {
      first_name: "",
      last_name: "",
      ds_division: "",
      dob: "",
      summary: "",
    }
  );
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [showConfirmLeave, setShowConfirmLeave] = useState(false);

  // Validate the form fields
  const validateForm = () => {
    const { first_name, last_name, ds_division, dob, summary } = formData;

    if (!first_name || !last_name || !ds_division || !dob || !summary) {
      setPopupMessage("All fields are required.");
      setShowPopup(true);
      return false;
    }

    const firstNameRegex = /^[a-zA-Z]*$/;
    const lastNameRegex = /^[a-zA-Z ]*$/;
    if (!firstNameRegex.test(first_name)) {
      setPopupMessage("First Name should contain only letters.");
      setShowPopup(true);
      return false;
    } else if (!lastNameRegex.test(last_name)) {
      setPopupMessage("Last Name should contain only letters and spaces.");
      setShowPopup(true);
      return false;
    }

    const dobDate = new Date(dob);
    const today = new Date();
    if (dobDate >= today) {
      setPopupMessage("Date of Birth must be before today.");
      setShowPopup(true);
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Reset the form fields
  const handleReset = () => {
    if (existingMember) {
      setFormData(existingMember);
    } else {
      setFormData({
        first_name: "",
        last_name: "",
        ds_division: "",
        dob: "",
        summary: "",
      });
    }
  };

  // Handle form submission for adding a new member
  const handleSave = async () => {
    if (!validateForm()) return;

    const updatedData = {
      ...formData,
      last_name: formData.last_name + " TEAMSYNC",
      summary: formData.summary + " TEAMSYNC",
    };

    try {
      const response = await fetch(
        "http://localhost/teamsync/back-end/api/members.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams(updatedData).toString(),
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        setPopupMessage("Member added successfully.");
        setShowPopup(true);
      } else {
        setPopupMessage("Error: " + result.message);
        setShowPopup(true);
      }
    } catch (error) {
      setPopupMessage("Error adding member.");
      setShowPopup(true);
    }
  };

  // Handle form submission for updating an existing member
  const handleUpdate = async () => {
    if (!validateForm()) return;

    const hasChanges = Object.keys(formData).some(
      (key) => formData[key] !== existingMember[key]
    );

    if (!hasChanges) {
      setPopupMessage("No changes detected to update.");
      setShowPopup(true);
      return;
    }

    try {
      const response = await fetch(
        "http://localhost/teamsync/back-end/api/members.php",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams(formData).toString(),
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        setPopupMessage("Member updated successfully.");
        setShowPopup(true);
      } else {
        setPopupMessage("Error: " + result.message);
        setShowPopup(true);
      }
    } catch (error) {
      setPopupMessage("Error updating member.");
      setShowPopup(true);
    }
  };

  const handleBack = () => {
    const isModified = existingMember
      ? Object.keys(formData).some(
          (key) => formData[key] !== existingMember[key]
        )
      : Object.values(formData).some((value) => value !== "");

    if (isModified) {
      setPopupMessage(
        "You have unsaved changes. Are you sure you want to leave?"
      );
      setShowConfirmLeave(true);
      setShowPopup(true);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-16 lg:px-60 lg:pt-20">
      {/* header for toggle between update and add member */}
      <h1 className="text-3xl font-semibold mb-12 text-center text-gray-800">
        {existingMember ? "Update Member" : "Add Member"}
      </h1>

      <div className="bg-white border border-gray-300 shadow-md rounded-xl p-8">
        <div className="flex flex-col lg:flex-row gap-8 mb-6">
          {/* First Name & Last Name */}
          <div className="flex flex-col flex-1">
            <div className="flex flex-col mb-4">
              <label className="font-medium text-gray-700 mb-1">
                First Name
              </label>
              <input
                name="first_name"
                type="text"
                className="border border-gray-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                value={formData.first_name}
                onChange={handleChange}
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <input
                name="last_name"
                type="text"
                className="border border-gray-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                value={formData.last_name}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* DS Division & Date of Birth */}
          <div className="flex flex-col flex-1">
            <div className="flex flex-col mb-4">
              <label className="font-medium text-gray-700 mb-1">
                DS Division
              </label>
              <select
                name="ds_division"
                className="border border-gray-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                value={formData.ds_division}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Colombo 1</option>
                <option>Colombo 2</option>
                <option>Colombo 3</option>
              </select>
            </div>
            <div className="flex flex-col mb-4">
              <label className="font-medium text-gray-700 mb-1">
                Date of Birth
              </label>
              <input
                name="dob"
                type="date"
                className="border border-gray-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="flex flex-col mb-6">
          <label className="font-medium text-gray-700 mb-1">Summary</label>
          <textarea
            name="summary"
            className="border border-gray-400 rounded-md px-3 py-2 h-32 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
            rows="10"
            value={formData.summary}
            onChange={handleChange}
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-row p-10 pl-0flex-wrap gap-4 pt-4">
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-500 rounded-md shadow-sm hover:bg-gray-100 transition"
            onClick={handleBack}
          >
            <FaAngleLeft />
            Back
          </button>

          <button
            className="px-4 py-2 border border-gray-500 rounded-md shadow-sm hover:bg-gray-100 transition"
            onClick={handleReset}
          >
            Reset
          </button>
          {!existingMember ? (
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 transitionborder border-black p-1 mr-8 [box-shadow:3px_3px_1px_0px_rgba(0,0,0,0.3)]"
              onClick={handleSave}
            >
              Save
            </button>
          ) : (
            <button
              className="px-4 py-2 bg-green-600 text-white rounded-md shadow-sm hover:bg-green-700 transition"
              onClick={handleUpdate}
            >
              Update
            </button>
          )}
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <Popup
          message={popupMessage}
          onClose={() => {
            setShowPopup(false);
            if (
              popupMessage === "Member added successfully." ||
              popupMessage === "Member updated successfully."
            ) {
              navigate("/");
            }
          }}
          onConfirm={() => {
            if (showConfirmLeave) {
              navigate(-1);
            }
          }}
          showConfirm={showConfirmLeave}
        />
      )}
    </div>
  );
}
export default AddMember;
