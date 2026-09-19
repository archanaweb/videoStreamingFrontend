'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import api from '@/app/services/api'

type Video = {
	_id: string
	title: string
	description: string
	videoFile: string
	thumbnail?: string
	duration?: number
	views?: number
	createdAt?: string
}

const formatViews = (views = 0) => `${new Intl.NumberFormat('en-US', { notation: 'compact' }).format(views)} views`

const formatDate = (date?: string) => date
	? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(date))
	: 'Recently uploaded'

const formatDuration = (duration?: number) => {
	if (!duration) return ''
	const minutes = Math.floor(duration / 60)
	const seconds = Math.floor(duration % 60).toString().padStart(2, '0')
	return `${minutes}:${seconds}`
}

const WatchPage = () => {
	const { videoId } = useParams<{ videoId: string }>()
	const [video, setVideo] = useState<Video | null>(null)
	const [suggestedVideos, setSuggestedVideos] = useState<Video[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState('')
	const [isLiked, setIsLiked] = useState(false)
	const [isSaved, setIsSaved] = useState(false)
	const [comment, setComment] = useState('')
	const [comments, setComments] = useState<string[]>([])

	useEffect(() => {
		if (!videoId) return

		const loadVideo = async () => {
			setIsLoading(true)
			setError('')
			try {
				const [videoResponse, catalogResponse] = await Promise.all([
					api.get(`/videos/video/${videoId}`),
					api.get('/videos/allVideos', { params: { limit: 12 } }),
				])
				const currentVideo = videoResponse.data.data
				const catalog = catalogResponse.data.data.video || []
				setVideo(currentVideo)
				setSuggestedVideos(catalog.filter((item: Video) => item._id !== videoId))
			} catch (requestError) {
				console.error('Failed to load watch page:', requestError)
				setError('This video could not be loaded. Check that the API is running and try again.')
			} finally {
				setIsLoading(false)
			}
		}

		loadVideo()
	}, [videoId])

	const postedComments = useMemo(() => comments.map((text, index) => ({
		id: `${index}-${text}`,
		text,
	})), [comments])

	const submitComment = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		const text = comment.trim()
		if (!text) return
		setComments((current) => [text, ...current])
		setComment('')
	}

	if (isLoading) {
		return <main className="min-h-screen bg-[#f4f1ea] px-4 py-12 text-[#17201c] sm:px-8"><div className="mx-auto max-w-7xl animate-pulse rounded-3xl bg-white p-8"><div className="aspect-video rounded-2xl bg-[#dce1d8]" /><div className="mt-6 h-8 w-3/4 rounded bg-[#dce1d8]" /></div></main>
	}

	if (error || !video) {
		return <main className="min-h-screen bg-[#f4f1ea] px-4 py-12 sm:px-8"><div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#cf5b3f]">Video unavailable</p><h1 className="mt-3 text-3xl font-semibold text-[#17201c]">We could not open this video</h1><p className="mt-3 text-[#667269]">{error}</p><Link href="/home" className="mt-6 inline-flex rounded-full bg-[#17201c] px-5 py-3 text-sm font-semibold text-white">Back to home</Link></div></main>
	}

	return (
		<main className="min-h-screen bg-[#f4f1ea] px-4 py-8 text-[#17201c] sm:px-8 lg:py-12">
			<div className="mx-auto max-w-7xl">
				<div className="mb-7 flex items-end justify-between gap-4">
					<div>
						<p className="text-xs font-bold uppercase tracking-[0.28em] text-[#cf5b3f]">Now watching</p>
						<h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Settle in. Press play.</h1>
					</div>
					<Link href="/home" className="hidden rounded-full border border-[#ccd3c8] bg-white px-4 py-2 text-sm font-semibold text-[#3c4941] transition hover:border-[#17201c] sm:block">Browse videos</Link>
				</div>

				<div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
					<section>
						<div className="overflow-hidden rounded-[1.75rem] bg-[#17201c] shadow-xl shadow-[#17201c]/10">
							<video className="aspect-video h-auto w-full" controls poster={video.thumbnail || undefined} src={video.videoFile}>
								Your browser does not support HTML video.
							</video>
						</div>

						<div className="mt-6 rounded-[1.75rem] bg-white p-6 shadow-sm sm:p-8">
							<div className="flex flex-col gap-5 border-b border-[#e4e7df] pb-6 sm:flex-row sm:items-start sm:justify-between">
								<div>
									<h2 className="max-w-3xl text-2xl font-semibold leading-tight sm:text-3xl">{video.title}</h2>
									<p className="mt-3 text-sm text-[#667269]">{formatViews(video.views)} <span className="mx-2 text-[#b9c1b8]">•</span> Published {formatDate(video.createdAt)}</p>
								</div>
								<button type="button" onClick={() => setIsSaved(!isSaved)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${isSaved ? 'bg-[#dce9d3] text-[#31572c]' : 'bg-[#f4f1ea] text-[#3c4941] hover:bg-[#e8e4da]'}`}>{isSaved ? 'Saved' : 'Save'}</button>
							</div>

							<div className="flex flex-wrap items-center gap-3 border-b border-[#e4e7df] py-5">
								<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#cf5b3f] text-lg font-bold text-white">{video.title.charAt(0).toUpperCase()}</div>
								<div className="mr-auto"><p className="text-sm font-bold">Creator channel</p><p className="text-xs text-[#667269]">Video publisher</p></div>
								<button type="button" className="rounded-full bg-[#17201c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2b3a31]">Subscribe</button>
								<button type="button" onClick={() => setIsLiked(!isLiked)} className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${isLiked ? 'border-[#cf5b3f] bg-[#fff0eb] text-[#b84931]' : 'border-[#ccd3c8] text-[#3c4941] hover:bg-[#f4f1ea]'}`}>{isLiked ? 'Liked' : 'Like'}</button>
							</div>

							<div className="pt-6">
								<h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#667269]">About this video</h3>
								<p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-[#3c4941]">{video.description}</p>
							</div>
						</div>

						<section className="mt-6 rounded-[1.75rem] bg-white p-6 shadow-sm sm:p-8">
							<div className="flex items-center justify-between"><div><h3 className="text-xl font-semibold">Comments</h3><p className="mt-1 text-sm text-[#667269]">{comments.length} comments from this session</p></div></div>
							<form onSubmit={submitComment} className="mt-6 flex gap-3"><input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a thoughtful comment" className="min-w-0 flex-1 rounded-full border border-[#ccd3c8] bg-[#f9f8f4] px-5 py-3 text-sm outline-none focus:border-[#cf5b3f]" /><button type="submit" className="rounded-full bg-[#cf5b3f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b84931]">Post</button></form>
							<div className="mt-6 space-y-4">{postedComments.length === 0 ? <p className="rounded-2xl bg-[#f4f1ea] p-4 text-sm text-[#667269]">Be the first to share what you think.</p> : postedComments.map((item) => <div key={item.id} className="border-b border-[#e4e7df] pb-4"><p className="text-sm font-bold">You</p><p className="mt-1 text-sm leading-6 text-[#3c4941]">{item.text}</p></div>)}</div>
						</section>
					</section>

					<aside className="h-fit rounded-[1.75rem] bg-[#17201c] p-5 text-white shadow-xl shadow-[#17201c]/10 xl:sticky xl:top-6">
						<div className="flex items-end justify-between border-b border-white/15 pb-5"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d69a86]">Up next</p><h2 className="mt-2 text-2xl font-semibold">Suggested videos</h2></div><span className="rounded-full bg-white/10 px-3 py-1 text-xs text-[#d9e0d7]">{suggestedVideos.length}</span></div>
						<div className="mt-5 space-y-4">{suggestedVideos.length === 0 ? <p className="text-sm text-[#b8c2b8]">No other videos are available yet.</p> : suggestedVideos.map((item) => <Link href={`/watch/${item._id}`} key={item._id} className="group flex gap-3 rounded-2xl p-2 transition hover:bg-white/10"><div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-[#405047]">{item.thumbnail ? <img src={item.thumbnail} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-2xl font-bold text-white/60">{item.title.charAt(0)}</div>}{formatDuration(item.duration) && <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px]">{formatDuration(item.duration)}</span>}</div><div className="min-w-0"><h3 className="line-clamp-2 text-sm font-semibold leading-5 text-white group-hover:text-[#f2b49e]">{item.title}</h3><p className="mt-1 text-xs text-[#b8c2b8]">{formatViews(item.views)}</p><p className="mt-1 text-xs text-[#89978b]">{formatDate(item.createdAt)}</p></div></Link>)}</div>
					</aside>
				</div>
			</div>
		</main>
	)
}

export default WatchPage
