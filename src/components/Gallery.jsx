import { useReducer, useCallback, useMemo } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouritesReducer, initialState } from "../favouritesReducer";
import SearchBar from "./SearchBar";
import PhotoCard from "./PhotoCard";
import { useState } from "react";

function Gallery() {
  const { photos, loading, error } = useFetchPhotos();
  const [state, dispatch] = useReducer(favouritesReducer, initialState);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [photos, searchQuery]);

  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: "TOGGLE_FAVOURITE", payload: id });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-rose-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 text-sm">Loading photos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-red-500 font-semibold text-lg">⚠️ {error}</p>
        <p className="text-gray-400 text-sm mt-2">Check your internet connection and refresh.</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
        📸 Photo Gallery
      </h1>
      <p className="text-center text-gray-400 text-sm mb-8">
        {state.favourites.length} photo{state.favourites.length !== 1 ? "s" : ""} favourited
      </p>

      <SearchBar value={searchQuery} onChange={handleSearchChange} />

      {filteredPhotos.length === 0 ? (
        <p className="text-center text-gray-400 mt-12">No photos match "{searchQuery}"</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFavourited={state.favourites.includes(photo.id)}
              onToggle={handleToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;