'use client'
import api from "@/app/services/api"
import { useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"
import { useGoogleLogin } from "@react-oauth/google"

interface GoogleAuthResult {
    code?: string
    error?: string
}

interface Data {
    username: string
    email: string
    password: string
}

const Login = () => {

    const responseGoogle = async(authResult: GoogleAuthResult): Promise<void> => {
        try {
            if(authResult['code']){
                const result = await api.get(`/users/google?code=${authResult['code']}`);
                const {fullName, email, avatar} = result.data.user;
                console.log("google login result", result)
                
            }
            console.log("google respones code",authResult)
            console.log("google respones code...",authResult['code'])
        } catch (error) {
            console.log("Error while fetching code from google auth..", error)
        }
    }

    const googleLogin = useGoogleLogin({
        onSuccess: responseGoogle,
        onError: responseGoogle,
        flow: "auth-code"
    })

    type Data = {
        username: string
        email: string
        password: string
    }
    const [userData, setUserData] = useState<Data>({
        username: "",
        email: "",
        password: ""
    })

    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserData({
            ...userData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: any)=> {
        e.preventDefault()
        try {
            const response = await api.post("/users/login", userData)
            console.log(response?.data)
            toast.success(response?.data?.message)
            if(response.data.statusCode === 200){
                router.push("/pages/home")
            }
            
        } catch (error: any) {
            console.log( error.response.data.message)
            toast.error(error.response?.data?.message || "Something went wrong")  
        }
    }


    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
            <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h1 className="mb-4 text-2xl font-semibold text-slate-900">Log In</h1>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label htmlFor="username" className="block text-sm font-medium text-slate-700">
                            Username
                        </label>
                        <input 
                            type="text" 
                            id="username" 
                            name="username" 
                            value={userData.username}
                            onChange={handleChange}
                            required
                            className="w-full rounded border border-slate-200 px-2 py-2 text-slate-900 focus:border-sky-300 focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            value={userData.email}
                            onChange={handleChange}
                            className="w-full rounded border border-slate-200 px-2 py-2 text-slate-900 focus:border-sky-300 focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input 
                            type="text" 
                            id="password" 
                            name="password" 
                            value={userData.password}
                            onChange={handleChange}
                            required
                            className="w-full rounded border border-slate-200 px-2 py-2 text-slate-900 focus:border-sky-300 focus:outline-none"
                        />
                    </div>
                    <button type="submit" className="w-full bg-sky-600 p-3 rounded text-white hover:bg-sky-700 transition focus:outline-none cursor-pointer font-medium">Submit</button>
                </form>
                <div className="pt-2 flex justify-center items-center">
                    <button 
                        type="button" 
                        className="border rounded p-2 font-medium text-base cursor-pointer"
                        onClick={googleLogin}
                    >
                            Login with GOOGLE
                    </button>
                </div>
            </section>
        </main>
    )
}

export default Login