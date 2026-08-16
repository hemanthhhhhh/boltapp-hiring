import { useEffect, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_BASE_URL

interface User {
    _id: string,
    firstName: string, 
    lastName: string,
    email: string
}

function checkEmail(email: any) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const CheckoutForm = () => {

    const [form, setForm] = useState({ email: '', phone: '', shippingAddress: '' });
    const [emailIsValid, setEmailIsValid] = useState(false);
    const [checkingEmail, setCheckingEmail] = useState(false);
    const [checkedEmail, setCheckedEmail] = useState('')
    const [showLoginModal, setShowLoginModal] = useState(false);

    const [verifyCode, setVeryifyCode] = useState(false);
    const [verifyError, setVerifyError] = useState('')
    const [inputCode, setInputCode] = useState('');
    const [loggedInUser, setLoggedInUser] = useState<User | null>(null)

    function handleChange(e: any) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    useEffect(() => {
        const valid = checkEmail(form.email)

        setEmailIsValid(valid)

        if (!valid) {
            setShowLoginModal(false)
            setCheckedEmail('')  // 158398
            setVerifyError('')
            setInputCode('')
        }

    }, [form.email])

    useEffect(() => {
        if (!emailIsValid) return

        async function checkEmail() {
            setCheckingEmail(true);

            try {
                const res = await fetch(`${API_BASE}/auth/check-email?email=${encodeURIComponent(form.email)}`)
                const data = await res.json();

                setCheckedEmail(form.email);

                if (res.ok && data.registered) {
                    setShowLoginModal(true)
                }
            }
            catch (err) {
                console.error(err)
            }
            finally {
                setCheckingEmail(false)
            }
        }
        checkEmail()
    }, [emailIsValid, form.email, checkedEmail])

    async function handleVerifyCode() {

        setVeryifyCode(true);
        setVerifyError('')

        try {
            const res = await fetch(`${API_BASE}/auth/verify-code`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: form.email, code: inputCode })
            })
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error)
            }

            setLoggedInUser(data.user)
            setShowLoginModal(false);
            setInputCode('')
        }
        catch (err: any) {
            setVerifyError(err.message)
        }
        finally {
            setVeryifyCode(false)
        }
    }

    function handleSkip() {
        setShowLoginModal(false);
        setInputCode('')
        setVerifyError('')
    }

    const [submitting, setSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');
    const [submitError, setSubmitError] = useState('');

    async function handleSubmit(e:any) {
        e.preventDefault();
        setSubmitting(true);
        setSubmitStatus('');
        setSubmitError('');

        try {
            const res = await fetch(`${API_BASE}/checkout`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: form.email,
                    phone: form.phone,
                    shippingAddress: form.shippingAddress,
                    userId: loggedInUser ? loggedInUser._id : null,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Submission failed');
            }

            setSubmitStatus('success');
            setForm({ email: '', phone: '', shippingAddress: '' });
        } catch (err: any) {
            setSubmitError(err.message);
            setSubmitStatus('error');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto p-6 space-y-5"
        >
            {loggedInUser && (
                <h3>Welcome back {loggedInUser.firstName} {loggedInUser.lastName}</h3>
            )}
            <label className="block">
                <span className="block mb-1 font-medium text-gray-700">
                    Email
                </span>

                <input
                    type='email'
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {form.email && (
                    <span className={`text-sm ${emailIsValid ? 'text-green-600' : 'text-red-500'}`}>
                        {emailIsValid ? 'Valid Email' : 'Enter complete email address'}
                    </span>
                )}
                {checkingEmail && <span>Checking...</span>}
            </label>

            <label className="block">
                <span className="block mb-1 font-medium text-gray-700">
                    Phone
                </span>

                <input
                    type='tel'
                    name='phone'
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </label>

            <label className="block">
                <span className="block mb-1 font-medium text-gray-700">
                    Shipping Address
                </span>

                <input
                    type='text'
                    name='shippingAddress'
                    value={form.shippingAddress}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </label>

            {submitStatus === 'success' && <p className="success-text">Order submitted! Thank you.</p>}
            {submitStatus === 'error' && <p className="error-text">{submitError}</p>}

            <button
                type='submit'
                className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                disabled={submitting}
            >
                  {submitting ? 'Submitting...' : 'Submit'}
            </button>

            {showLoginModal && (
                <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                            Welcome back!
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Enter your 6-digit code to log in.
                        </p>

                        <div className="mt-5 space-y-4">
                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                value={inputCode}
                                onChange={(e) => setInputCode(e.target.value)}
                                placeholder="123456"
                                required
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-center text-lg tracking-widest outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />

                            {verifyError && (
                                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                                    {verifyError}
                                </p>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={handleVerifyCode}
                                    disabled={verifyCode}
                                    className="flex-1 rounded-lg bg-blue-500 px-4 py-3 font-medium text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {verifyCode ? 'Verifying...' : 'Log in'}
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSkip}
                                    className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
                                >
                                    Skip
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </form>
    )
}


export default CheckoutForm