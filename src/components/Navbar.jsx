// Week 1
// Navbar component
function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">RentACar</h1>

      {/* week 2: Navigation Links */}
      <div className="flex gap-8">
        <a href="#" className="hover:text-blue-200">
          Browse Cars
        </a>

        <a href="#" className="hover:text-blue-200">
          My Bookings
        </a>

        <a href="#" className="hover:text-blue-200">
          Admin
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
