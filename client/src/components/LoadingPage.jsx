
const LoadingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />

      <h2 className="mt-5 text-lg font-semibold text-gray-800">
        Please wait...
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Verifying your session and preparing your dashboard.
      </p>
    </div>
  );
};

export default LoadingPage;
