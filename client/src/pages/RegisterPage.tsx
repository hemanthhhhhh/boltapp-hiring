import React, { use, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_BASE_URL

const RegisterPage = () => {

    const [form, setForm] = useState({ email: '', firstName: '', lastName: '' });
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const [code, setCode] = useState(null);

    function handleChange(e: any) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e: any) {
        e.preventDefault();
        setStatus("Submitting");
        setError('');

        try {
            const res = await fetch(`${API_BASE}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error);
            }

            setStatus('Submitted');
            setCode(data.codeHash);
        }
        catch (error:any) {
            setError(error.message);
            setStatus('error');
        }
    }

    if (status === 'Submitted') {
        return (
            <div className="p-6 text-center">
                <h2 className="text-2xl font-bold mb-2">Form Submitted</h2>
                <p className="text-gray-600 mb-2">Save the code - You need it in future</p>
                <div className="font-bold text-lg">{code}</div>
            </div>
        )
    }

    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="register-form max-w-md mx-auto p-6 space-y-4"
            >
                <h2 className="text-2xl font-bold mb-4">Create an account</h2>

                <label className="block">
                    Email
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full mt-1 p-2 border border-gray-300 rounded"
                    />
                </label>

                <label className="block">
                    First name
                    <input
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                        className="w-full mt-1 p-2 border border-gray-300 rounded"
                    />
                </label>

                <label className="block">
                    Last name
                    <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                        className="w-full mt-1 p-2 border border-gray-300 rounded"
                    />
                </label>

                {status === 'error' && <p className="text-red-500">{error}</p>}

                <button
                    type='submit'
                    disabled={status === 'Submitting'}
                    className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                >
                    {status === 'Submitting' ? 'Registering...' : 'Register'}
                </button>
            </form>
        </>
    )
}

export default RegisterPage
