export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-gray-100 animate-pulse">
      <div className="aspect-[4/3] bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 bg-gray-200 rounded-full" />
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="flex justify-between mt-3">
          <div className="h-5 w-24 bg-gray-200 rounded" />
          <div className="h-5 w-10 bg-gray-200 rounded" />
        </div>
        <div className="flex justify-between mt-2">
          <div className="h-4 w-14 bg-gray-200 rounded" />
          <div className="h-7 w-20 bg-gray-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
