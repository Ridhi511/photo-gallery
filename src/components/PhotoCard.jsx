function PhotoCard({ photo, isFavourited, onToggle }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={`https://picsum.photos/id/${photo.id}/400/300`}
          alt={photo.author}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <button
          onClick={() => onToggle(photo.id)}
          className="absolute top-2 right-2 bg-white bg-opacity-80 rounded-full p-2 shadow hover:scale-110 transition-transform duration-200"
          aria-label={isFavourited ? "Remove from favourites" : "Add to favourites"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill={isFavourited ? "#f43f5e" : "none"}
            stroke={isFavourited ? "#f43f5e" : "#9ca3af"}
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-gray-700 truncate">{photo.author}</p>
        
      </div>
    </div>
  );
}

export default PhotoCard;