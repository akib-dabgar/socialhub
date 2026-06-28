import { Dialog, LinearProgress } from '@mui/material'
import { Picker } from 'emoji-mart';
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addNewPost, clearErrors } from '../../actions/postAction';
import { NEW_POST_RESET } from '../../constants/postConstants';
import { emojiIcon } from '../Home/SvgIcons';
import axios from 'axios';

const NewPost = ({ newPost, setNewPost }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, success, error } = useSelector((state) => state.newPost);
    const { user } = useSelector((state) => state.user);

    const [postImage, setPostImage] = useState("");
    const [postPreview, setPostPreview] = useState("");
    const [caption, setCaption] = useState("");
    const [showEmojis, setShowEmojis] = useState(false);
    const [dragged, setDragged] = useState(false);

    // AI states
    const [aiLoading, setAiLoading] = useState(false);
    const [aiHashtagsLoading, setAiHashtagsLoading] = useState(false);
    const [imageDescription, setImageDescription] = useState("");
    const [showAiInput, setShowAiInput] = useState(false);
    const [tone, setTone] = useState("casual");
    const [generatedCaptions, setGeneratedCaptions] = useState([]);

    const handleGenerateAICaption = async () => {
        if (!imageDescription.trim()) {
            toast.error("Please enter a brief image description first");
            return;
        }
        try {
            setAiLoading(true);
            const { data } = await axios.post('/api/v1/ai/caption', {
                imageDescription,
                tone
            });
            if (data.success) {
                setGeneratedCaptions(data.captions || []);
                toast.success("Captions generated!");
            } else {
                toast.error("Failed to generate captions");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "AI Caption generation failed");
        } finally {
            setAiLoading(false);
        }
    };

    const handleGenerateAIHashtags = async () => {
        if (!caption.trim()) {
            toast.error("Please write a caption first to generate hashtags");
            return;
        }
        try {
            setAiHashtagsLoading(true);
            const { data } = await axios.post('/api/v1/ai/hashtags', {
                caption,
                category: 'general'
            });
            if (data.success && data.hashtags) {
                const tags = data.hashtags.join(' ');
                setCaption(caption + '\n\n' + tags);
                toast.success("Hashtags generated!");
            } else {
                toast.error("Failed to generate hashtags");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "AI Hashtags generation failed");
        } finally {
            setAiHashtagsLoading(false);
        }
    };

    const handleDragChange = () => {
        setDragged(!dragged);
    }

    const handleFileChange = (e) => {
        const reader = new FileReader();
        setPostImage("");
        setPostPreview("")
        reader.onload = () => {
            if (reader.readyState === 2) {
                setPostPreview(reader.result);
            }
        };

        reader.readAsDataURL(e.target.files[0]);
        setPostImage(e.target.files[0]);
    }

    const newPostSubmitHandler = (e) => {
        e.preventDefault();
        if (!postImage) {
            toast.error("Select Image");
            return
        }
        if (!caption.trim()) {
            toast.error("Empty Caption");
            return
        }

        const formData = new FormData();

        formData.set("caption", caption);
        formData.set("post", postImage);

        dispatch(addNewPost(formData));
    }

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
        if (success) {
            toast.success("Post Shared");
            dispatch({ type: NEW_POST_RESET });
            setNewPost(false)
            navigate("/");

            setPostImage("");
            setPostPreview("");
            setCaption("");
        }
    }, [dispatch, error, success, navigate]);

    return (
        <Dialog open={newPost} onClose={() => setNewPost(false)} maxWidth='xl'>
            <div className="flex flex-col sm:w-screen max-w-4xl">
                <div className="bg-white py-3 border-b px-4 flex justify-between w-full">
                    <span className="font-medium">Create new post</span>
                    <button onClick={newPostSubmitHandler} disabled={loading} className="text-blue-500 font-medium">Share</button>
                </div>
                {loading && <LinearProgress />}

                <div className="flex sm:flex-row sm:items-start items-center flex-col w-full">

                    {postImage ?
                        <div className="bg-black h-48 sm:h-[80vh] w-full">
                            <img draggable="false" className="object-contain h-full w-full" src={postPreview} alt="post" />
                        </div>
                        :
                        <div onDragEnter={handleDragChange} onDragLeave={handleDragChange} className={`${dragged && 'opacity-40'} relative bg-white h-36 sm:h-[80vh] w-full flex flex-col gap-2 items-center justify-center mx-16`}>
                            <svg aria-label="Icon to represent media such as images or videos" color="#262626" fill="#262626" height="77" role="img" viewBox="0 0 97.6 77.3" width="96"><path d="M16.3 24h.3c2.8-.2 4.9-2.6 4.8-5.4-.2-2.8-2.6-4.9-5.4-4.8s-4.9 2.6-4.8 5.4c.1 2.7 2.4 4.8 5.1 4.8zm-2.4-7.2c.5-.6 1.3-1 2.1-1h.2c1.7 0 3.1 1.4 3.1 3.1 0 1.7-1.4 3.1-3.1 3.1-1.7 0-3.1-1.4-3.1-3.1 0-.8.3-1.5.8-2.1z" fill="currentColor"></path><path d="M84.7 18.4L58 16.9l-.2-3c-.3-5.7-5.2-10.1-11-9.8L12.9 6c-5.7.3-10.1 5.3-9.8 11L5 51v.8c.7 5.2 5.1 9.1 10.3 9.1h.6l21.7-1.2v.6c-.3 5.7 4 10.7 9.8 11l34 2h.6c5.5 0 10.1-4.3 10.4-9.8l2-34c.4-5.8-4-10.7-9.7-11.1zM7.2 10.8C8.7 9.1 10.8 8.1 13 8l34-1.9c4.6-.3 8.6 3.3 8.9 7.9l.2 2.8-5.3-.3c-5.7-.3-10.7 4-11 9.8l-.6 9.5-9.5 10.7c-.2.3-.6.4-1 .5-.4 0-.7-.1-1-.4l-7.8-7c-1.4-1.3-3.5-1.1-4.8.3L7 49 5.2 17c-.2-2.3.6-4.5 2-6.2zm8.7 48c-4.3.2-8.1-2.8-8.8-7.1l9.4-10.5c.2-.3.6-.4 1-.5.4 0 .7.1 1 .4l7.8 7c.7.6 1.6.9 2.5.9.9 0 1.7-.5 2.3-1.1l7.8-8.8-1.1 18.6-21.9 1.1zm76.5-29.5l-2 34c-.3 4.6-4.3 8.2-8.9 7.9l-34-2c-4.6-.3-8.2-4.3-7.9-8.9l2-34c.3-4.4 3.9-7.9 8.4-7.9h.5l34 2c4.7.3 8.2 4.3 7.9 8.9z" fill="currentColor"></path><path d="M78.2 41.6L61.3 30.5c-2.1-1.4-4.9-.8-6.2 1.3-.4.7-.7 1.4-.7 2.2l-1.2 20.1c-.1 2.5 1.7 4.6 4.2 4.8h.3c.7 0 1.4-.2 2-.5l18-9c2.2-1.1 3.1-3.8 2-6-.4-.7-.9-1.3-1.5-1.8zm-1.4 6l-18 9c-.4.2-.8.3-1.3.3-.4 0-.9-.2-1.2-.4-.7-.5-1.2-1.3-1.1-2.2l1.2-20.1c.1-.9.6-1.7 1.4-2.1.8-.4 1.7-.3 2.5.1L77 43.3c1.2.8 1.5 2.3.7 3.4-.2.4-.5.7-.9.9z" fill="currentColor"></path></svg>
                            <p className="text-xl">Drag photos and videos here</p>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="absolute h-full w-full opacity-0" />
                        </div>
                    }

                    <div className="flex flex-col border-l sm:h-[80vh] w-full bg-white">

                        <div className="flex gap-3 px-3 py-2 items-center">
                            <img draggable="false" className="w-11 h-11 rounded-full object-cover" src={user.avatar} alt="avatar" />
                            <span className="text-black text-sm font-semibold">{user.username}</span>
                        </div>


                        <div className="p-3 w-full border-b relative">
                            <label className="block mb-4">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="block w-full text-sm text-slate-500
                                    file:mr-3 file:py-2 file:px-6
                                    file:rounded-full file:border-0
                                    file:text-sm file:cursor-pointer file:font-semibold
                                    file:bg-purple-100 file:text-purple-700
                                    hover:file:bg-purple-200
                                    "/>
                            </label>
                            
                            {/* AI Panel */}
                            <div className="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-100 flex flex-col gap-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-purple-800 flex items-center gap-1">✨ AI Assistant</span>
                                    <button 
                                        type="button" 
                                        onClick={() => setShowAiInput(!showAiInput)} 
                                        className="text-[10px] text-purple-600 font-semibold underline hover:text-purple-800"
                                    >
                                        {showAiInput ? "Hide Generator" : "✨ Auto Caption"}
                                    </button>
                                </div>

                                {showAiInput && (
                                    <div className="flex flex-col gap-2 mt-1">
                                        <input
                                            type="text"
                                            placeholder="What's in the image? (e.g. sunset beach)"
                                            value={imageDescription}
                                            onChange={(e) => setImageDescription(e.target.value)}
                                            className="text-xs border p-1.5 rounded outline-none w-full bg-white text-black"
                                        />
                                        <div className="flex justify-between items-center gap-2">
                                            <div className="flex gap-2 items-center">
                                                <span className="text-[10px] text-gray-500">Tone:</span>
                                                <select 
                                                    value={tone} 
                                                    onChange={(e) => setTone(e.target.value)}
                                                    className="text-[10px] border p-0.5 rounded outline-none bg-white text-black"
                                                >
                                                    <option value="casual">Casual</option>
                                                    <option value="professional">Professional</option>
                                                    <option value="exciting">Exciting</option>
                                                </select>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handleGenerateAICaption}
                                                disabled={aiLoading}
                                                className="text-[10px] bg-purple-600 text-white font-semibold py-1 px-3 rounded hover:bg-purple-700 disabled:opacity-50"
                                            >
                                                {aiLoading ? "Generating..." : "Generate"}
                                            </button>
                                        </div>

                                        {generatedCaptions.length > 0 && (
                                            <div className="flex flex-col gap-1.5 mt-1 border-t pt-2 max-h-24 overflow-y-auto">
                                                {generatedCaptions.map((cap, index) => (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        onClick={() => {
                                                            setCaption(cap);
                                                            setShowAiInput(false);
                                                        }}
                                                        className="text-[11px] text-left bg-white hover:bg-purple-100 p-1.5 rounded border border-purple-100 text-gray-700 transition-all leading-tight"
                                                    >
                                                        {cap}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="flex gap-2 mt-1 justify-end">
                                    <button
                                        type="button"
                                        onClick={handleGenerateAIHashtags}
                                        disabled={aiHashtagsLoading}
                                        className="text-[10px] bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold py-1 px-3 rounded-full hover:bg-indigo-100 transition-all disabled:opacity-50"
                                    >
                                        {aiHashtagsLoading ? "Generating Tags..." : "🏷️ Generate AI Hashtags"}
                                    </button>
                                </div>
                            </div>

                            <textarea
                                className="outline-none resize-none h-32 sm:h-auto"
                                placeholder="Write a caption..."
                                name="caption"
                                cols="40"
                                rows="12"
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                onClick={() => setShowEmojis(false)}
                            >
                            </textarea>

                            <div className="flex items-center justify-between">

                                <span onClick={() => setShowEmojis(!showEmojis)} className="cursor-pointer">{emojiIcon}</span>

                                {showEmojis && (
                                    <div className="absolute bottom-10 -left-20">
                                        <Picker
                                            set="google"
                                            onSelect={(e) => setCaption(caption + e.native)}
                                            title="Emojis"
                                        />
                                    </div>
                                )}

                                <button onClick={newPostSubmitHandler} disabled={loading} className="bg-primary-blue text-white px-6 py-1.5 rounded font-medium hover:drop-shadow-lg uppercase text-sm tracking-wider">Post</button>

                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </Dialog>
    )
}

export default NewPost