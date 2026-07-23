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

function formatCount(num) {
  if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  return num.toString();
}

function showToast(msg) {
  const el = document.querySelector('.toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._hide);
  el._hide = setTimeout(function () { el.classList.remove('show'); }, 2000);
}

const html = reels.map(function (r) {
  const likeIcon = r.isLiked ? 'ri-heart-3-fill' : 'ri-heart-3-line';
  const likeClass = r.isLiked ? 'liked' : '';
  const followClass = r.isFollowed ? 'following' : '';
  const followText = r.isFollowed ? 'Following' : 'Follow';
  return '<div class="reel" role="article" tabindex="-1">' +
    '<video autoplay muted loop playsinline preload="metadata" src="' + r.video + '"></video>' +
    '<div class="spinner"><i class="ri-loader-3-line"></i></div>' +
    '<i class="ri-instagram-line reel-icon"></i>' +
    '<span class="reel-timer">0:00</span>' +
    '<div class="bottom">' +
      '<div class="user">' +
        '<img src="' + r.userProfile + '" alt="' + r.username + '">' +
        '<h4>' + r.username + '</h4>' +
        '<button class="follow-btn ' + followClass + '" data-action="follow">' + followText + '</button>' +
      '</div>' +
      '<h3>' + r.caption + '</h3>' +
    '</div>' +
    '<div class="right">' +
      '<div class="like">' +
        '<h4 class="like-icon icon ' + likeClass + '" data-action="like" role="button" tabindex="0" aria-label="Like"><i class="' + likeIcon + '"></i></h4>' +
        '<h6 data-count="like">' + formatCount(r.likeCount) + '</h6>' +
      '</div>' +
      '<div class="comment">' +
        '<h4 class="comment-icon icon" data-action="comment" role="button" tabindex="0" aria-label="Comment"><i class="ri-chat-3-line"></i></h4>' +
        '<h6>' + formatCount(r.commentCount) + '</h6>' +
      '</div>' +
      '<div class="share">' +
        '<h4 class="share-icon icon" data-action="share" role="button" tabindex="0" aria-label="Share"><i class="ri-send-ins-line"></i></h4>' +
        '<h6>' + formatCount(r.shareCount) + '</h6>' +
      '</div>' +
      '<div class="menu">' +
        '<h4 class="menu-icon icon" data-action="menu" role="button" tabindex="0" aria-label="More options"><i class="ri-more-2-fill"></i></h4>' +
      '</div>' +
    '</div>' +
  '</div>';
}).join('');

document.querySelector('.all-reels').innerHTML = html;

var tapTimers = {};

function getReel(el) {
  return el.closest('.reel');
}

function getVideo(reel) {
  return reel.querySelector('video');
}

function getLikeBtn(reel) {
  return reel.querySelector('.like-icon');
}

function getLikeCount(reel) {
  return reel.querySelector('[data-count="like"]');
}

function getFollowBtn(reel) {
  return reel.querySelector('.follow-btn');
}

document.querySelector('.all-reels').addEventListener('click', function (e) {
  var target = e.target.closest('[data-action]');
  if (!target) {
    handleReelTap(e);
    return;
  }
  var action = target.getAttribute('data-action');
  var reel = getReel(target);
  if (!reel) return;
  switch (action) {
    case 'like': handleLike(reel); break;
    case 'follow': handleFollow(reel); break;
    case 'comment': handleComment(reel); break;
    case 'share': handleShare(reel); break;
    case 'menu': handleMenu(reel); break;

  }
});

function handleLike(reel) {
  var btn = getLikeBtn(reel);
  var isLiked = btn.classList.toggle('liked');
  var icon = btn.querySelector('i');
  icon.className = isLiked ? 'ri-heart-3-fill' : 'ri-heart-3-line';
  btn.classList.remove('animate-like');
  void btn.offsetWidth;
  btn.classList.add('animate-like');
}

function handleFollow(reel) {
  var btn = getFollowBtn(reel);
  var isFollowing = btn.classList.toggle('following');
  btn.textContent = isFollowing ? 'Following' : 'Follow';
}

function handleComment(reel) {
  openComments(reel);
}

function handleShare(reel) {
  var video = getVideo(reel);
  var src = video ? video.getAttribute('src') : '';
  if (navigator.share && src) {
    navigator.share({ title: 'Check out this reel', url: src }).catch(function () {});
  } else {
    navigator.clipboard.writeText(src).then(function () {
      showToast('Link copied to clipboard');
    }).catch(function () {
      showToast('Share not available');
    });
  }
}

function handleMenu(reel) {
  showToast('More options');
}

var commentData = reels.map(function (r) {
  return [
    { username: 'user_01', text: 'This is fire! 🔥', profile: 'https://i.pravatar.cc/150?img=3' },
    { username: 'fan_girl', text: 'Love this so much ❤️', profile: 'https://i.pravatar.cc/150?img=9' },
    { username: 'official_raj', text: 'Keep it up!', profile: 'https://i.pravatar.cc/150?img=11' },
  ];
});
var currentCommentReel = null;

function openComments(reel) {
  currentCommentReel = reel;
  var idx = Array.from(document.querySelectorAll('.reel')).indexOf(reel);
  var overlay = document.querySelector('.comment-overlay');
  var body = overlay.querySelector('.comment-body');
  var caption = reel.querySelector('.bottom h3').textContent;
  var comments = commentData[idx] || [];
  var html = '<div class="comment-caption"><p>' + caption + '</p></div>';
  comments.forEach(function (c) {
    html += '<div class="comment-item">' +
      '<img src="' + c.profile + '" alt="' + c.username + '">' +
      '<div><strong>' + c.username + '</strong><p>' + c.text + '</p></div>' +
    '</div>';
  });
  body.innerHTML = html;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  overlay.querySelector('.comment-input').focus();
}

function closeComments() {
  var overlay = document.querySelector('.comment-overlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  currentCommentReel = null;
}

document.querySelector('.comment-backdrop').addEventListener('click', closeComments);
document.querySelector('.comment-close').addEventListener('click', closeComments);

document.querySelector('.comment-submit').addEventListener('click', function () {
  var input = document.querySelector('.comment-input');
  var text = input.value.trim();
  if (!text || !currentCommentReel) return;
  var reel = currentCommentReel;
  var idx = Array.from(document.querySelectorAll('.reel')).indexOf(reel);
  if (!commentData[idx]) commentData[idx] = [];
  commentData[idx].push({ username: 'you', text: text, profile: 'https://i.pravatar.cc/150?img=50' });
  var countEl = reel.querySelector('.comment h6');
  var raw = countEl.textContent;
  var num = parseInt(raw.replace(/[^0-9]/g, ''), 10);
  countEl.textContent = formatCount(num + 1);
  openComments(reel);
  input.value = '';
});

document.querySelector('.comment-input').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.querySelector('.comment-submit').click();
  }
});

