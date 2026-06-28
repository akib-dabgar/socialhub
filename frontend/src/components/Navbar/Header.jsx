import React, { useEffect, useState } from 'react'
import { exploreOutline, homeFill, homeOutline, likeOutline, messageFill, messageOutline, postUploadOutline } from './SvgIcons'
import { Link, useLocation } from 'react-router-dom';
import ProfileDetails from './ProfileDetails';
import Notifications from './Notifications';
import NewPost from './NewPost';
import { useSelector } from 'react-redux';
import SearchBox from './SearchBar/SearchBox';
import { ClickAwayListener } from '@mui/material';

const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';

const Header = () => {

    const { user } = useSelector((state) => state.user);

    const [profileToggle, setProfileToggle] = useState(false)
    const [notificationsToggle, setNotificationsToggle] = useState(false)
    const [newPost, setNewPost] = useState(false);

    const location = useLocation();
    const [onHome, setOnHome] = useState(false);
    const [onChat, setOnChat] = useState(false);

    useEffect(() => {
        setOnHome(location.pathname === "/")
        setOnChat(location.pathname.split('/').includes("direct"))
    }, [location]);

    return (
        <nav className="fixed top-0 w-full h-16 border-b bg-white z-10 shadow-sm flex items-center">
            <div className="flex flex-row justify-between items-center w-full px-3.5 sm:px-4 md:px-6 xl:w-4/6 xl:px-8 mx-auto">
                <Link to="/" className="flex items-center justify-center py-1">
                    <img
                        draggable="false"
                        className="h-8 sm:h-9 w-auto object-contain scale-125 origin-left"
                        src="/socialhub_logo.png"
                        alt="SocialHub"
                    />
                </Link>

                <SearchBox />

                {/* icons */}
                <div className="flex items-center space-x-5 sm:mr-5">
                    <Link to="/" className="hover:opacity-70 transition-opacity">{profileToggle || !onHome ? homeOutline : homeFill}</Link>

                    <Link to="/direct/inbox" className="hover:opacity-70 transition-opacity">{onChat ? messageFill : messageOutline}</Link>

                    <div onClick={() => setNewPost(true)} className="cursor-pointer hover:opacity-70 transition-opacity">{postUploadOutline}</div>

                    <Link to="/explore" className="hidden sm:block hover:opacity-70 transition-opacity">{exploreOutline}</Link>

                    {/* notifications dropdown */}
                    <ClickAwayListener onClickAway={() => setNotificationsToggle(false)}>
                        <div className="relative">
                            <span
                                onClick={() => setNotificationsToggle(!notificationsToggle)}
                                className="hidden sm:block hover:opacity-70 transition-opacity cursor-pointer"
                            >
                                {likeOutline}
                            </span>
                            {notificationsToggle && <Notifications />}
                        </div>
                    </ClickAwayListener>

                    {/* profile dropdown */}
                    <ClickAwayListener onClickAway={() => setProfileToggle(false)}>
                        <div className="relative">
                            <div
                                onClick={() => setProfileToggle(!profileToggle)}
                                className={`${(profileToggle || (!onHome && !onChat)) ? 'border-black border' : 'border-transparent border'} rounded-full cursor-pointer h-7 w-7 p-[0.5px] hover:opacity-80 transition-opacity`}
                            >
                                <img
                                    draggable="false"
                                    loading="lazy"
                                    className="w-full h-full rounded-full object-cover"
                                    src={user?.avatar || DEFAULT_AVATAR}
                                    alt="profile"
                                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                />
                            </div>
                            {profileToggle && <ProfileDetails setProfileToggle={setProfileToggle} />}
                        </div>
                    </ClickAwayListener>
                </div>

                <NewPost newPost={newPost} setNewPost={setNewPost} />

            </div>
        </nav>
    )
}

export default Header