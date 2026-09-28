import { Form, Link } from 'react-router-dom';

// Design-only: visual step 2 of the reset flow (enter the 6-digit code).
const VerifyOtpPage = () => {
    return (
        <div className="mx-auto flex min-h-[70dvh] w-full max-w-md flex-col justify-center py-12">
            <div className="animate-fade-up rounded-xl bg-gray-800 p-6 shadow-xl shadow-black/20 sm:p-8">
                <div className="mb-8 text-center">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary-400">
                        Check your inbox
                    </p>

                    <h1 className="font-display text-3xl font-bold tracking-tight text-gray-100">
                        Enter reset code
                    </h1>

                    <p className="mt-2 text-sm leading-relaxed text-gray-400">
                        We sent a 6-digit code to your email. It expires in 10 minutes.
                    </p>
                </div>

                <Form method="post" className="space-y-5">
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                        {[0, 1, 2, 3, 4, 5].map((index) => (
                            <input
                                key={index}
                                type="text"
                                name={`otp-${index}`}
                                maxLength={1}
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                aria-label={`Digit ${index + 1}`}
                                className="h-12 w-11 rounded-md border border-gray-700 bg-gray-900 text-center text-xl font-semibold text-gray-100 transition focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 sm:h-14 sm:w-12"
                            />
                        ))}
                    </div>

                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-md bg-primary-500 px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-primary-400 active:scale-[0.98]"
                    >
                        Verify code
                    </button>
                </Form>

                <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-gray-500">
                    <span className="h-px flex-1 bg-gray-700" />
                    or
                    <span className="h-px flex-1 bg-gray-700" />
                </div>

                <p className="text-center text-sm text-gray-400">
                    Didn&apos;t get it?{' '}
                    <button
                        type="button"
                        className="cursor-pointer font-medium text-primary-400 transition hover:text-primary-300"
                    >
                        Resend code
                    </button>
                </p>

                <p className="mt-3 text-center text-sm text-gray-400">
                    <Link
                        to="/login"
                        className="font-medium text-primary-400 transition hover:text-primary-300"
                    >
                        Back to sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default VerifyOtpPage;
