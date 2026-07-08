// Week 1
import Navbar from "./components/Navbar";
import CarGrid from "./components/CarGrid";
import cars from "./data/cars";

// Week 2
// Adds car search, type filter, and availability filter
import { useState } from "react";
import SearchFilter from "./components/SearchFilter";

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [availability, setAvailability] = useState("All");

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.model
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesType = selectedType === "All" || car.type === selectedType;

    const matchesAvailability =
      availability === "All" ||
      (availability === "Available" && car.available) ||
      (availability === "Rented" && !car.available);

    return matchesSearch && matchesType && matchesAvailability;
  });

  return (
    <>
      <Navbar />

      <main className="p-8">
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Browse Available Cars
          </h1>
          <p className="text-gray-600 mt-2">
            Search, filter, and view rental cars easily.
          </p>
        </section>

        <SearchFilter
          searchText={searchText}
          setSearchText={setSearchText}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          availability={availability}
          setAvailability={setAvailability}
        />

        <p className="mt-6 text-gray-700 font-medium">
          Showing {filteredCars.length} car(s)
        </p>

        <CarGrid cars={filteredCars} />
      </main>
    </>
  );
}

export default App;
