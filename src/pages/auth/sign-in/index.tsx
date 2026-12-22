import type { SignInReq } from "@/interfaces/request/auth.req"
import { addToast, Button, Checkbox, Input } from "@heroui/react"
import { Eye, EyeOff, Key, User2 } from "lucide-react"
import { useEffect, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import { FaGithub } from "react-icons/fa6"
import Google from "@/assets/images/google.webp"
import useAuthStore from "@/stores/auth.store"

const initialData: SignInReq = {
    username: "",
    password: ""
}

type SignInFieldErrors = Partial<Record<keyof SignInReq, string>>;
type TouchedFields = Partial<Record<keyof SignInReq, boolean>>;

export default function SignIn() {
    const navigate = useNavigate()
    const saveToStorage = useAuthStore((state) => state.createStorage)
    const { user, csrftoken, isRemember } = useAuthStore()

    const [remember, setRemember] = useState<boolean>(false)
    const [ form, setForm ] = useState<SignInReq>(initialData)
    const [touched, setTouched] = useState<TouchedFields>({});
    const [ formError, setFormError ] = useState<SignInFieldErrors>()
    const [ showPassword, setShowPassword ] = useState<boolean>(false)
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    useEffect(() => {
        if (user && csrftoken && isRemember) {
            navigate("/")
        }
    }, [])

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const fieldName = name as keyof SignInReq;
        setForm((prev) => {
            const nextForm = {
                ...prev,
                [fieldName]: value
            }

            if (touched[fieldName]) {
                const nextErrors = validate(nextForm);
                setFormError((prevErr) => ({
                    ...prevErr,
                    [fieldName]: nextErrors[fieldName],
                }));
            }
            return nextForm
        })
    }
    

    const validate = (values: SignInReq): SignInFieldErrors => {
        const errors: SignInFieldErrors = {}
        const username = values.username.trim();
        if (!username) {
            errors.username = "Username is required";
        } else if (username.length < 3) {
            errors.username = "Username must be at least 3 characters";
        }

        if (!values.password) {
            errors.password = "Password is required";
        } else if (values.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }

        return errors;
    }

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
        const fieldName = e.target.name as keyof SignInReq;

        setTouched((prev) => ({
            ...prev,
            [fieldName]: true,
        }));

        const fieldErrors = validate(form);
        setFormError((prev) => ({
            ...prev,
            [fieldName]: fieldErrors[fieldName],
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setTouched({
            username: true,
            password: true,
        });

        const errors = validate(form);
        setFormError(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        setIsSubmitting(true);
        try {
            // Ganti dengan service/API sign-in kamu, contoh:
            // const res = await signInApi({
            //   ...form,
            //   username: form.username.trim(),
            // });
            addToast({
                title: "Sign in berhasil",
                description: "Selamat datang kembali.",
                color: "success",
            });
            setTimeout(() => {
                saveToStorage(
                    {
                        user: {
                            id: "dddd",
                            name: "Alex",
                            role: "ADMIN"
                        },
                        permissions: ["/"],
                        csrf: "21331231"
                    },
                    remember
                )
                navigate("/")
            }, 1000)

        } catch (error) {
            const message =
            error instanceof Error ? error.message : "Gagal masuk, coba lagi.";

            addToast({
                title: "Sign in gagal",
                description: message,
                color: "danger",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <div className="space-y-4">
                <div className="space-y-1 mb-12">
                    <h1 className="font-extrabold md:text-2xl text-xl">Welcome back</h1>
                    <p className="italic text-gray-600 md:text-sm text-xs">Sign in to access your dashboard</p>
                </div>
                <form onSubmit={handleSubmit} noValidate className="md:space-y-6 space-y-4">
                    <div className="space-y-8">
                        <Input
                            label={
                                <div>Username</div>
                            }
                            startContent={<User2 size={16} className="text-gray-500 mb-0.5" />}
                            placeholder="Your username here"
                            value={form.username}
                            name="username"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            variant="bordered"
                            radius="sm"
                            labelPlacement="outside"
                            isInvalid={Boolean(touched.username && formError?.username)}
                            errorMessage={touched.username ? formError?.username : undefined}
                            classNames={{
                                label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                input: "text-xs"
                            }}
                        />
                        <Input
                            label={
                                <div>Password</div>
                            }
                            startContent={<Key size={16} className="text-gray-500 mb-0.5" />}
                            placeholder="**********"
                            type={showPassword ? "text" : "password"}
                            value={form.password}
                            name="password"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={Boolean(touched.password && formError?.password)}
                            errorMessage={touched.password ? formError?.password : undefined}
                            endContent={
                                <Button
                                    isIconOnly
                                    size="sm"
                                    onPress={() => setShowPassword(!showPassword)}
                                    variant="light"
                                >
                                    {showPassword ? <Eye size={14} /> : <EyeOff size={14} />}
                                </Button>
                            }
                            labelPlacement="outside"
                            variant="bordered"
                            radius="sm"
                            classNames={{
                                label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                input: "text-xs"
                            }}
                        />
                    </div>
                    <div className="flex items-center justify-between md:text-sm text-xs">
                        <Checkbox
                            isSelected={remember}
                            onValueChange={setRemember}
                            size="sm"
                            classNames={{
                                label: "md:text-sm text-xs"
                            }}
                        >Remember me</Checkbox>
                        <Link to={"/auth/forgot-password"} className="text-primary underline hover:text-primary/80 hover:underline duration-300">Forgot Password</Link>
                    </div>
                    <Button type="submit" color="secondary" className="w-full text-xs" radius="sm" isLoading={isSubmitting}>
                        Sign In
                    </Button>
                </form>
                <div className="relative text-center my-4 before:content-[''] before:absolute before:inset-x-0 before:top-1/2 before:-translate-y-1/2 before:h-px dark:before:bg-white before:bg-black">
                    <span className="relative z-10 bg-surface px-3 md:text-sm text-xs">
                        or sign in with
                    </span>
                </div>
                
                <div className="grid grid-cols-2 space-x-2">
                    <Button
                        size="sm"
                        startContent={
                            <img src={Google} loading="lazy" width={14} height={14} />
                        }
                        className="border-2 border-black/20 py-4 bg-white text-black font-medium"
                        variant="bordered"
                    >
                        Google
                    </Button>
                    <Button
                        size="sm"
                        startContent={
                            <FaGithub size={14} className="text-white" />
                        }
                        className="bg-black text-white py-4 border-2 border-white font-medium"
                        variant="bordered"
                    >
                        Github
                    </Button>
                </div>

                <div className="text-center md:text-xs text-[10px]">
                    Don't have an account ? <Link className="text-primary font-semibold hover:text-primary/80 hover:underline duration-300" to={"/auth/sign-up"}>Sign Up</Link>
                </div>
            </div>
        </>
    )
}