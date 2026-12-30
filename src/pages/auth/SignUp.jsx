import Button from "../../Components/ui/Button.jsx";
import {Link, useNavigate} from "react-router-dom";
import {useState} from "react";
import {site} from "../../data/site.js";
import {API} from "../../data/api.js";
import {toast} from "sonner";

const inputClass = 'mt-1 w-full rounded-[10px] border-2 border-line p-[8px_13px] outline-none placeholder:text-sm focus:border-trust'
const labelClass = 'mt-3 block font-semibold text-ink'
const SignUp = () => {
    const navigate = useNavigate();

    const [role, setRole] = useState(site.roles[0]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        // input values
        const formData = new FormData(ev.currentTarget);
        // FormData JS object
        const data = Object.fromEntries(formData.entries())

        // selected role
        data.role = role;

        // Try-Catch
        try {
            setLoading(true);
            const res = await fetch(API.users,

                {
                    method: "POST", headers: {
                        "Content-Type": "application/json",
                    }, body: JSON.stringify(data)
                });

            if (!res.ok) {
                throw new Error("Failed to create account");
            }

            navigate('/sign-in')
            ev.currentTarget.reset();
            setRole(site.roles[0].value);
        } catch (err) {
            console.error(err.message)
        } finally {
            setLoading(false);
        }

    }

    return (<main className={'mx-auto h-screen bg-paper px-4 pt-10 sm:h-110 md:h-150 md:px-12.5'}>

        <section className={'mb-400 rounded-2xl border border-line bg-white p-[20px_15px] md:mx-auto md:w-[35%]'}>
            <h1 className={'text-2xl font-bold text-ink'}>Create your account</h1>
            <p className={'mt-1 text-sm text-muted'}>Choose how you will use HiringTrust</p>
            {/*Role Buttons*/}
            <section className="mt-3 flex gap-2 [&>Button]:px-0 [&>Button]:py-2 [&>Button]:text-sm">
                {site.roles.map((item) => (<Button
                    key={item}
                    variant={role === item ? 'primary' : 'secondary'}
                    className="w-1/2"
                    onClick={() => setRole(item)}
                >
                    {item === 'developer' ? 'I am a developer' : 'I am hiring'}
                </Button>))}
            </section>
            {/*Form*/}
            <form onSubmit={handleSubmit}>

                <label htmlFor="fullName" className={labelClass}> Full Name</label>
                <input
                    id={'fullName'}
                    type="text"
                    name={'fullName'}
                    placeholder={'John Doe'}
                    className={inputClass}/>

                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                    id={'email'}
                    type="email"
                    name={'email'}
                    required
                    placeholder={'johndoe@gmail.com'}
                    className={inputClass}/>


                <label htmlFor="password" className={labelClass}>Password</label>
                <input
                    id={'password'}
                    type="password"
                    name={'password'}
                    minLength={6}
                    required
                    placeholder={'At least 6 characters'}
                    className={inputClass}/>


                <div className={'mt-2 text-sm'}>
                    <Button type={'submit'} className={'mr15 mt-5 px-[30px] py-[11px] text-sm'}>{loading ? 'Creating account' : 'Create account'}</Button>


                </div>
                <p className={'mt-5 flex gap-4 text-sm'}>
                    Already have an account?
                    <Link to='/sign-in' className={'text-trust'}>Sign in</Link>
                </p>
            </form>

        </section>


    </main>);
};

export default SignUp;