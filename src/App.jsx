// Week 1
import Navbar from "./components/Navbar";
import CarGrid from "./components/CarGrid";
import cars from "./data/cars";

function App() {
  return (
    <>
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">Available Fleet</h1>

        <CarGrid cars={cars} />
      </div>
    </>
  );
}

export default App;
