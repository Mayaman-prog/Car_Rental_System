// Week 1
// Navbar component
function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-8 py-4 flex justify-between">
      <h1 className="text-2xl font-bold">RentACar</h1>

      <div className="flex gap-8">
        <a href="#">Browse Cars</a>
        <a href="#">My Bookings</a>
        <a href="#">Admin</a>
      </div>
    </nav>
  );
}

export default Navbar;
