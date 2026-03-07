import Skeleton from '../ui/Skeleton';

const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm flex flex-col h-full w-full opacity-60">
      {/* Image Section Skeleton */}
      <Skeleton variant="rectangular" className="h-72 w-full" animation="wave" />
      
      {/* Content Section Skeleton */}
      <div className="p-8 flex flex-col flex-grow">
        <Skeleton variant="text" height={28} className="w-3/4 mb-3" />
        
        <div className="flex gap-2 mb-6">
          <Skeleton variant="text" width={80} height={16} />
          <Skeleton variant="text" width={100} height={16} />
        </div>

        <div className="space-y-2 mb-8 flex-grow">
          <Skeleton variant="text" className="w-full" height={16} />
          <Skeleton variant="text" className="w-full" height={16} />
          <Skeleton variant="text" className="w-4/5" height={16} />
        </div>

        <div className="flex items-center justify-between mt-auto">
          <Skeleton variant="text" width={100} height={32} />
          <Skeleton variant="rounded" width={140} height={40} className="rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
