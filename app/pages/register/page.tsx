"use client";

import api from "@/app/services/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const Register = () => {

    type UserData = {
        username: string
        email: string
        fullName: string
        password: string
        avatar: File | null
        coverImage: File | null
    }
    const [userData, setUserData] = useState<UserData>({
        username: "",
        email: "",
        password: "",
        fullName: "",
        avatar: null,
        coverImage: null
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=> {
        setUserData({
            ...userData,
            [e.target.name]: e.target.value
        })
        console.log("input field:",  [e.target.name], e.target.value)
    }
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setUserData({
            ...userData,
            [e.target.name]: e.target.files[0],
            });
        }
        console.log("file:", "hello")
        console.log("file:", e.target.name)
    };

    const router = useRouter()

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("username", userData.username);
        formData.append("email", userData.email);
        formData.append("fullName", userData.fullName);
        formData.append("password", userData.password);

        if (userData.avatar) {
            formData.append("avatar", userData.avatar);
        }
        if (userData.coverImage) {
            formData.append("coverImage", userData.coverImage);
        }

        console.log("formData",formData)

        try {
            const response = await api.post("/users/register", formData);

            console.log("userRes",response);
            console.log("userResdata",response?.data);
            toast.success(response.data?.message || "Successfully created")
            if(response.data.statusCode === 200){
                router.push("/pages/login")
            }

            } catch (error: any) {
                console.log("userErr",error);
                toast.error(error.response?.data?.message || "Something went wrong")
            }          
        };
    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
            <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h1 className="mb-6 text-2xl font-semibold text-slate-900">Create an account</h1>

                <form 
                    onSubmit={handleSubmit}
                    className="space-y-5">
                    <div className="space-y-2">
                        <label htmlFor="username" className="block text-sm font-medium text-slate-700">
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            value={userData?.username}
                            onChange={handleChange}
                            placeholder="Enter your username"
                            required
                            className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-2 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={userData?.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-2 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
                            Full Name
                        </label>
                        <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            value={userData?.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-2 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="avatar" className="block text-sm font-medium text-slate-700">
                            Avatar
                        </label>
                        <input
                            id="avatar"
                            name="avatar"
                            type="file"
                            onChange={handleFileChange}
                            accept="image/*"
                            required
                            className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-2 text-slate-900 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-700"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="coverImage" className="block text-sm font-medium text-slate-700">
                            Cover Image
                        </label>
                        <input
                            id="coverImage"
                            name="coverImage"
                            type="file"
                            onChange={handleFileChange}
                            accept="image/*" 
                            className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-2 text-slate-900 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-700"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={userData?.password}
                            onChange={handleChange}
                            placeholder="Enter a password"
                            required
                            className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-2 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                        Register
                    </button>
                    <p className="text-center">If already registed, <Link className="text-sky-600 font-medium" href="./login"> SIGN IN </Link></p>
                </form>
            </section>
        </main>
    )
}

export default Register