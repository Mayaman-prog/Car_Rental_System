// Week 1
// Displays one car
function CarCard({ car }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5">
      {/* Car Image */}
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-48 object-cover rounded"
      />

      {/* Model */}
      <h2 className="text-xl font-bold mt-4">{car.model}</h2>

      {/* Type */}
      <p className="text-gray-600">{car.type}</p>

      {/* Daily Rate */}
      <p className="mt-2 font-semibold">${car.dailyRate}/day</p>

      {/* Availability Badge */}
      <span
        className={`inline-block mt-3 px-3 py-1 rounded text-white ${
          car.available ? "bg-green-500" : "bg-red-500"
        }`}
      >
        {car.available ? "Available" : "Rented"}
      </span>
    </div>
  );
}

export default CarCard;
