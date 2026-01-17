import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById, getCommentsByPostId } from '../services/api';
import CommentItem from '../components/CommentItem';

const DetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDetails = async () => {
            setLoading(true);
            try {
                const [postData, commentsData] = await Promise.all([
                    getPostById(Number(id)),
                    getCommentsByPostId(Number(id))
                ]);
                if (postData) {
                    setPost(postData);
                    setComments(commentsData || []);
                }
            } catch (error) { console.error(error); }
            finally { setLoading(false); }
        };
        loadDetails();
    }, [id]);

    if (loading) return <div className="h-full flex items-center justify-center text-blue-500">Cargando...</div>;
    if (!post) return null;

    return (
        <div className="bg-white rounded-lg shadow border border-gray-200 h-full flex flex-col">

            {/* Header del Panel Lateral */}
            <div className="p-4 border-b flex justify-between items-start bg-gray-50 rounded-t-lg">
                <div>
                    <h2 className="text-xs font-bold text-violet-600 uppercase tracking-wide">Detalle ID #{post.id}</h2>
                    <h1 className="text-xl font-bold text-gray-900 mt-1 capitalize leading-tight">{post.title}</h1>
                </div>
                <button
                    onClick={() => navigate('/pagina-principal')}
                    className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-200 rounded-full transition"
                >
                    ✕
                </button>
            </div>

            {/* Contenido */}
            <div className="p-4 overflow-y-auto custom-scrollbar flex-1">
                {/* Cuerpo del post */}
                <p className="text-gray-700 leading-relaxed text-base mb-6">
                    {post.body}
                </p>
                <div className="border-t pt-4">
                    <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2 uppercase tracking-wider">
                        Comentarios <span className="text-xs bg-violet-100 text-blue-800 px-2 py-0.5 rounded-full">{comments.length}</span>
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        {comments.map(comment => (
                            <div key={comment.id} className="h-full">
                                <CommentItem comment={comment} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailPage;