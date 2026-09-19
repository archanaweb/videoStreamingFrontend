
'use client'

import { useRouter } from "next/navigation"
import api from "@/app/services/api"
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";

type Video = {
    _id: string
    title: string
    thumbnail?: string
    duration?: number
    views?: number
    createdAt?: string
}

  const trendingVideos = [
        { id: 1, title: 'Fast React Hooks Tutorial', channel: 'CodeStream', views: '1.2M views', date: '2 days ago' },
        { id: 2, title: 'Design System in Tailwind', channel: 'UI Labs', views: '870K views', date: '5 days ago' },
        { id: 3, title: 'Build a Video App UI', channel: 'Studio Dev', views: '540K views', date: '1 week ago' },
        { id: 4, title: 'AI Prompts That Actually Work', channel: 'PromptPilot', views: '2.4M views', date: '3 hours ago' },
        { id: 5, title: 'Beginner Street Food Tour', channel: 'Travel Bites', views: '1.8M views', date: '1 day ago' },
        { id: 6, title: 'Budget Gaming Setup 2026', channel: 'Pixel Arena', views: '950K views', date: '6 hours ago' },
        { id: 7, title: 'How I Edit YouTube Shorts', channel: 'FrameFlow', views: '740K views', date: '4 days ago' },
        { id: 8, title: 'Morning Yoga for Busy People', channel: 'Zen Motion', views: '1.1M views', date: '2 days ago' },
        { id: 9, title: '10 Must-Have Kitchen Tools', channel: 'HomeChef Daily', views: '680K views', date: '5 days ago' },
        { id: 10, title: 'World Tour: Hidden Cities', channel: 'Nomad Lens', views: '1.5M views', date: '1 week ago' },
        { id: 11, title: 'JavaScript One-Liners Explained', channel: 'Dev Byte', views: '830K views', date: '3 days ago' },
        { id: 12, title: 'Top 10 Indie Games to Play', channel: 'GameDrop', views: '2.1M views', date: '8 hours ago' },
        { id: 13, title: 'Science of Coffee Brewing', channel: 'Brew Theory', views: '640K views', date: '2 weeks ago' },
        { id: 14, title: 'Minimalist Home Office Tour', channel: 'Cozy Setup', views: '980K views', date: '1 day ago' },
        { id: 15, title: '5-Minute Daily Workout', channel: 'FitFound', views: '2.7M views', date: '12 hours ago' },
        { id: 16, title: 'Best Cinematic Drone Shots', channel: 'SkyFrame', views: '1.9M views', date: '4 days ago' },
        { id: 17, title: 'UX Research Mistakes to Avoid', channel: 'Product Pulse', views: '520K views', date: '6 days ago' },
        { id: 18, title: 'Live Cooking Challenge', channel: 'Kitchen Clash', views: '1.3M views', date: '2 days ago' },
        { id: 19, title: 'Mountain Hiking Essentials', channel: 'Trail Notes', views: '880K views', date: '3 days ago' },
        { id: 20, title: 'Exploring AI Art Tools', channel: 'Creative Loop', views: '1.6M views', date: '9 hours ago' },
    ];

    const recommendedVideos = [
        { id: 21, title: 'Next.js 14 Features', channel: 'Future Coders', views: '430K views', date: '3 days ago' },
        { id: 22, title: 'API Design Best Practices', channel: 'Backend Basics', views: '320K views', date: '1 week ago' },
        { id: 23, title: 'Responsive UI Patterns', channel: 'Pixel Workshop', views: '210K views', date: '2 weeks ago' },
        { id: 24, title: 'Building a SaaS Dashboard', channel: 'ScaleUp Studio', views: '560K views', date: '4 days ago' },
        { id: 25, title: 'How to Learn Faster', channel: 'Study Sprint', views: '710K views', date: '1 week ago' },
        { id: 26, title: 'Gadgets I Carry Daily', channel: 'Tech Essentials', views: '490K views', date: '5 days ago' },
    ];

    
const Home = () => {
    const [videoList, setVideoList] = useState(trendingVideos)
    const [allVideos, setAllVideos] = useState<Video[]>([])
    const [search, setSearch] = useState("")
    const router = useRouter()

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const handleLogout = async () => {
        console.log("Logout button clicked")
        try {
           const response = await api.post("/users/logout")
           console.log("Logout response:", response)
            router.push("/login")
            toast.success(response.data.message ||"Logged out successfully")
        } catch (error) {
            console.error("Logout failed:", error)
        }
    }

    const dateFormatter = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    const getAllVideos = async () => {
        try{
            const response = await api.get("/videos/allVideos")
            const data = await response.data
            console.log("Fetched all videos:", data.data.video)
            setAllVideos(data.data.video || [])
        } catch (error) {
            console.error("Failed to fetch all videos:", error)
        }
    }

   

    const categories = ['Games', 'Entertainment', 'News', 'Movies', 'Study', 'All', 'Others'];

    useEffect(()=> {
        console.log("Search value changed:", timerRef.current)
        console.log("timerRef:", timerRef, search)

        if(timerRef.current){
            clearTimeout(timerRef.current)
        }

        if(!search.trim()){
            setVideoList(trendingVideos)
            return
        }

        timerRef.current = setTimeout(()=> {
            const filteredVideos = trendingVideos.filter((video) => video.title.toLowerCase().includes(search.trim().toLocaleLowerCase()) )
            setVideoList(filteredVideos)
        }, 500) 

        return () => {
            clearTimeout(timerRef.current!)
        }

    }, [search])

    useEffect(()=> {
        getAllVideos()
        console.log("Fetching all videos on component mount", allVideos)
    }, [])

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
                                value={search}
                                placeholder="Search videos..."
                                className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 pr-32 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                                onChange={(e) => setSearch(e.target.value)}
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

                <div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="cursor-pointer border px-2 py-1 rounded-md"
                    >
                        Logout
                    </button>
                </div>

                <section className="mb-10">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">Trending Videos</h2>
                            <p className="mt-1 text-sm text-slate-500">Popular videos people are watching now.</p>
                        </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {videoList.map((video) => (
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
                                    {/* <p className="text-sm text-slate-400">Uploaded {dateFormatter.format(new Date(video.date))}</p> */}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section>
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">All Videos</h2>
                            <p className="mt-1 text-sm text-slate-500">All videos based on your interests.</p>
                        </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {allVideos.length > 0 ? allVideos.map((video) => (
                            <article
                                key={video._id}
                                className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl"
                                onClick={() => router.push(`/watch/${video._id}`)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter' || event.key === ' ') router.push(`/watch/${video._id}`)
                                }}
                                role="link"
                                tabIndex={0}
                            >
                                <div className="relative aspect-video overflow-hidden bg-[#dfe4dc]">
                                    {video.thumbnail ? (
                                        <img
                                            src={video.thumbnail}
                                            alt={video.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-102"
                                        />
                                    ) : (
                                        <div className="flex h-full items-end bg-[#405047] p-5 text-white">
                                            <p className="text-lg font-semibold leading-tight">{video.title}</p>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                                    <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm text-slate-900 shadow-lg transition group-hover:scale-110">
                                        ▶
                                    </span>
                                    {video.duration && video.duration > 0 && (
                                        <span className="absolute bottom-4 right-4 rounded-md bg-black/75 px-2 py-1 text-xs font-medium text-white">
                                            {Math.floor(video.duration / 60)}:{String(Math.floor(video.duration % 60)).padStart(2, '0')}
                                        </span>
                                    )}
                                </div>
                                <div className="space-y-3 p-5">
                                    <h3 className="line-clamp-2 text-lg font-semibold leading-6 text-slate-900 transition group-hover:text-slate-600">{video.title}</h3>
                                    <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
                                        <span>{video.views || 0} views</span>
                                        <span>{video.createdAt ? dateFormatter.format(new Date(video.createdAt)) : 'Recently'}</span>
                                    </div>
                                </div>
                            </article>
                        )) : (
                            <p className="text-slate-500">No videos available.</p>
                        )}
                    </div>
                </section>
            </section>
        </main>
    );
}

export default Home;