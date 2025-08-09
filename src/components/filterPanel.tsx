const FilterPanel = () => {
  return (
    <aside className="w-64 p-4 bg-white rounded shadow space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Diet</h3>
        <div className="flex gap-2 flex-wrap">
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Meat</span>
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Soup</span>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Allergies</h3>
        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Gluten</span>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Cuisines</h3>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Italian</span>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Goals</h3>
        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Burn Fat</span>
      </div>
    </aside>
  );
};

export default FilterPanel;
