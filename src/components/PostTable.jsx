import { Link, useParams } from 'react-router-dom';

const PostTable = ({ posts, showCompact }) => {
    const { id: activeId } = useParams();

    if (!posts || posts.length === 0) return <div className="p-4 text-center text-sm">Sin resultados.</div>;

    return (
        <div className="overflow-y-auto custom-scrollbar bg-white h-full">
            <table className="w-full text-sm text-left text-gray-500">
                {/* Header */}
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 sticky top-0 z-10 border-b">
                    <tr className="flex items-center w-full">
                        {!showCompact && <th className="px-3 py-2 w-12 shrink-0">ID</th>}
                        <th className="px-3 py-2 flex-1">Título</th>
                        <th className="px-1 py-2 w-10 text-center shrink-0">Ver</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {posts.map((post) => {
                        const isActive = Number(activeId) === post.id;
                        return (
                            <tr
                                key={post.id}
                                className={`flex items-center w-full transition-colors ${isActive ? 'bg-indigo-50 border-l-4 border-indigo-500 pl-0' : 'bg-white hover:bg-gray-50 border-l-4 border-transparent'
                                    }`}
                            >
                                {!showCompact && (
                                    <td className="px-2 py-2 font-medium text-gray-900 w-12 shrink-0 text-center">
                                        #{post.id}
                                    </td>
                                )}

                                <td className="px-2 py-2 flex-1 min-w-0 font-medium text-gray-800">
                                    <Link
                                        to={`detail/${post.id}`}
                                        className="line-clamp-1 hover:text-indigo-600"
                                        title={post.title} // Tooltip para ver el título completo al pasar el mouse
                                    >
                                        {post.title}
                                    </Link>
                                </td>

                                <td className="px-1 py-2 w-10 shrink-0 text-center">
                                    <Link
                                        to={`detail/${post.id}`}
                                        className={`inline-flex p-1 rounded-full shrink-0 ${isActive
                                                ? 'text-indigo-600 bg-indigo-100' // Activo
                                                : 'text-slate-400 hover:text-violet-600 hover:bg-violet-50' //
                                            }`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        </svg>
                                    </Link>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default PostTable;