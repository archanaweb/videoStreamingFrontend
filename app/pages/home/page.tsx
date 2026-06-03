
const Home = () => {
    const trendingVideos = [
        { id: 1, title: 'Fast React Hooks Tutorial', channel: 'CodeStream', views: '1.2M views', date: '2 days ago' },
        { id: 2, title: 'Design System in Tailwind', channel: 'UI Labs', views: '870K views', date: '5 days ago' },
        { id: 3, title: 'Build a Video App UI', channel: 'Studio Dev', views: '540K views', date: '1 week ago' },
    ];

    const recommendedVideos = [
        { id: 4, title: 'Next.js 14 Features', channel: 'Future Coders', views: '430K views', date: '3 days ago' },
        { id: 5, title: 'API Design Best Practices', channel: 'Backend Basics', views: '320K views', date: '1 week ago' },
        { id: 6, title: 'Responsive UI Patterns', channel: 'Pixel Workshop', views: '210K views', date: '2 weeks ago' },
    ];

    const categories = ['Games', 'Entertainment', 'News', 'Movies', 'Study', 'All', 'Others'];

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
            <section className="mx-auto w-full max-w-6xl rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold text-slate-900">Explore videos</h1>
                        <p className="mt-1 text-sm text-slate-500">Search trending and recommended content.</p>
                    </div>
                    <form className="w-full sm:max-w-md">
                        <label htmlFor="search" className="sr-only">Search videos</label>
                        <div className="relative">
                            <input
                                id="search"
                                type="search"
                                placeholder="Search videos..."
                                className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 pr-32 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                            />
                            <button
                                type="submit"
                                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                            >
                                Search
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mb-10 flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-900 hover:text-white"
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <section className="mb-10">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">Trending Videos</h2>
                            <p className="mt-1 text-sm text-slate-500">Popular videos people are watching now.</p>
                        </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {trendingVideos.map((video) => (
                            <article key={video.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="h-48 bg-gradient-to-br from-slate-700 via-slate-500 to-slate-600 p-4 text-white">
                                    <div className="flex h-full items-end rounded-3xl bg-slate-900/10 p-4">
                                        <div>
                                            <p className="text-sm uppercase tracking-[0.16em] text-slate-300">Video</p>
                                            <h3 className="mt-3 text-lg font-semibold">{video.title}</h3>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3 p-5">
                                    <p className="text-sm font-medium text-slate-700">{video.channel}</p>
                                    <p className="text-sm text-slate-600">{video.views}</p>
                                    <p className="text-sm text-slate-400">Uploaded {video.date}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section>
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">Recommended Videos</h2>
                            <p className="mt-1 text-sm text-slate-500">Suggested videos based on your interests.</p>
                        </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {recommendedVideos.map((video) => (
                            <article key={video.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="h-48 bg-gradient-to-br from-indigo-700 via-indigo-500 to-sky-600 p-4 text-white">
                                    <div className="flex h-full items-end rounded-3xl bg-slate-900/10 p-4">
                                        <div>
                                            <p className="text-sm uppercase tracking-[0.16em] text-slate-300">Recommended</p>
                                            <h3 className="mt-3 text-lg font-semibold">{video.title}</h3>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3 p-5">
                                    <p className="text-sm font-medium text-slate-700">{video.channel}</p>
                                    <p className="text-sm text-slate-600">{video.views}</p>
                                    <p className="text-sm text-slate-400">Uploaded {video.date}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </section>
        </main>
    );
}

export default Home;