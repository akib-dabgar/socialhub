import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getSuggestedUsers } from "../../actions/userAction";
import { Link } from "react-router-dom";

const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';

const StoriesContainer = () => {

    const dispatch = useDispatch();
    const { users } = useSelector((state) => state.allUsers);

    useEffect(() => {
        dispatch(getSuggestedUsers());
    }, [dispatch]);

    const settings = {
        dots: false,
        infinite: false,
        speed: 400,
        slidesToShow: 5,
        slidesToScroll: 2,
        responsive: [
            {
                breakpoint: 1050,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 3.5,
                    slidesToScroll: 2
                }
            }
        ]
    };

    // If no suggested users, don't render the section
    if (!users || users.length === 0) return null;

    return (
        <div className="w-full bg-white border rounded mb-4 px-2 pt-3 pb-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2 mb-2">Suggested for you</p>
            <Slider {...settings}>
                {users.map((u) => (
                    <div className="flex flex-col items-center text-center px-1 cursor-pointer" key={u._id}>
                        <Link to={`/${u.username}`} className="flex flex-col items-center gap-1.5 group">
                            <div className="w-14 h-14 rounded-full border-2 border-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 p-[2px] bg-gradient-to-tr from-pink-400 to-yellow-400">
                                <img
                                    loading="lazy"
                                    className="rounded-full h-full w-full border-2 border-white object-cover"
                                    src={u.avatar || DEFAULT_AVATAR}
                                    draggable="false"
                                    alt={u.username}
                                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                />
                            </div>
                            <span className="text-xs font-medium truncate w-full group-hover:underline">{u.username}</span>
                        </Link>
                    </div>
                ))}
            </Slider>
        </div>
    )
}

export default StoriesContainer