// Week 1
// Displays all filtered cars
import CarCard from "./CarCard";

function CarGrid({ cars }) {
  // Week 2
  if (cars.length === 0) {
    return (
      <div className="mt-8 bg-white p-8 rounded-lg shadow text-center">
        <h2 className="text-xl font-bold text-gray-800">No cars found</h2>
        <p className="text-gray-600 mt-2">
          Try changing your search or filter options.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-6
        p-8
      "
    >
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

export default CarGrid;
