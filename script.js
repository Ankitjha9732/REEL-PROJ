const reels = [
  {
    username: "ankit_jha",
    isLiked: true,
    likeCount: 18420,
    commentCount: 312,
    caption: "Morning coffee and good vibes ☕✨",
    userProfile: "https://i.pravatar.cc/150?img=1",
    video: "1st.mp4",
    shareCount: 89,
    isFollowed: true,
  },
  {
    username: "travelwithria",
    isLiked: false,
    likeCount: 45231,
    commentCount: 1045,
    caption: "Sunsets hit different by the beach 🌅",
    userProfile: "https://i.pravatar.cc/150?img=5",
    video: "2nd.mp4",
    shareCount: 264,
    isFollowed: false,
  },
  {
    username: "fitness_raj",
    isLiked: true,
    likeCount: 9876,
    commentCount: 210,
    caption: "Never skip leg day 💪🔥",
    userProfile: "https://i.pravatar.cc/150?img=8",
    video: "3rd.mp4",
    shareCount: 52,
    isFollowed: true,
  },
  {
    username: "foodie_neha",
    isLiked: false,
    likeCount: 32450,
    commentCount: 678,
    caption: "Best street food in Delhi! 😍",
    userProfile: "https://i.pravatar.cc/150?img=12",
    video: "4th.mp4",
    shareCount: 145,
    isFollowed: false,
  },
  {
    username: "techguru",
    isLiked: true,
    likeCount: 78215,
    commentCount: 1864,
    caption: "Top 5 VS Code extensions you need 🚀",
    userProfile: "https://i.pravatar.cc/150?img=15",
    video: "5h.mp4",
    shareCount: 832,
    isFollowed: true,
  },
  {
    username: "nature_clicks",
    isLiked: false,
    likeCount: 21456,
    commentCount: 487,
    caption: "Lost in the mountains 🏔️",
    userProfile: "https://i.pravatar.cc/150?img=18",
    video: "1st.mp4",
    shareCount: 174,
    isFollowed: true,
  },
  {
    username: "dance_with_me",
    isLiked: true,
    likeCount: 56903,
    commentCount: 1432,
    caption: "Trending dance challenge 💃",
    userProfile: "https://i.pravatar.cc/150?img=22",
    video: "2nd.mp4",
    shareCount: 693,
    isFollowed: false,
  },
  {
    username: "codinglife",
    isLiked: false,
    likeCount: 12894,
    commentCount: 326,
    caption: "Debugging at 2 AM 😅",
    userProfile: "https://i.pravatar.cc/150?img=25",
    video: "3rd.mp4",
    shareCount: 118,
    isFollowed: true,
  },
  {
    username: "music_world",
    isLiked: true,
    likeCount: 89342,
    commentCount: 2510,
    caption: "This song has been on repeat 🎶❤️",
    userProfile: "https://i.pravatar.cc/150?img=30",
    video: "4th.mp4",
    shareCount: 1104,
    isFollowed: false,
  },
  {
    username: "wanderlust",
    isLiked: false,
    likeCount: 37681,
    commentCount: 754,
    caption: "Exploring hidden waterfalls 🌊",
    userProfile: "https://i.pravatar.cc/150?img=35",
    video: "5h.mp4",
    shareCount: 241,
    isFollowed: true,
  },
];

var sum = ''
reels.forEach(function (elem){
    sum = sum + `<div class="reel">
                    <video autoplay muted loop playsinline preload="metadata" src="${elem.video}"></video>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username}</h4>
                            <button class="follow-btn">Follow</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div class="like">
                            <h4 class="like-icon icon ${elem.isLiked ? 'liked' : ''}"><i class="${elem.isLiked ? 'ri-heart-3-fill' : 'ri-heart-3-line'}"></i></h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon icon"><i class="ri-send-ins-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>
                </div>`
});
document.querySelector('.all-reels').innerHTML = sum;

const reelVideos = document.querySelectorAll('.reel video');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        const video = entry.target;

        if (entry.isIntersecting) {
            video.play().catch(function () {});
        } else {
            video.pause();
        }
    });
}, {
    threshold: 0.6
});

reelVideos.forEach(function (video) {
    video.muted = true;
    video.volume = 0;
    observer.observe(video);

    const reel = video.closest('.reel');
    const followBtn = reel.querySelector('.follow-btn');
    const likeBtn = reel.querySelector('.like-icon');
    const likeCount = reel.querySelector('.right h6');
    let tapTimer = null;

    followBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        const isFollowing = followBtn.classList.contains('following');
        followBtn.classList.toggle('following', !isFollowing);
        followBtn.textContent = followBtn.classList.contains('following') ? 'Following' : 'Follow';
    });

    likeBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        const isLiked = likeBtn.classList.toggle('liked');
        const icon = likeBtn.querySelector('i');
        icon.className = isLiked ? 'ri-heart-3-fill' : 'ri-heart-3-line';

        const currentCount = parseInt(likeCount.textContent.replace(/[^0-9]/g, ''), 10);
        likeCount.textContent = isLiked ? (currentCount + 1).toLocaleString() : (currentCount - 1).toLocaleString();

        likeBtn.classList.remove('animate-like');
        void likeBtn.offsetWidth;
        likeBtn.classList.add('animate-like');
    });

    reel.addEventListener('click', function (event) {
        if (event.target.closest('button, .right, .bottom')) return;

        if (tapTimer) {
            clearTimeout(tapTimer);
            tapTimer = null;

            const heart = document.createElement('div');
            heart.className = 'double-tap-heart';
            heart.innerHTML = '<i class="ri-heart-3-fill"></i>';
            reel.appendChild(heart);

            setTimeout(function () {
                heart.classList.add('show');
            }, 10);

            setTimeout(function () {
                heart.remove();
            }, 700);

            if (!likeBtn.classList.contains('liked')) {
                likeBtn.classList.add('liked');
                const icon = likeBtn.querySelector('i');
                icon.className = 'ri-heart-3-fill';
                const currentCount = parseInt(likeCount.textContent.replace(/[^0-9]/g, ''), 10);
                likeCount.textContent = (currentCount + 1).toLocaleString();
            }
            return;
        }

        tapTimer = setTimeout(function () {
            tapTimer = null;
            if (video.paused) {
                video.play().catch(function () {});
            } else {
                video.pause();
            }
        }, 250);
    });
});