import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold">🍽️ Recipe App</h1>
      <div className="space-x-6 text-lg">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/about" className="hover:underline">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;
