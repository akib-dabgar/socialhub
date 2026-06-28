import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import MetaData from '../Layouts/MetaData';
import SpinLoader from '../Layouts/SpinLoader';

const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';

const Explore = () => {
    const [posts, setPosts] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        const fetchExploreData = async () => {
            try {
                setLoading(true);
                const [postsRes, usersRes] = await Promise.all([
                    axios.get('/api/v1/posts/all'),
                    axios.get('/api/v1/users/suggested')
                ]);
                // Shuffle posts for explore feel
                const shuffled = [...(postsRes.data.posts || [])].sort(() => Math.random() - 0.5);
                setPosts(shuffled);
                setUsers(usersRes.data.users || []);
            } catch (err) {
                // silently fail
            } finally {
                setLoading(false);
            }
        };
        fetchExploreData();
    }, []);

    useEffect(() => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setSearching(false);
            return;
        }
        setSearching(true);
        const timer = setTimeout(async () => {
            try {
                const { data } = await axios.get(`/api/v1/users?keyword=${searchQuery.trim()}`);
                setSearchResults(data.users || []);
            } catch {
                setSearchResults([]);
            } finally {
                setSearching(false);
            }
        }, 400);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const isSearching = searchQuery.trim().length > 0;

    return (
        <>
            <MetaData title="Explore • SocialHub" />
            <div className="mt-20 max-w-4xl mx-auto px-4 pb-12">

                {/* Search Bar */}
                <div className="relative mb-6 mt-4">
                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2.5 gap-2">
                        <svg aria-label="Search" color="#8e8e8e" fill="#8e8e8e" height="16" role="img" viewBox="0 0 24 24" width="16">
                            <path d="M19 10.5A8.5 8.5 0 1110.5 2a8.5 8.5 0 018.5 8.5z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                            <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="16.511" x2="22" y1="16.511" y2="22"></line>
                        </svg>
                        <input
                            type="text"
                            placeholder="Search people..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-transparent flex-1 outline-none text-sm text-gray-800 placeholder-gray-400"
                        />
                        {searchQuery && (
                            <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">✕</button>
                        )}
                    </div>

                    {/* Search Results Dropdown */}
                    {isSearching && (
                        <div className="absolute top-full left-0 right-0 bg-white border rounded-lg shadow-lg mt-1 z-20 max-h-72 overflow-y-auto">
                            {searching ? (
                                <div className="flex justify-center py-4"><SpinLoader /></div>
                            ) : searchResults.length > 0 ? (
                                searchResults.map((u) => (
                                    <Link
                                        key={u._id}
                                        to={`/${u.username}`}
                                        onClick={() => setSearchQuery('')}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                                    >
                                        <img
                                            className="w-10 h-10 rounded-full object-cover border border-gray-200"
                                            src={u.avatar || DEFAULT_AVATAR}
                                            alt={u.username}
                                            onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                        />
                                        <div>
                                            <p className="text-sm font-semibold">{u.username}</p>
                                            <p className="text-xs text-gray-500">{u.name}</p>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <p className="text-sm text-gray-500 text-center py-4">No results found</p>
                            )}
                        </div>
                    )}
                </div>

                {/* People section */}
                {users.length > 0 && !isSearching && (
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-gray-700 mb-3">Suggested People</h2>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {users.map((u) => (
                                <Link
                                    key={u._id}
                                    to={`/${u.username}`}
                                    className="flex flex-col items-center gap-1.5 min-w-[80px] group"
                                >
                                    <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-pink-400 via-red-400 to-yellow-400">
                                        <img
                                            className="w-full h-full rounded-full object-cover border-2 border-white"
                                            src={u.avatar || DEFAULT_AVATAR}
                                            alt={u.username}
                                            onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                        />
                                    </div>
                                    <span className="text-xs font-medium text-center truncate w-full group-hover:underline">{u.username}</span>
                                    <span className="text-[10px] text-gray-400">{u.followers?.length || 0} followers</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Posts grid */}
                {!isSearching && (
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700 mb-3">Explore Posts</h2>
                        {loading ? (
                            <div className="flex justify-center py-12"><SpinLoader /></div>
                        ) : posts.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">
                                <p className="text-lg font-light">No posts to explore yet</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-3 gap-1">
                                {posts.map((post) => (
                                    <Link
                                        key={post._id}
                                        to={`/${post.postedBy?.username}`}
                                        className="relative aspect-square group overflow-hidden bg-gray-100"
                                    >
                                        <img
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            src={post.image}
                                            alt={post.caption || 'post'}
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                                            <div className="opacity-0 group-hover:opacity-100 flex gap-4 text-white font-semibold text-sm">
                                                <span>❤️ {post.likes?.length || 0}</span>
                                                <span>💬 {post.comments?.length || 0}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default Explore;
