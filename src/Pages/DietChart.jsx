
import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy, updateDoc, doc } from "firebase/firestore";
import { FaUtensils } from "react-icons/fa";

export default function DietChart() {
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [newMeal, setNewMeal] = useState({ meal: "", food: "", qty: "" });

  useEffect(() => {
    const q = query(collection(db, "pets"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) =>
      setPets(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return () => unsub();
  }, []);

  const handleSelect = (pet) => {
    setSelectedPet(pet);
    setNewMeal({ meal: "", food: "", qty: "" });
  };

  const addMeal = async () => {
    if (!newMeal.meal || !newMeal.food) return alert("Please fill all fields");
    const updatedDiet = [...(selectedPet.diet || []), newMeal];
    await updateDoc(doc(db, "pets", selectedPet.id), { diet: updatedDiet });
    setSelectedPet({ ...selectedPet, diet: updatedDiet });
    setNewMeal({ meal: "", food: "", qty: "" });
    alert("Meal added!");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('/images/pexels-content-prod-co-5907668.jpg')",
      }}
    >
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-xl">
        <h2 className="text-3xl font-bold text-center text-accent mb-6 flex justify-center items-center gap-2 drop-shadow-sm">
          <FaUtensils /> Pet Diet Chart
        </h2>

        
        <div className="mb-6 flex justify-center">
          <select
            onChange={(e) => handleSelect(pets.find((p) => p.id === e.target.value))}
            className="border rounded-md px-4 py-2 w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">Select a Pet</option>
            {pets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {selectedPet ? (
          <div className="bg-white rounded-xl p-5 shadow-lg border border-pink-100">
            <h3 className="text-lg font-semibold text-accent mb-3 text-center">
              {selectedPet.name}'s Diet 
            </h3>

            {selectedPet.diet && selectedPet.diet.length > 0 ? (
              <ul className="text-gray-700 mb-4 space-y-1">
                {selectedPet.diet.map((d, i) => (
                  <li key={i}>
                    • {d.meal} — {d.food} ({d.qty})
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 italic mb-4 text-center">
                No meals added yet.
              </p>
            )}

            <div className="space-y-2">
              <input
                placeholder="Meal (Morning / Evening)"
                value={newMeal.meal}
                onChange={(e) => setNewMeal({ ...newMeal, meal: e.target.value })}
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                placeholder="Food"
                value={newMeal.food}
                onChange={(e) => setNewMeal({ ...newMeal, food: e.target.value })}
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                placeholder="Quantity (e.g. 100g)"
                value={newMeal.qty}
                onChange={(e) => setNewMeal({ ...newMeal, qty: e.target.value })}
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                onClick={addMeal}
                className="bg-pink-300 text-accent font-semibold px-4 py-2 rounded-md w-full shadow-md hover:bg-pink-700 hover:text-white transition-all duration-200"
              >
                + Add Meal
              </button>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 italic text-center">
            Select a pet to view or edit its diet.
          </p>
        )}
      </div>
    </div>
  );
}
