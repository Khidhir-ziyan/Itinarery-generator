export const LoadingState = () => {
  return (
    <div className="flex justify-center items-center h-96 bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
        <p className="text-gray-600">Loading your itineraries...</p>
      </div>
    </div>
  );
};
