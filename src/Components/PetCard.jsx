
import { useEffect, useState } from "react";
import { doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { fetchBreedInfo } from "../Api";
import { FaSave } from "react-icons/fa";

export default function PetCard({ pet }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(pet.name);
  const [age, setAge] = useState(pet.age);
  const [breed, setBreed] = useState(pet.breed);
  const [breedInfo, setBreedInfo] = useState(null);

  useEffect(() => {
    const getBreedInfo = async () => {
      if (!breed) return;
      const info = await fetchBreedInfo(breed);
      setBreedInfo(info);
    };
    getBreedInfo();
  }, [breed]);

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete ${pet.name}?`)) {
      await deleteDoc(doc(db, "pets", pet.id));
    }
  };

  const handleSave = async () => {
    await updateDoc(doc(db, "pets", pet.id), {
      name,
      age,
      breed,
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all">
      <img
        src={pet.image || "https://via.placeholder.com/200"}
        alt={pet.name}
        className="w-full h-48 object-cover rounded-lg mb-3"
      />

     
      {isEditing ? (
        <div className="space-y-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md px-2 py-1"
          />
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            type="number"
            className="w-full border rounded-md px-2 py-1"
          />
          <input
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            className="w-full border rounded-md px-2 py-1"
          />
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-3 py-1 rounded-md flex items-center gap-1 hover:bg-green-600 transition"
          >
            <FaSave /> Save
          </button>
        </div>
      ) : (
        <>
          {/* Pet Info */}
          <h3 className="text-lg font-semibold text-accent">{pet.name}</h3>
          <p className="text-gray-600">Age: {pet.age}</p>
          <p className="text-gray-600 mb-1">Breed: {pet.breed}</p>

        

          {/* Vaccine Info */}
          <p className="text-gray-500 mb-2">
            Next Vaccine:{" "}
            <span
              className={`font-medium ${
                new Date(pet.vaccineDate) < new Date()
                  ? "text-red-500"
                  : "text-green-600"
              }`}
            >
              {pet.vaccineDate
                ? new Date(pet.vaccineDate).toLocaleDateString()
                : "No vaccination scheduled yet!"}
            </span>
          </p>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-pink-200 text-black px-3 py-1 rounded-md flex items-center gap-1 hover:bg-violet-300"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-200 text-white-700 px-3 py-1 rounded-md flex items-center gap-1 hover:bg-red-400"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