function handleReelTap(e) {
  if (e.target.closest('button, .right, .bottom')) return;
  var reel = getReel(e.target);
  if (!reel) return;
  var id = reel.dataset.reelId || (reel.dataset.reelId = Math.random().toString(36).slice(2));
  if (tapTimers[id]) {
    clearTimeout(tapTimers[id]);
    tapTimers[id] = null;
    showDoubleTapHeart(reel);
    var likeBtn = getLikeBtn(reel);
    var countEl = getLikeCount(reel);
    if (!likeBtn.classList.contains('liked')) {
      likeBtn.classList.add('liked');
      likeBtn.querySelector('i').className = 'ri-heart-3-fill';
      var num = parseInt(countEl.textContent.replace(/[^0-9]/g, ''), 10);
      countEl.textContent = formatCount(num + 1);
    }
    return;
  }
  tapTimers[id] = setTimeout(function () {
    tapTimers[id] = null;
    var video = getVideo(reel);
    if (!video) return;
    if (video.paused) {
      video.play().catch(function () {});
    } else {
      video.pause();
    }
  }, 250);
}

function showDoubleTapHeart(reel) {
  var existing = reel.querySelector('.double-tap-heart');
  if (existing) existing.remove();
  var heart = document.createElement('div');
  heart.className = 'double-tap-heart';
  heart.innerHTML = '<i class="ri-heart-3-fill"></i>';
  reel.appendChild(heart);
  setTimeout(function () { heart.classList.add('show'); }, 10);
  setTimeout(function () { if (heart.parentNode) heart.remove(); }, 700);
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    var container = document.querySelector('.all-reels');
    var reelsArr = container.querySelectorAll('.reel');
    var active = container.querySelector('.reel:focus-within');
    var idx = 0;
    if (active) {
      idx = Array.from(reelsArr).indexOf(active);
      idx += (e.key === 'ArrowDown' ? 1 : -1);
    } else {
      idx = (e.key === 'ArrowDown' ? 0 : reelsArr.length - 1);
    }
    idx = Math.max(0, Math.min(reelsArr.length - 1, idx));
    reelsArr[idx].focus();
    reelsArr[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    var video = entry.target;
    if (entry.isIntersecting) {
      video.play().catch(function () {});
    } else {
      video.pause();
    }
  });
}, { threshold: 0.4 });

function setTimer(video) {
  var timer = video.parentNode.querySelector('.reel-timer');
  if (!timer || timer.dataset.set) return;
  var d = video.duration;
  if (isFinite(d) && d > 0) {
    timer.dataset.total = d;
    updateTimerDisplay(video);
    timer.dataset.set = '1';
  }
}

function updateTimerDisplay(video) {
  var timer = video.parentNode.querySelector('.reel-timer');
  if (!timer) return;
  var total = parseFloat(timer.dataset.total);
  if (!isFinite(total)) return;
  var remaining = Math.max(0, total - video.currentTime);
  var m = Math.floor(remaining / 60);
  var s = Math.floor(remaining % 60);
  timer.textContent = m + ':' + (s < 10 ? '0' : '') + s;
}

var els = document.querySelectorAll('.reel video');
els.forEach(function (video) {
  video.muted = true;
  video.volume = 0;
  observer.observe(video);
  video.addEventListener('loadedmetadata', function () { setTimer(video); video.setAttribute('data-loaded', ''); });
  video.addEventListener('canplay', function () { setTimer(video); });
  video.addEventListener('timeupdate', function () { updateTimerDisplay(video); });
});
