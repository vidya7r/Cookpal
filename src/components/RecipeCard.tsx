interface Props {
  title: string;
  time: string;
  rating: number;
  tag: string;
  image: string;
}

const RecipeCard = ({ title, time, rating, tag, image }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow p-3 w-full max-w-xs">
      <img src={image} alt={title} className="rounded-lg h-36 w-full object-cover mb-3" />
      <div className="text-sm text-gray-600">{time}</div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="flex justify-between items-center mt-2 text-sm">
        <span className="bg-green-100 text-green-700 px-2 py-1 rounded">{tag}</span>
        <span className="font-bold text-yellow-500">{rating} ★</span>
      </div>
    </div>
  );
};

export default RecipeCard;
