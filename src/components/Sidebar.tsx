import { FaHome, FaCompass, FaUsers, FaHeart, FaQuestion, FaCog } from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-white shadow-md p-6 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold text-green-600 mb-8">🍳 Cookpal</h1>
        <nav className="space-y-4 text-gray-700">
          <div className="flex items-center gap-3 hover:text-green-600 cursor-pointer"><FaHome /> Home</div>
          <div className="flex items-center gap-3 hover:text-green-600 cursor-pointer"><FaCompass /> Explore</div>
          <div className="flex items-center gap-3 hover:text-green-600 cursor-pointer"><FaUsers /> Community</div>
          <div className="flex items-center gap-3 hover:text-green-600 cursor-pointer"><FaHeart /> Favorites</div>
          <div className="flex items-center gap-3 hover:text-green-600 cursor-pointer"><FaQuestion /> Help</div>
          <div className="flex items-center gap-3 hover:text-green-600 cursor-pointer"><FaCog /> Settings</div>
        </nav>
      </div>

      <div className="mt-8">
        <button className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700">
          SUBSCRIBE NOW
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
