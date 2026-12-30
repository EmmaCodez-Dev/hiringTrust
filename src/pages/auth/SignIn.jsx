import Button from "../../Components/ui/Button.jsx";
import {Link, useNavigate} from "react-router-dom";
import {API} from "../../data/api.js";
import {Dot} from "lucide-react";
import {useState} from "react";
import {toast} from "sonner";
import { useAuth } from "../../context/AuthContext.jsx";
//////////////
const inputClass = 'mt-1 w-full rounded-[10px] border-2 border-line p-[8px_13px] outline-none placeholder:text-sm focus:border-trust'
const labelClass = 'mt-3 block font-semibold text-ink'

const SignIn = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    //Loader
    const [loading, setLoading] = useState(false);

    // Fetch Data
    const handleSubmit = async (ev) => {
        ev.preventDefault();

        const form = ev.currentTarget
        const data = Object.fromEntries(new FormData(form));

        //try-catch

        try {
            setLoading(true);
            const res = await fetch(API.users);

            if (!res.ok) {
                throw new Error('Email or password is wrong. Try again or reset your password')
            }

            const users = await res.json();
            const user = users.find((item) => item.email.toLowerCase() === data.email.toLowerCase() && item.password === data.password)

            if (!user) {
                toast.error("Invalid email or password.");
                return;
            }

            // saved loggedIn
            const {password, ...safeUser}=user;
            login(safeUser);
            toast.success('welcome back!')

            form.reset()

            if (user.role === "developer") {
                navigate("/developer/dashboard");
            } else if (user.role === "employer") {
                navigate("/employer/dashboard");
            } else {
                toast.error("Account role not recognised.");
            }
            // const {password, ...safeUser} = user;
            //
            // localStorage.setItem("user", JSON.stringify(safeUser));
            //
            // // authentication changed
            // window.dispatchEvent(new Event("auth-change"));
            //
            // toast.success("Welcome back!");
            //
            // form.reset();

            if (user.role === 'developer') {
                navigate('/developer/dashbaord');
            } else if (user.role === 'employer') {
                navigate('/employer/dashbaord');
            } else {
                toast.error("Account role not recognised.");
            }


        } catch (err) {
            toast.error(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (<main className={'mx-auto h-screen bg-paper px-4 pt-10 sm:h-110 md:h-150 md:px-12.5'}>

        <section className={'mb-400 rounded-2xl border border-line bg-white p-[20px_15px] md:mx-auto md:w-[35%]'}>
            <h1 className={'text-2xl font-bold text-ink'}>Sign in</h1>
            <p className={'text-muted'}>Welcome back.</p>


            <form onSubmit={handleSubmit}>

                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                    id="email"
                    type="email"
                    name={'email'}

                    required
                    placeholder={'you@gmail.com'}
                    className={inputClass}
                />

                <label htmlFor="password" className={labelClass}>Password</label>
                <input
                    id="password"
                    type="password"
                    name={'password'}
                    required

                    minLength={6}
                    placeholder={'••••••••'}
                    className={inputClass}
                />

                <Button type={'submit'} className={`mt-5 ${loading && 'bg-ink'} px-[30px] py-[11px] text-sm`}>
                    {loading ? 'Signing in' : 'Sign in'}
                </Button>

                <div className={'mt-8 flex text-sm'}>
                    <Link to={'forgot-password'} className={'text-muted'}>Forgot password?</Link>
                    <Dot className={'text-muted'}/>
                    <Link to='/sign-up' className={'text-trust'}>Create account</Link>
                </div>

            </form>
        </section>

    </main>);
};

export default SignIn;
