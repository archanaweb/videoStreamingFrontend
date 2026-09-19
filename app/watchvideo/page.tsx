const WatchVideoPage = () => {
    const suggestedVideos = [
        { id: 1, title: 'React Performance Tricks', channel: 'DevMaster', views: '320K views', date: '1 day ago' },
        { id: 2, title: 'Build Responsive Layouts', channel: 'UI Studio', views: '190K views', date: '3 days ago' },
        { id: 3, title: 'Next.js 14 Deep Dive', channel: 'CodeWave', views: '410K views', date: '4 days ago' },
        { id: 4, title: 'Design Patterns for Web', channel: 'FrontendCoach', views: '230K views', date: '1 week ago' },
    ];

    const comments = [
        { id: 1, name: 'Ava', text: 'Excellent walkthrough! The tips were really useful.', time: '2 hours ago' },
        { id: 2, name: 'Noah', text: 'Can you share the sample project code?', time: '5 hours ago' },
        { id: 3, name: 'Mia', text: 'Loved the playlist feature explanation. Great video!', time: '1 day ago' },
    ];

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-slate-900">Watch Video</h1>
                            <p className="mt-2 text-sm text-slate-500">Enjoy the player, recommended sidebar, and interactive actions.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <button className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-900 hover:text-white">
                                Share
                            </button>
                            <button className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-900 hover:text-white">
                                Save to playlist
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
                    <section className="space-y-6 rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                        <div className="overflow-hidden rounded-3xl bg-slate-900">
                            <div className="aspect-video bg-slate-800" />
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Now playing</p>
                                <h2 className="mt-3 text-2xl font-semibold text-slate-900">How to Build a Modern Video Page with React</h2>
                                <p className="mt-2 text-sm text-slate-500">Published 3 days ago • 115K views</p>
                            </div>

                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="rounded-3xl bg-slate-50 px-4 py-3">
                                    <p className="text-sm text-slate-500">Channel</p>
                                    <p className="mt-1 font-semibold text-slate-900">LearnTech</p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
                                        Subscribe
                                    </button>
                                    <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100">
                                        Like
                                    </button>
                                    <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100">
                                        Dislike
                                    </button>
                                </div>
                            </div>

                            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                                <h3 className="text-base font-semibold text-slate-900">Description</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    Learn how to create a complete watch page experience with a responsive video player, action controls, comments, and a suggested videos sidebar. This demo includes UI for share, save playlist, subscribe, likes, dislikes, and related recommendations.
                                </p>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">Comments</h3>
                                    <p className="text-sm text-slate-500">{comments.length} comments</p>
                                </div>
                                <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
                                    Add comment
                                </button>
                            </div>

                            <div className="space-y-4">
                                {comments.map((comment) => (
                                    <div key={comment.id} className="rounded-3xl bg-white p-4 shadow-sm shadow-slate-100">
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <p className="font-semibold text-slate-900">{comment.name}</p>
                                                <p className="text-sm text-slate-500">{comment.time}</p>
                                            </div>
                                            <div className="text-sm text-slate-500">Like</div>
                                        </div>
                                        <p className="mt-3 text-sm leading-6 text-slate-600">{comment.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <aside className="space-y-5 rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Suggested videos</p>
                            <p className="mt-3 text-sm text-slate-600">Watch next recommendations for you.</p>
                        </div>

                        <div className="space-y-4">
                            {suggestedVideos.map((video) => (
                                <div key={video.id} className="flex gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-300 hover:bg-white">
                                    <div className="h-20 w-32 rounded-3xl bg-slate-800" />
                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-sm font-semibold text-slate-900">{video.title}</h4>
                                        <p className="mt-2 text-sm text-slate-500">{video.channel}</p>
                                        <p className="mt-1 text-xs text-slate-400">{video.views} · {video.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default WatchVideoPage;
