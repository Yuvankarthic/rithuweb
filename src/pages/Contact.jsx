import { useState } from 'react';

const infoCards = [
    {
        icon: 'alternate_email',
        title: 'Email Us',
        desc: 'Our friendly team is here to help.',
        action: 'hello@drapora.com',
        href: 'mailto:hello@drapora.com',
    },
    {
        icon: 'call',
        title: 'Call Us',
        desc: 'Mon–Fri from 9am to 6pm.',
        action: '+1 (555) 000-0000',
        href: 'tel:+15550000000',
    },
    {
        icon: 'location_on',
        title: 'Visit Us',
        desc: 'Come say hello at our flagship.',
        action: '100 Fashion Ave, New York',
        href: '#',
    },
];

export default function Contact() {
    const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: 'General Inquiry', message: '' });
    const [sent, setSent] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!form.firstName.trim()) e.firstName = 'Required';
        if (!form.email.trim() || !form.email.includes('@')) e.email = 'Valid email required';
        if (!form.message.trim()) e.message = 'Required';
        return e;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        setSent(true);
    };

    return (
        <main>
            {/* Hero */}
            <section className="bg-gradient-to-br from-primary to-teal-700 py-20 px-6 text-center">
                <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-3">We'd love to hear from you</p>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    Let's start a <span className="text-white/80">conversation</span>
                </h1>
                <p className="text-white/70 max-w-xl mx-auto text-lg leading-relaxed">
                    Have a question about an order, a product, or just want to say hi? Our team is always ready to help.
                </p>
            </section>

            <div className="max-w-7xl mx-auto px-6 py-16">
                {/* Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {infoCards.map(({ icon, title, desc, action, href }) => (
                        <div key={title} className="bg-white rounded-2xl border border-primary/10 shadow-sm p-8 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-5">
                                <span className="material-symbols-outlined text-primary">{icon}</span>
                            </div>
                            <h3 className="text-lg font-black text-slate-900 mb-1">{title}</h3>
                            <p className="text-slate-400 text-sm mb-3">{desc}</p>
                            <a href={href} className="text-primary font-bold text-sm hover:underline">{action}</a>
                        </div>
                    ))}
                </div>

                {/* Form */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="bg-white rounded-3xl border border-primary/10 shadow-xl p-10">
                        {sent ? (
                            <div className="text-center py-10">
                                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                                    <span className="material-symbols-outlined text-green-500 text-4xl filled">check_circle</span>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-2">Message Sent!</h3>
                                <p className="text-slate-400 mb-6">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                                <button
                                    onClick={() => { setSent(false); setForm({ firstName: '', lastName: '', email: '', subject: 'General Inquiry', message: '' }); }}
                                    className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary-dark"
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-black text-slate-900 mb-8">Send Us a Message</h2>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-600 mb-1.5">First Name *</label>
                                            <input
                                                type="text"
                                                value={form.firstName}
                                                onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                                                placeholder="Jane"
                                                className={`w-full px-4 py-3 rounded-xl bg-bg-light border text-sm outline-none transition-all ${errors.firstName ? 'border-red-400 focus:border-red-400' : 'border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20'}`}
                                            />
                                            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-600 mb-1.5">Last Name</label>
                                            <input
                                                type="text"
                                                value={form.lastName}
                                                onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                                                placeholder="Doe"
                                                className="w-full px-4 py-3 rounded-xl bg-bg-light border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm outline-none transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 mb-1.5">Email Address *</label>
                                        <input
                                            type="email"
                                            value={form.email}
                                            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                            placeholder="jane@email.com"
                                            className={`w-full px-4 py-3 rounded-xl bg-bg-light border text-sm outline-none transition-all ${errors.email ? 'border-red-400' : 'border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20'}`}
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 mb-1.5">Subject</label>
                                        <select
                                            value={form.subject}
                                            onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl bg-bg-light border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm outline-none transition-all"
                                        >
                                            {['General Inquiry', 'Order Support', 'Returns & Refunds', 'Product Question', 'Feedback'].map(s => (
                                                <option key={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 mb-1.5">Message *</label>
                                        <textarea
                                            rows={5}
                                            value={form.message}
                                            onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                                            placeholder="Tell us how we can help..."
                                            className={`w-full px-4 py-3 rounded-xl bg-bg-light border text-sm outline-none transition-all resize-none ${errors.message ? 'border-red-400' : 'border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20'}`}
                                        />
                                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-primary text-white rounded-2xl font-black text-base hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
                                    >
                                        Send Message
                                        <span className="material-symbols-outlined">send</span>
                                    </button>
                                </form>
                            </>
                        )}
                    </div>

                    {/* Info Panel */}
                    <div className="space-y-6">
                        {/* Hours */}
                        <div className="bg-white rounded-2xl border border-primary/10 p-8">
                            <h3 className="text-xl font-black text-slate-900 mb-5 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">schedule</span>
                                Business Hours
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
                                    { day: 'Saturday', hours: '10:00 AM – 4:00 PM' },
                                    { day: 'Sunday', hours: 'Closed' },
                                ].map(({ day, hours }) => (
                                    <div key={day} className="flex justify-between text-sm">
                                        <span className="text-slate-500 font-medium">{day}</span>
                                        <span className={`font-bold ${hours === 'Closed' ? 'text-red-400' : 'text-slate-800'}`}>{hours}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQ */}
                        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8">
                            <h3 className="text-lg font-black text-slate-900 mb-4">Common Questions</h3>
                            <div className="space-y-4">
                                {[
                                    { q: 'How long does shipping take?', a: '3–5 business days standard, 1–2 days express.' },
                                    { q: 'What is your return policy?', a: '30 days, no questions asked, for unworn items.' },
                                    { q: 'Are your products authentic?', a: 'Yes — 100% genuine with authenticity guarantee.' },
                                ].map(({ q, a }) => (
                                    <div key={q}>
                                        <p className="text-sm font-bold text-slate-900 mb-1">{q}</p>
                                        <p className="text-xs text-slate-500 leading-relaxed">{a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
