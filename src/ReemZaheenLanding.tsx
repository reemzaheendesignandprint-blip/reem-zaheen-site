"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshDistortMaterial, ContactShadows } from "@react-three/drei";
import { ChevronRight, Phone, Monitor, Package, Sparkles, ShieldCheck } from "lucide-react";

function FloatingEngine() {
    const ref = useRef<any>(null);

    useFrame((state, delta) => {
        if (!ref.current) return;
        ref.current.rotation.y += delta * 0.18;
        ref.current.rotation.x = state.mouse.y * 0.18;
        ref.current.rotation.z = state.mouse.x * 0.15;
        ref.current.position.x = state.mouse.x * 1.2;
        ref.current.position.y = -state.mouse.y * 0.7;
    });

    return (
        <group ref={ref} position={[0, 0.5, 0]}>
            <mesh castShadow receiveShadow>
                <torusKnotGeometry args={[1.4, 0.28, 220, 32]} />
                <MeshDistortMaterial color="#f7b433" roughness={0.16} metalness={0.98} distort={0.9} speed={2} />
            </mesh>

            <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[3.2, 3.2, 0.08, 64]} />
                <meshStandardMaterial color="#0f1a28" transparent opacity={0.62} />
            </mesh>
        </group>
    );
}

export default function ReemZaheenLanding() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-brand-900 text-white">
            <Canvas className="fixed inset-0 z-0" camera={{ position: [0, 0, 12], fov: 44 }}>
                <ambientLight intensity={0.35} />
                <spotLight position={[12, 14, 6]} intensity={1.6} angle={0.23} penumbra={0.5} castShadow />
                <Suspense fallback={null}>
                    <FloatingEngine />
                    <Environment preset="warehouse" />
                    <ContactShadows position={[0, -2.3, 0]} opacity={0.45} scale={20} blur={2.8} />
                </Suspense>
            </Canvas>

            <div className="relative z-10 px-6 py-8 lg:px-12">
                <header className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-6">
                        <a href="#contact" className="inline-flex items-center gap-4 rounded-full bg-white/5 px-4 py-3 text-white transition hover:bg-white/10 sm:px-5">
                            <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-yellow/10 p-2 text-brand-yellow shadow-md shadow-brand-yellow/10">
                                <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="8" y="8" width="48" height="48" rx="12" fill="currentColor" opacity="0.12" />
                                    <path d="M22 32h20M22 24h20M22 40h20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                                </svg>
                            </span>
                            <div className="hidden sm:block">
                                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white">Reem Zaheen</p>
                                <p className="text-xs uppercase tracking-[0.32em] text-slate-300">Design & Print</p>
                            </div>
                        </a>

                        <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow/85">Reem Zaheen Design & Print</p>
                        <h1 className="mt-3 max-w-3xl text-4xl font-black uppercase leading-tight tracking-wide text-white sm:text-5xl lg:text-6xl">
                            Bold Industrial creative for print, web, and digital solutions.
                        </h1>
                        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-200">
                            Mula sa custom na website hanggang sa premium print at installation, halos lahat ng kailangan mo para sa brand mo ay nandito.
                        </p>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-black/40 p-5 backdrop-blur-xl">
                        <p className="text-sm uppercase text-brand-yellow/90">Need a website?</p>
                        <p className="mt-3 text-lg font-semibold">
                            Custom digital experiences with printing, branding, and installation.
                        </p>
                        <div className="mt-5 flex items-center gap-3 text-sm">
                            <Phone className="h-5 w-5 text-brand-yellow" />
                            <span className="font-medium">09929387677</span>
                        </div>
                    </div>
                </header>

                <main className="mx-auto mt-12 max-w-6xl space-y-12">
                    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-3 rounded-full bg-brand-yellow/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-brand-yellow">
                                Creative Web + Print
                            </div>

                            <p className="max-w-xl text-lg leading-8 text-slate-200">
                                Reem Zaheen Design and Print builds powerful brand experiences that blend robust website development with premium print and installation services.
                            </p>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {[
                                    {
                                        title: "Responsive Websites",
                                        description: "Mobile-first sites that look flawless on phones, tablets, and desktops.",
                                    },
                                    {
                                        title: "Print & Branding",
                                        description: "Posters, flyers, business cards, labels, and packaging with strong visual impact.",
                                    },
                                    {
                                        title: "Custom Web Design",
                                        description: "Layout, content structure, at mobile compatibility para sa malinaw na online presence.",
                                    },
                                    {
                                        title: "Technical Support",
                                        description: "Printer installation, network setup, at support para tuloy-tuloy ang operasyon.",
                                    },
                                ].map((item) => (
                                    <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_-40px_rgba(0,0,0,0.45)]">
                                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                                        <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-3 rounded-full bg-brand-yellow px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 shadow-lg shadow-brand-yellow/20 transition hover:-translate-y-0.5"
                                >
                                    Start your website
                                    <ChevronRight className="h-4 w-4" />
                                </a>
                                <a
                                    href="#services"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-200 transition hover:border-brand-yellow/40"
                                >
                                    Explore services
                                </a>
                            </div>
                        </div>

                        <div className="rounded-[2rem] border border-white/10 bg-black/55 p-8 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.5)]">
                            <div className="rounded-3xl bg-brand-800 p-7">
                                <p className="text-sm uppercase tracking-[0.32em] text-brand-yellow/80">All-in-one creative package</p>
                                <div className="mt-8 space-y-6">
                                    {[
                                        {
                                            icon: Monitor,
                                            label: "Custom Layouts",
                                            detail: "Strategic website structure and brand-first visuals.",
                                        },
                                        {
                                            icon: Package,
                                            label: "Print-ready Artwork",
                                            detail: "Designs built for press, packaging, and brand materials.",
                                        },
                                        {
                                            icon: Sparkles,
                                            label: "Polished Execution",
                                            detail: "Gritty industrial detail with refined digital polish.",
                                        },
                                        {
                                            icon: ShieldCheck,
                                            label: "Reliable Support",
                                            detail: "Setup, maintenance, and technical assistance included.",
                                        },
                                    ].map((item) => (
                                        <div key={item.label} className="flex gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow/15 text-brand-yellow">
                                                <item.icon className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-semibold text-white">{item.label}</h4>
                                                <p className="mt-1 text-sm leading-6 text-slate-300">{item.detail}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-10 rounded-[2rem] border border-white/10 bg-black/50 p-8 lg:grid-cols-[1.4fr_0.9fr]">
                        <div className="space-y-5">
                            <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow/90">About this website</p>
                            <h2 className="text-3xl font-bold text-white">This website is the home for Reem Zaheen’s design and print expertise.</h2>
                            <p className="max-w-3xl text-base leading-8 text-slate-300">
                                It explains what the business offers, highlights sample work, and makes it easy for clients to contact the team. Every section is built to show a complete digital service—from branding and web design to printing, installation, and technical support.
                            </p>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {[
                                    {
                                        title: "Elegant Branding",
                                        detail: "Logos, labels, packaging, and identity systems that stand out.",
                                        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
                                    },
                                    {
                                        title: "Modern Websites",
                                        detail: "Responsive, polished sites designed for mobile-first audiences.",
                                        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
                                    },
                                ].map((item) => (
                                    <div key={item.title} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-brand-900/80 shadow-[0_24px_90px_-40px_rgba(0,0,0,0.7)] transition hover:-translate-y-1">
                                        <img src={item.image} alt={item.title} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
                                        <div className="space-y-2 p-5">
                                            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                                            <p className="text-sm leading-6 text-slate-300">{item.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-[2rem] border border-white/10 bg-brand-900/85 p-8">
                            <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow/90">What you’ll find here</p>
                            <div className="mt-6 space-y-5">
                                {[
                                    {
                                        label: "Clear service sections",
                                        description: "Web design, print production, branding, and support, organized for easy browsing.",
                                    },
                                    {
                                        label: "Visual examples",
                                        description: "Images and project previews that show the style and quality of the work.",
                                    },
                                    {
                                        label: "Fast contact",
                                        description: "Direct email and messaging links so clients can start projects quickly.",
                                    },
                                    {
                                        label: "Brand storytelling",
                                        description: "A strong opening message that explains who Reem Zaheen is and what they do.",
                                    },
                                ].map((item) => (
                                    <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">{item.label}</p>
                                        <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="services" className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 lg:grid-cols-3">
                        <div className="lg:col-span-1">
                            <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow/90">Services</p>
                            <h2 className="mt-4 text-3xl font-bold text-white">Creative solutions for every stage.</h2>
                        </div>

                        <div className="space-y-5">
                            <div className="rounded-3xl border border-white/10 bg-brand-900/80 p-6">
                                <h3 className="text-xl font-semibold text-white">Branding & identity</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    Logos, brand systems, stationery, business cards, and printed identity packages tailored to your market.
                                </p>
                            </div>
                            <div className="rounded-3xl border border-white/10 bg-brand-900/80 p-6">
                                <h3 className="text-xl font-semibold text-white">Web design & development</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    Responsive websites built for speed, usability, and strong visual presence on any device.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div className="rounded-3xl border border-white/10 bg-brand-900/80 p-6">
                                <h3 className="text-xl font-semibold text-white">Print production</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    Posters, flyers, large format, boxes, labels, banners, and printed materials ready for flawless output.
                                </p>
                            </div>
                            <div className="rounded-3xl border border-white/10 bg-brand-900/80 p-6">
                                <h3 className="text-xl font-semibold text-white">Tech setup & support</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    Laptop install, printer setup, network configuration, and ongoing support for business continuity.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-[2rem] border border-white/10 bg-black/50 p-10">
                        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
                            <div className="space-y-6">
                                <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow/85">Purpose / Layunin</p>
                                <h2 className="text-3xl font-semibold text-white">
                                    Build your brand presence with tailored digital and print strategy.
                                </h2>
                                <p className="max-w-2xl text-base leading-8 text-slate-300">
                                    Reem Zaheen Design and Print delivers full-service creative solutions that combine strong visual identity, technical precision, and responsive website experiences. Every website is designed to reflect your brand, engage customers, and convert visitors into loyal clients.
                                </p>
                            </div>

                            <div className="grid gap-4 rounded-3xl bg-brand-800/80 p-6">
                                {[
                                    "Custom websites that reflect your brand identity",
                                    "Responsive design built for mobile, tablet, and desktop",
                                    "One-stop creative solutions from design to launch",
                                    "Technical setup and support for ongoing success",
                                ].map((point) => (
                                    <div key={point} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <Sparkles className="mt-1 h-5 w-5 text-brand-yellow" />
                                        <span className="text-sm leading-7 text-slate-200">{point}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="contact" className="rounded-[2rem] border border-white/10 bg-brand-900/85 p-10">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="space-y-3">
                                <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow/90">Let’s build it</p>
                                <h2 className="text-3xl font-bold text-white">Ready to launch your printing and website project?</h2>
                            </div>

                            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-4">
                                <Phone className="h-5 w-5 text-brand-yellow" />
                                <span className="text-lg font-semibold">09929387677</span>
                            </div>
                        </div>

                        <div className="mt-10 grid gap-4 sm:grid-cols-2">
                            <a
                                href="mailto:hello@reemzaheen.com"
                                className="rounded-3xl bg-brand-yellow px-6 py-5 text-center text-sm font-semibold uppercase text-slate-950 transition hover:bg-[#d79d2b]"
                            >
                                Email us
                            </a>
                            <a
                                href="https://www.facebook.com/reemzaheendesignandprint/"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-center text-sm font-semibold uppercase text-white transition hover:border-brand-yellow/40"
                            >
                                Visit our Facebook
                            </a>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
