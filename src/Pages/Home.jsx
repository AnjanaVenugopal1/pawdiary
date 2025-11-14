import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import PetCard from "../Components/PetCard";

export default function Home() {
  const [pets, setPets] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  
  const images = [
    "/images/bg1.jpg",
    "/images/bg10.jpg",
    "/images/bg14.jpg",
    "/images/bg11.jpg",
     "/images/bg22.jpg",   
    "/images/bg18.jpg",
  ];

  // Fetch pets
  useEffect(() => {
    const q = query(collection(db, "pets"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setPets(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  // Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  // Vaccination reminders
  const getReminders = () => {
    const today = new Date();
    const upcoming = [];
    const overdue = [];

    pets.forEach((p) => {
      if (!p.vaccineDate) return;
      const date = new Date(p.vaccineDate);
      const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));

      if (diffDays < 0) overdue.push(p);
      else if (diffDays <= 7) upcoming.push({ ...p, daysLeft: diffDays });
    });

    return { overdue, upcoming };
  };

  const { overdue, upcoming } = getReminders();

  // UI
  return (
    <div className="p-0 overflow-x-hidden">
      {/* Greeting Section */}
      <section className="text-center py-10">
        <h1 className="text-4xl font-bold text-pink-700 mb-3 tracking-tight drop-shadow-sm">
          Hi, Anjana! 
        </h1>
        <p className="text-gray-600 text-lg italic max-w-3xl mx-auto leading-relaxed">
          “Every pet leaves paw prints not just on the floor, but deep in our hearts.” 
        </p>
      </section>
{/* Fullscreen Carousel */}
<section className="relative w-screen min-h-screen overflow-hidden">
  {images.map((img, index) => (
    <div
      key={index}
      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
        index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
      }`}
    >
      
      <img
        src={img}
        alt={`slide-${index}`}
        className={`w-full h-full object-cover object-center transition-transform duration-[4000ms] ${
          index === currentSlide ? "scale-105" : "scale-100"
        }`}
      />

    
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
    </div>
  ))}

 
  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center text-white drop-shadow-lg">
    <h3 className="text-3xl md:text-4xl font-semibold italic">
      “Because love sometimes comes with fur and a wagging tail.” 
    </h3>
  </div>

  {/* Dots Indicator */}
  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
    {images.map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentSlide(index)}
        className={`w-4 h-4 rounded-full transition-all ${
          index === currentSlide
            ? "bg-pink-500 scale-110"
            : "bg-gray-300 hover:bg-pink-300"
        }`}
      ></button>
    ))}
  </div>
</section>

      {/* Quote */}
      <section className="text-center py-12 bg-gradient-to-r from-pink-50 via-white to-pink-50">
        <p className="text-2xl italic text-gray-700 font-medium max-w-2xl mx-auto leading-relaxed">
          “Until one has loved an animal, a part of one's soul remains unawakened.” 
        </p>
      </section>

      {/* Pets Section */}
      <section className="p-6">
        <h2 className="text-3xl font-semibold mb-6 text-accent text-start">
          Your Pets,
        </h2>

        {pets.length === 0 ? (
          <p className="text-gray-500 italic text-center mt-8">
            You haven't added any pets yet. Start by adding your first furry friend!
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4">
            {pets.map((p) => (
              <div key={p.id}>
                <PetCard pet={p} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Health Reminders */}
      {(overdue.length > 0 || upcoming.length > 0) && (
        <section className="bg-white shadow-md p-5 rounded-xl mt-12 mx-6 mb-10">
          <h3 className="text-xl font-semibold text-accent mb-3">
            Health Reminders 
          </h3>

          {overdue.length > 0 && (
            <div className="mb-4">
              <p className="text-red-500 font-medium mb-2">
                Overdue Vaccinations 
              </p>
              <ul className="list-disc list-inside text-gray-700">
                {overdue.map((p) => (
                  <li key={p.id}>
                    <strong>{p.name}</strong> — vaccination was due on{" "}
                    {new Date(p.vaccineDate).toLocaleDateString()}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {upcoming.length > 0 && (
            <div>
              <p className="text-green-600 font-medium mb-2">
                Upcoming Vaccinations 
              </p>
              <ul className="list-disc list-inside text-gray-700">
                {upcoming.map((p) => (
                  <li key={p.id}>
                    <strong>{p.name}</strong> — due in {p.daysLeft}{" "}
                    {p.daysLeft === 1 ? "day" : "days"}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
