
import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { FaUpload } from "react-icons/fa";

export default function AddPets() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [breed, setBreed] = useState("");
  const [vaccineDate, setVaccineDate] = useState("");
  const [imageData, setImageData] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 600 * 1024) {
      alert("Image too large. Please pick a smaller one (< 600KB).");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setImageData(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "pets"), {
        name,
        age: Number(age),
        breed,
        vaccineDate,
        image: imageData || "",
        createdAt: new Date(),
      });
      alert("Pet saved!");
      setName("");
      setAge("");
      setBreed("");
      setVaccineDate("");
      setImageData("");
    } catch (err) {
      console.error("Add pet failed:", err);
      alert("Error saving pet — check console");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/images/pexels-mccutcheon-3770703.jpg')",
      }}
    >
      <div className="bg-white/90 p-8 rounded-2xl shadow-xl max-w-md w-full backdrop-blur-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-accent drop-shadow-sm">
          Add a New Pet 
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Pet Name"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            type="number"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <input
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            placeholder="Breed"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <div>
            <label className="block text-accent font-medium mb-1">
              Next Vaccination Date
            </label>
            <input
              type="date"
              value={vaccineDate}
              onChange={(e) => setVaccineDate(e.target.value)}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-accent">
            <FaUpload />
            <span>Upload Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
          {imageData && (
            <img
              src={imageData}
              alt="preview"
              className="w-32 h-32 object-cover rounded-lg mt-2 mx-auto"
            />
          )}
          <button
            type="submit"
            className="bg-pink-300 text-accent font-semibold px-4 py-2 rounded-md w-full shadow-md hover:bg-pink-700 hover:text-white transition-all duration-200"
          >
            Save Pet
          </button>
        </form>
      </div>
    </div>
  );
}
