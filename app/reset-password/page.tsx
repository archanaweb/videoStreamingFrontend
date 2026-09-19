const ResetPasswordPage = () => {
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-10">
            <section className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-sm shadow-slate-200">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-semibold text-slate-900">Reset Password</h1>
                    <p className="mt-3 text-sm text-slate-500">Enter your new password to secure your account.</p>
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

                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                            New password
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter new password"
                            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-slate-700">
                            Confirm password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            placeholder="Repeat new password"
                            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                        Reset Password
                    </button>
                </form>

                <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    <p>
                        Need help? Contact support if you have trouble resetting your password.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default ResetPasswordPage;
