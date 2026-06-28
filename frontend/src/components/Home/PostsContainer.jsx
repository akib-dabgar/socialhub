import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { clearErrors, getPostsOfFollowing } from '../../actions/postAction'
import { LIKE_UNLIKE_POST_RESET, NEW_COMMENT_RESET, SAVE_UNSAVE_POST_RESET } from '../../constants/postConstants'
import UsersDialog from '../Layouts/UsersDialog'
import PostItem from './PostItem'
import StoriesContainer from './StoriesContainer'
import InfiniteScroll from 'react-infinite-scroll-component';
import SpinLoader from '../Layouts/SpinLoader'
import SkeletonPost from '../Layouts/SkeletonPost'

const PostsContainer = () => {

    const dispatch = useDispatch();

    const [usersList, setUsersList] = useState([]);
    const [usersDialog, setUsersDialog] = useState(false);
    const [page, setPage] = useState(2);

    const { loading, error, posts, totalPosts } = useSelector((state) => state.postOfFollowing)
    const { error: likeError, message, success } = useSelector((state) => state.likePost)
    const { error: commentError, success: commentSuccess } = useSelector((state) => state.newComment)
    const { error: saveError, success: saveSuccess, message: saveMessage } = useSelector((state) => state.savePost)

    const handleClose = () => setUsersDialog(false);

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
        dispatch(getPostsOfFollowing());
        // Note: Do NOT dispatch POST_FOLLOWING_RESET here — it would clear posts before they arrive
    }, [dispatch, error]);

    useEffect(() => {
        if (likeError) {
            toast.error(likeError);
            dispatch(clearErrors());
        }
        if (success) {
            toast.success(message)
            dispatch({ type: LIKE_UNLIKE_POST_RESET });
        }
        if (commentError) {
            toast.error(commentError);
            dispatch(clearErrors());
        }
        if (commentSuccess) {
            toast.success("Comment Added")
            dispatch({ type: NEW_COMMENT_RESET });
        }
        if (saveError) {
            toast.error(saveError);
            dispatch(clearErrors());
        }
        if (saveSuccess) {
            toast.success(saveMessage)
            dispatch({ type: SAVE_UNSAVE_POST_RESET });
        }
    }, [dispatch, success, likeError, message, commentError, commentSuccess, saveError, saveSuccess, saveMessage])

    const fetchMorePosts = () => {
        setPage((prev) => prev + 1)
        dispatch(getPostsOfFollowing(page));
    }

    // Empty state — user follows nobody yet
    const showEmptyState = !loading && posts && posts.length === 0;

    return (
        <>
            <div className="flex flex-col w-full lg:w-2/3 sm:mt-6 sm:px-8 mb-8">

                <StoriesContainer />

                {loading &&
                    Array(3).fill("").map((el, i) => (<SkeletonPost key={i} />))
                }

                {showEmptyState && (
                    <div className="flex flex-col items-center justify-center mt-10 gap-4 py-12 text-center">
                        <div className="w-20 h-20 rounded-full border-2 border-gray-300 flex items-center justify-center">
                            <svg aria-label="Camera" color="#8e8e8e" fill="#8e8e8e" height="40" role="img" viewBox="0 0 24 24" width="40">
                                <path d="M20.185 7.373l-1.521-1.521A2.75 2.75 0 0016.72 5h-9.44a2.75 2.75 0 00-1.944.852L3.815 7.373A4.25 4.25 0 002 10.5v7.75A2.75 2.75 0 004.75 21h14.5A2.75 2.75 0 0022 18.25V10.5a4.25 4.25 0 00-1.815-3.127zM12 17.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7.5a3 3 0 100 6 3 3 0 000-6zm5.5-3a.75.75 0 110 1.5.75.75 0 010-1.5z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800">Your feed is empty</h3>
                        <p className="text-gray-500 text-sm max-w-xs">Follow people to see their photos and videos here.</p>
                    </div>
                )}

                <InfiniteScroll
                    dataLength={posts ? posts.length : 0}
                    next={fetchMorePosts}
                    hasMore={posts ? posts.length !== totalPosts : false}
                    loader={<SpinLoader />}
                >
                    <div className="w-full h-full mt-1 sm:mt-6 flex flex-col space-y-4">
                        {posts?.map((post) => (
                            <PostItem key={post._id} {...post} setUsersDialog={setUsersDialog} setUsersList={setUsersList} />
                        ))}
                    </div>
                </InfiniteScroll>

                <UsersDialog title="Likes" open={usersDialog} onClose={handleClose} usersList={usersList} />

            </div>
        </>
    )
}

export default PostsContainer