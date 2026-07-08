// Week 1
// Displays one car
function CarCard({ car }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-xl transition">
      {/* Car Image */}
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-48 object-cover rounded"
      />

      {/* Car Model */}
      <h2 className="text-xl font-bold mt-4 text-gray-800">{car.model}</h2>

      {/* Car Type */}
      <p className="text-gray-600">{car.type}</p>

      {/* Daily Rental Rate */}
      <p className="mt-2 font-semibold text-blue-900">${car.dailyRate}/day</p>

      {/* Availability Badge */}
      <span
        className={`inline-block mt-3 px-3 py-1 rounded text-white text-sm ${
          car.available ? "bg-green-500" : "bg-red-500"
        }`}
      >
        {car.available ? "Available" : "Rented"}
      </span>

      {/* Week 2: Booking Button */}
      <button
        disabled={!car.available}
        className={`w-full mt-5 py-2 rounded font-semibold transition ${
          car.available
            ? "bg-blue-900 text-white hover:bg-blue-800"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
        }`}
      >
        {car.available ? "Book Now" : "Not Available"}
      </button>
    </div>
  );
}

export default CarCard;
