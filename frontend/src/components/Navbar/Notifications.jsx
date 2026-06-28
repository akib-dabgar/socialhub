import React from 'react';

const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';

const Notifications = () => {
    // Premium looking mock notifications to make the portfolio ready
    const notifications = [
        {
            id: 1,
            user: { username: 'johndoe', avatar: '' },
            action: 'liked your post',
            time: '2h',
        },
        {
            id: 2,
            user: { username: 'janedoe', avatar: '' },
            action: 'started following you',
            time: '5h',
        },
        {
            id: 3,
            user: { username: 'alex_smith', avatar: '' },
            action: 'commented on your photo: "Awesome!"',
            time: '1d',
        },
    ];

    return (
        <div className="absolute right-0 top-9 w-80 bg-white rounded-lg shadow-xl border border-gray-100 z-50 py-1.5 max-h-[360px] overflow-y-auto">
            <div className="absolute right-3.5 -top-1.5 rotate-45 h-3 w-3 bg-white border-l border-t border-gray-100"></div>
            
            <div className="px-4 py-2 border-b border-gray-100">
                <span className="font-semibold text-sm text-gray-800">Notifications</span>
            </div>

            <div className="flex flex-col w-full">
                {notifications.map((n) => (
                    <div key={n.id} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-100 flex-shrink-0">
                                <img 
                                    className="w-full h-full object-cover" 
                                    src={n.user.avatar || DEFAULT_AVATAR} 
                                    alt="avatar" 
                                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                                />
                            </div>
                            <div className="text-xs text-gray-700 leading-tight">
                                <span className="font-semibold text-black mr-1">{n.user.username}</span>
                                {n.action}
                                <span className="text-gray-400 ml-1.5">{n.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notifications;