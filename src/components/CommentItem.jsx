const CommentItem = ({ comment }) => {
  const initial = comment.name.charAt(0).toUpperCase();

  return (
    <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
      
      {/* 1. CABECERA: Avatar y Datos */}
      <div className="flex items-center space-x-3 mb-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-indigo-600 font-bold border border-slate-200">
            {initial}
          </div>
        </div>
        
        {/* Nombre y Email */}
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-bold text-gray-900 truncate capitalize" title={comment.name}>
            {comment.name}
          </h4>
          <p className="text-xs text-gray-500 truncate" title={comment.email}>
            {comment.email}
          </p>
        </div>
      </div>

      {/* 2. CUERPO */}
      <div className="text-sm text-gray-700 leading-relaxed flex-grow">
        {comment.body}
      </div>

    </div>
  );
};

export default CommentItem;