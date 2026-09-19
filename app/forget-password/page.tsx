const ForgetPasswordPage = () => {
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-10">
            <section className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-sm shadow-slate-200">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-semibold text-slate-900">Forgot Password?</h1>
                    <p className="mt-3 text-sm text-slate-500">
                        Enter your email address and we’ll send you a link to reset your password.
                    </p>
                </div>

                <form className="space-y-6">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                            Email address
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                        Send reset link
                    </button>
                </form>

                <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    <p>
                        Check your inbox after submitting. If you do not receive the email, check your spam folder.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default ForgetPasswordPage;
