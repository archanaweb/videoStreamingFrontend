'use client'

import { ChangeEvent, FormEvent, useRef, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import api from "@/app/services/api"

type UploadForm = {
	title: string
	description: string
	videoFile: File | null
	thumbnail: File | null
}

type PublishStatus = "idle" | "uploading" | "processing" | "success" | "error"

const initialForm: UploadForm = {
	title: "",
	description: "",
	videoFile: null,
	thumbnail: null,
}

const UploadVideo = () => {
	const [form, setForm] = useState<UploadForm>(initialForm)
	const [publishStatus, setPublishStatus] = useState<PublishStatus>("idle")
	const [uploadProgress, setUploadProgress] = useState(0)
	const isSubmitting = useRef(false)
	const inputFileRef = useRef<HTMLInputElement | null>(null)
	const inputThumbnailRef = useRef <HTMLInputElement | null>(null)

	const handleTextChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = event.target
		setForm((currentForm) => ({ ...currentForm, [name]: value }))
	}

	const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
		const { name, files } = event.target
		const file = files?.[0] ?? null
		// const videoFile = inputFileRef.current?.files?.[0] ?? null
		// const thumbnail = inputFileRef.current?.files?.[0] ?? null
		// console.log("Selected file:", videoFile)

		if (name === "videoFile" && file && !file.type.startsWith("video/")) {
			toast.error("Please select a video file")
			event.target.value = ""
			return
		}

		if (name === "thumbnail" && file && !file.type.startsWith("image/")) {
			toast.error("Please select an image file for the thumbnail")
			event.target.value = ""
			return
		}

		setForm((currentForm) => ({ ...currentForm, [name]: file }))
		console.log(form)
	}

	const uploadVideo = async (event:React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		if (isSubmitting.current) {
			return
		}

		if (!form.videoFile) {
			toast.error("Please select a video file")
			return
		}

		isSubmitting.current = true
		const publishToastId = toast.loading("Publishing video...")

		const formData = new FormData()
		formData.append("title", form.title.trim())
		formData.append("description", form.description.trim())
		formData.append("videoFile", form.videoFile)

		if (form.thumbnail) {
			formData.append("thumbnail", form.thumbnail)
		}

		try {
			setPublishStatus("uploading")
			setUploadProgress(0)
			const response = await api.post("/videos/publish", formData, {
				headers: { "Content-Type": "multipart/form-data" },
				onUploadProgress: (progressEvent) => {
					if (progressEvent.total) {
						const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
						setUploadProgress(progress)
						if (progress >= 100) {
							setPublishStatus("processing")
						}
					}
				},
			})

			setPublishStatus("success")
			console.log("Video published successfully:", response.data)
			toast.success(response.data?.message || "Video published successfully", { id: publishToastId })
			setForm(initialForm)
			if (inputFileRef.current) {
				inputFileRef.current.value = "";
			}

			if (inputThumbnailRef.current) {
				inputThumbnailRef.current.value = "";
			}
		} catch (error: unknown) {
			console.log("Error publishing video:", error)
			const message = axios.isAxiosError(error) ? error.response?.data?.message : undefined
			setPublishStatus("error")
			toast.error(message || "Unable to publish video", { id: publishToastId })
		} finally {
			isSubmitting.current = false
		}
	}

	const isPublishing = publishStatus === "uploading" || publishStatus === "processing"
	const statusMessage = publishStatus === "uploading"
		? `Uploading video... ${uploadProgress}%`
		: publishStatus === "processing"
			? "Processing video and thumbnail..."
			: publishStatus === "success"
				? "Video published successfully"
				: publishStatus === "error"
					? "Publishing failed. Please try again."
					: ""

	return (
		<main className="min-h-[calc(100vh-9rem)] bg-slate-50 px-4 py-10 sm:px-6">
			<section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
				<div className="mb-8">
					<p className="mb-2 text-sm font-semibold uppercase tracking-wider text-sky-600">Creator studio</p>
					<h1 className="text-3xl font-semibold text-slate-900">Upload a video</h1>
					<p className="mt-2 text-slate-600">Add the details and media for your next publication.</p>
				</div>

				<form onSubmit={uploadVideo} className="space-y-6">
					<div className="space-y-2">
						<label htmlFor="title" className="block text-sm font-medium text-slate-700">Title</label>
						<input
							id="title"
							name="title"
							type="text"
							value={form.title}
							onChange={handleTextChange}
							placeholder="Give your video a clear title"
							required
							maxLength={120}
							className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
						<textarea
							id="description"
							name="description"
							value={form.description}
							onChange={handleTextChange}
							placeholder="Tell viewers what this video is about"
							required
							rows={5}
							className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
						/>
					</div>

					<div className="grid gap-6 sm:grid-cols-2">
						<div className="space-y-2">
							<label htmlFor="videoFile" className="block text-sm font-medium text-slate-700">Video file</label>
							<input
								id="videoFile"
								name="videoFile"
								type="file"
								accept="video/*"
								onChange={handleFileChange}
								ref={inputFileRef}
								required
								className="block w-full cursor-pointer rounded-lg border border-slate-300 text-sm text-slate-600 file:mr-4 file:border-0 file:bg-slate-100 file:px-4 file:py-3 file:font-medium file:text-slate-700 hover:file:bg-slate-200"
							/>
							<p className="text-xs text-slate-500">Required. MP4, WebM, or another supported video format.</p>
						</div>

						<div className="space-y-2">
							<label htmlFor="thumbnail" className="block text-sm font-medium text-slate-700">Thumbnail <span className="font-normal text-slate-500">(optional)</span></label>
							<input
								id="thumbnail"
								name="thumbnail"
								type="file"
								accept="image/*"
								onChange={handleFileChange}
								ref={inputThumbnailRef}
								className="block w-full cursor-pointer rounded-lg border border-slate-300 text-sm text-slate-600 file:mr-4 file:border-0 file:bg-slate-100 file:px-4 file:py-3 file:font-medium file:text-slate-700 hover:file:bg-slate-200"
							/>
							<p className="text-xs text-slate-500">Use a clear JPG, PNG, or WebP image.</p>
						</div>
					</div>

					{isPublishing && (
						<div className="space-y-2 rounded-lg bg-sky-50 p-4" aria-live="polite">
							<div className="flex items-center justify-between text-sm font-medium text-sky-900">
								<span>{publishStatus === "uploading" ? "Upload progress" : "Video processing"}</span>
								<span>{publishStatus === "uploading" ? `${uploadProgress}%` : "In progress"}</span>
							</div>
							<div className="h-2 overflow-hidden rounded-full bg-sky-100">
								<div
									className="h-full rounded-full bg-sky-600 transition-[width] duration-300"
									style={{ width: `${publishStatus === "uploading" ? uploadProgress : 100}%` }}
								/>
							</div>
							<p className="text-xs text-sky-700">{statusMessage}</p>
						</div>
					)}

					{(publishStatus === "success" || publishStatus === "error") && (
						<p className={`text-sm ${publishStatus === "success" ? "text-emerald-600" : "text-red-600"}`} aria-live="polite">
							{statusMessage}
						</p>
					)}

					<button
						type="submit"
						disabled={isPublishing}
						className="w-full rounded-lg bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
					>
						{isPublishing ? (publishStatus === "uploading" ? `Uploading ${uploadProgress}%` : "Processing...") : "Publish video"}
					</button>
				</form>
			</section>
		</main>
	)
}

export default UploadVideo