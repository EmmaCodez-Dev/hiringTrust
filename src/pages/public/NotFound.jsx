import {Link, useNavigate} from 'react-router-dom'
import {SearchX} from 'lucide-react'

const NotFound = () => {
    const navigate = useNavigate()

    return (
        // Not Found Page
        <main className="flex min-h-[100vh] items-center justify-center bg-paper px-5  pt-5">
            {/* Card Section */}
            <section className="w-full max-w-md rounded-2xl border border-line bg-white p-6 text-center md:p-10">
                {/* Icon Section */}
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-mint text-trust">
                    <SearchX size={32}/>
                </div>

                {/* Text Section */}
                <p className="mt-4 text-5xl font-bold text-trust md:text-6xl">404</p>
                <h1 className="mt-2 text-2xl font-bold text-ink">Page not found</h1>
                <p className="mt-2 text-sm text-muted">
                    This page doesn't exist or has been moved.
                </p>

                {/* Actions Section */}
                <div className="mt-6 flex flex-col gap-3 md:flex-row md:justify-center">
                    <Link to="/" className="rounded-lg bg-trust px-5 py-2 font-semibold text-white">
                        Go home
                    </Link>
                    <Link to="/find-jobs" className="rounded-lg border border-line px-5 py-2 font-semibold text-ink">
                        Find jobs
                    </Link>
                </div>

                <button type="button" onClick={() => navigate(-1)} className="mt-4 cursor-pointer text-sm text-muted underline">
                    Go back
                </button>
            </section>
        </main>
    )
}

export default NotFound