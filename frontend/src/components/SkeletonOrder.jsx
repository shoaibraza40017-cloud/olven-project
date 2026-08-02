const SkeletonOrder = () => (
  <div className="bg-white rounded-xl p-5 shadow animate-pulse mb-6">
    <div className="h-4 w-1/3 bg-gray-300 mb-4"></div>
    <div className="flex gap-4">
      <div className="w-20 h-20 bg-gray-300 rounded"></div>
      <div className="flex-1 space-y-3">
        <div className="h-3 bg-gray-300 w-2/3"></div>
        <div className="h-3 bg-gray-300 w-1/2"></div>
      </div>
    </div>
  </div>
);

export default SkeletonOrder;