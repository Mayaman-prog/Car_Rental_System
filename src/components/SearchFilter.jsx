// Week 2
// Search and filter component for browsing cars

function SearchFilter({
  searchText,
  setSearchText,
  selectedType,
  setSelectedType,
  availability,
  setAvailability,
}) {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Search by car model */}
      <input
        type="text"
        placeholder="Search car model..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Filter by car type */}
      <select
        value={selectedType}
        onChange={(event) => setSelectedType(event.target.value)}
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All Types</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
        <option value="Hatchback">Hatchback</option>
      </select>

      {/* Filter by availability */}
      <select
        value={availability}
        onChange={(event) => setAvailability(event.target.value)}
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All Availability</option>
        <option value="Available">Available</option>
        <option value="Rented">Rented</option>
      </select>
    </div>
  );
}

export default SearchFilter;
