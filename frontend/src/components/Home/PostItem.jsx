import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addComment, deleteComment, likePost, savePost } from '../../actions/postAction';
import { likeFill } from '../Navbar/SvgIcons';
import { commentIcon, emojiIcon, likeIconOutline, moreIcons, saveIconFill, saveIconOutline, shareIcon } from './SvgIcons'
import { Picker } from 'emoji-mart'
import ScrollToBottom from 'react-scroll-to-bottom';
import axios from 'axios';
import moment from 'moment';
import { toast } from 'react-toastify';

const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';

const PostItem = ({ _id, caption, likes, comments, image, postedBy, savedBy, createdAt, setUsersDialog, setUsersList }) => {

    const dispatch = useDispatch();
    const commentInput = useRef(null);

    const { user } = useSelector((state) => state.user);

    const [allLikes, setAllLikes] = useState(likes);
    const [allComments, setAllComments] = useState(comments);
    const [allSavedBy, setAllSavedBy] = useState(savedBy);

    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const [comment, setComment] = useState("");
    const [viewComment, setViewComment] = useState(false);
    const [showEmojis, setShowEmojis] = useState(false);
    const [likeEffect, setLikeEffect] = useState(false);

    // AI states
    const [suggestions, setSuggestions] = useState([]);
    const [suggestionsLoading, setSuggestionsLoading] = useState(false);

    const fetchSuggestions = async () => {
        try {
            setSuggestionsLoading(true);
            const { data } = await axios.post('/api/v1/ai/comment-suggestions', {
                postCaption: caption,
                postAuthorName: postedBy.username
            });
            if (data.success) {
                setSuggestions(data.suggestions || []);
            } else {
                toast.error("Failed to fetch suggestions");
            }
        } catch (err) {
            toast.error("AI Suggestions currently unavailable");
        } finally {
            setSuggestionsLoading(false);
        }
    };

    const refreshPost = async () => {
        try {
            const { data } = await axios.get(`/api/v1/post/detail/${_id}`);
            return data.post;
        } catch (err) {
            return null;
        }
    };

    const handleLike = async () => {
        setLiked(!liked);
        await dispatch(likePost(_id));
        const post = await refreshPost();
        if (post) setAllLikes(post.likes);
    }

    const handleComment = async (e) => {
        e.preventDefault();
        await dispatch(addComment(_id, comment));
        setComment("");
        const post = await refreshPost();
        if (post) setAllComments(post.comments);
    }

    const handleDeleteComment = async (commentId) => {
        try {
            await dispatch(deleteComment(_id, commentId));
            const post = await refreshPost();
            if (post) setAllComments(post.comments);
            toast.success("Comment deleted");
        } catch (err) {
            toast.error("Failed to delete comment");
        }
    }

    const handleSave = async () => {
        setSaved(!saved);
        await dispatch(savePost(_id));
        const post = await refreshPost();
        if (post) setAllSavedBy(post.savedBy);
    }

    const handleLikeModal = () => {
        setUsersDialog(true);
        setUsersList(allLikes);
    }

    const setLike = () => {
        setLikeEffect(true)
        setTimeout(() => {
            setLikeEffect(false)
        }, 500)
        if (liked) {
            return;
        }
        handleLike();
    }

    useEffect(() => {
        setLiked(allLikes.some((u) => u._id === user?._id))
    }, [allLikes, user?._id]);

    useEffect(() => {
        setSaved(allSavedBy.some((id) => id === user?._id))
    }, [allSavedBy, user?._id]);


    return (
        <div className="flex flex-col border rounded bg-white relative shadow-sm hover:shadow-md transition-shadow duration-200">

            {/* post header */}
            <div className="flex justify-between px-3 py-2.5 border-b items-center">
                <div className="flex space-x-3 items-center">
                    <Link to={`/${postedBy.username}`}>
                        <img
                            draggable="false"
                            className="w-10 h-10 rounded-full object-cover border border-gray-200"
                            src={postedBy.avatar || DEFAULT_AVATAR}
                            alt="avatar"
                            onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                        />
                    </Link>
                    <div className="flex flex-col">
                        <Link to={`/${postedBy.username}`} className="text-black text-sm font-semibold hover:underline">{postedBy.username}</Link>
                        <span className="text-xs text-gray-400">{moment(createdAt).fromNow()}</span>
                    </div>
                </div>
                <span className="cursor-pointer hover:bg-gray-100 rounded-full p-1">{moreIcons}</span>
            </div>

            {/* post image */}
            <div className="relative flex items-center justify-center bg-black" onDoubleClick={setLike}>
                <img draggable="false" loading="lazy" className="w-full object-cover object-center max-h-[600px]" src={image} alt="post" />
                {likeEffect &&
                    <img draggable="false" height="80px" className="likeEffect" alt="heart" src="https://img.icons8.com/ios-filled/2x/ffffff/like.png" />
                }
            </div>

            {/* actions */}
            <div className="flex flex-col px-4 space-y-1 border-b pb-2 mt-2">

                <div className="flex items-center justify-between py-2">
                    <div className="flex space-x-4">
                        <button onClick={handleLike} className="hover:opacity-60 transition-opacity">{liked ? likeFill : likeIconOutline}</button>
                        <button onClick={() => commentInput.current.focus()} className="hover:opacity-60 transition-opacity">{commentIcon}</button>
                        <span className="hover:opacity-60 transition-opacity">{shareIcon}</span>
                    </div>
                    <button onClick={handleSave} className="hover:opacity-60 transition-opacity">{saved ? saveIconFill : saveIconOutline}</button>
                </div>

                {/* likes count */}
                <span onClick={handleLikeModal} className="font-semibold text-sm cursor-pointer hover:underline">{allLikes.length} {allLikes.length === 1 ? 'like' : 'likes'}</span>

                {/* caption */}
                {caption && (
                    <div className="flex flex-auto items-start space-x-1">
                        <Link to={`/${postedBy.username}`} className="text-sm font-semibold hover:underline flex-shrink-0">{postedBy.username}</Link>
                        <span className="text-sm">{caption}</span>
                    </div>
                )}

                {/* comments toggle */}
                {allComments.length > 0 ?
                    <span onClick={() => setViewComment(!viewComment)} className="text-[13px] text-gray-500 cursor-pointer hover:text-gray-700">
                        {viewComment ? "Hide comments" :
                            allComments.length === 1 ?
                                `View ${allComments.length} comment` :
                                `View all ${allComments.length} comments`
                        }
                    </span> :
                    <span className="text-[13px] text-gray-400">No comments yet</span>
                }

                {/* comments list */}
                {viewComment &&
                    <ScrollToBottom className="w-full h-52 overflow-y-auto py-1">
                        {allComments.map((c) => (
                            <div className="flex items-start mb-2 space-x-2 group" key={c._id}>
                                <img
                                    draggable="false"
                                    className="h-7 w-7 rounded-full object-cover mr-0.5 flex-shrink-0"
                                    src={c.user?.avatar || DEFAULT_AVATAR}
                                    alt="avatar"
                                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                />
                                <div className="flex flex-col flex-1 min-w-0">
                                    <div className="flex items-center gap-1">
                                        <Link to={`/${c.user?.username}`} className="text-sm font-semibold hover:underline">{c.user?.username}</Link>
                                        <span className="text-sm text-gray-700 break-words">{c.comment}</span>
                                    </div>
                                </div>
                                {/* Delete comment — show for comment author or post owner */}
                                {(c.user?._id === user._id || postedBy._id === user._id) && (
                                    <button
                                        onClick={() => handleDeleteComment(c._id)}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500 flex-shrink-0 text-xs ml-1"
                                        title="Delete comment"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}
                    </ScrollToBottom>
                }

            </div>

            {/* AI Comment Suggestions */}
            {suggestions.length > 0 && (
                <div className="flex gap-1.5 px-3 py-2 bg-purple-50 overflow-x-auto border-t w-full items-center">
                    <span className="text-[10px] font-bold text-purple-800 mr-1 flex items-center whitespace-nowrap">✨ AI:</span>
                    {suggestions.map((s, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => {
                                setComment(s);
                                setSuggestions([]);
                            }}
                            className="text-[11px] bg-white border border-purple-100 hover:bg-purple-100 px-2.5 py-1 rounded-full whitespace-nowrap text-gray-700 transition-all font-medium"
                        >
                            {s}
                        </button>
                    ))}
                    <button onClick={() => setSuggestions([])} className="ml-auto text-gray-400 hover:text-gray-600 text-xs">✕</button>
                </div>
            )}

            {/* comment input */}
            <form onSubmit={handleComment} className="flex items-center justify-between p-3 w-full space-x-3 border-t">
                <div className="flex items-center space-x-2">
                    <span onClick={() => setShowEmojis(!showEmojis)} className="cursor-pointer hover:opacity-60">{emojiIcon}</span>
                    <button
                        type="button"
                        onClick={fetchSuggestions}
                        disabled={suggestionsLoading}
                        className="text-[10px] bg-purple-100 text-purple-700 hover:bg-purple-200 font-bold px-2 py-1 rounded transition-all disabled:opacity-50"
                    >
                        {suggestionsLoading ? '...' : '✨ AI'}
                    </button>
                </div>

                {showEmojis && (
                    <div className="absolute bottom-12 -left-2 z-10">
                        <Picker
                            set="google"
                            onSelect={(e) => setComment(comment + e.native)}
                            title="Emojis"
                        />
                    </div>
                )}

                <input
                    className="flex-auto text-sm outline-none border-none bg-transparent"
                    type="text"
                    value={comment}
                    ref={commentInput}
                    onFocus={() => setShowEmojis(false)}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Add a comment..." />
                <button
                    type="submit"
                    className={`${comment.trim().length < 1 ? 'text-blue-300' : 'text-blue-500 hover:text-blue-700'} text-sm font-semibold transition-colors`}
                    disabled={comment.trim().length < 1}
                >Post</button>
            </form>

        </div>
    )
}

export default PostItem