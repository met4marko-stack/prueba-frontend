import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { getPosts, getUsers } from '../services/api';
import PostTable from '../components/PostTable';
import SearchBar from '../components/SearchBar';
import PaginationControls from '../components/PaginationControls';
import UserFilter from '../components/UserFilter';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  const location = useLocation();
  const navigate = useNavigate();
  const isDetailOpen = location.pathname.includes('/detail/');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [postsData, usersData] = await Promise.all([getPosts(), getUsers()]);
        if (postsData && usersData) {
          setPosts(postsData);
          setUsers(usersData);
        } else {
          setError("Error al cargar datos");
        }
      } catch (err) { setError("Error inesperado"); } 
      finally { setLoading(false); }
    };
    loadData();
  }, []);

  useEffect(() => { setCurrentPage(1); }, [searchTerm, selectedUserId]);

  const filteredPosts = posts.filter((post) => {
    const term = searchTerm.toLowerCase();
    const matchesText = post.title.toLowerCase().includes(term) || post.body.toLowerCase().includes(term);
    const matchesUser = selectedUserId ? post.userId === Number(selectedUserId) : true;
    return matchesText && matchesUser;
  });

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  if (loading) return <div className="text-center p-10 text-blue-600">Cargando...</div>;
  if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

  return (
    <div className="h-auto lg:h-full flex flex-col gap-2">      
      <div className={`flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 shrink-0 ${
          isDetailOpen ? 'hidden lg:flex' : 'flex'
        }`}
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Publicaciones</h2>
          <p className="text-sm text-gray-500">Resultados: {filteredPosts.length}</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="w-full sm:w-48">
            <UserFilter users={users} selectedUserId={selectedUserId} setSelectedUserId={setSelectedUserId} />
          </div>
          <div className="w-full sm:w-64">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </div>
        </div>
      </div>

      {/* Grid Principal */}
      <div className={`grid gap-6 transition-all duration-500 ease-in-out flex-1 min-h-0 ${
          isDetailOpen ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
        }`}
      >
        
        <div className={`bg-white rounded-lg shadow-sm border border-gray-200 flex-col transition-all duration-500 overflow-hidden ${
            isDetailOpen ? 'hidden lg:flex lg:col-span-4' : 'flex lg:col-span-12'
          }`}
        >
           <div className="flex-1 lg:overflow-y-auto lg:overflow-x-hidden custom-scrollbar">
              <PostTable posts={currentPosts} showCompact={isDetailOpen} />
           </div>
           
           <div className="p-2 border-t border-gray-100 bg-white mt-auto shrink-0">
              <PaginationControls 
                postsPerPage={postsPerPage}
                totalPosts={filteredPosts.length}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                simpleMode={isDetailOpen}
              />
           </div>
        </div>

        {isDetailOpen && (
           <div className="lg:col-span-8 h-full animate-fade-in-right overflow-hidden flex flex-col">
              <Outlet /> 
           </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;