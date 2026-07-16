// components/FaqAccordion.tsx
"use client"
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

type FaqItem = {
    question: string;
    answer: string;
};

const faqs: FaqItem[] = [
    {
        question: 'Who has access to payroll and other sensitive employee data?',
        answer:
            'A4 tool provides robust privacy controls to ensure your data remains secure. Access is restricted to authorized personnel within your organization, and our support team can only view data if explicitly granted permission by you. This level of privacy control is unique to A4 tool, setting us apart in the industry.',
    },
    {
        question: 'Is there a setup or implementation fee?',
        answer:
            'Zero setup fees. We offer a fully guided onboarding experience at no cost, covering payroll configuration, employee data migration, historical salary validation, and system customization. Our experts ensure a seamless transition so you get maximum value from day one.',
    },
    {
        question: 'Can we get guidance on policies, salary structures, and compliance?',
        answer:
            "Yes. We provide pre-configured, employee-friendly salary structures and assist with payroll compliance during onboarding\u2014at no additional cost. Our platform is aligned with India\u2019s latest Labour Codes (Wages, Social Security, Industrial Relations, and OSH), ensuring support for key requirements like standardized wage structures, social security coverage, and compliant payroll processes. You can fully customize policies to match your organization\u2019s needs.",
    },
];

export default function FaqAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section id="faq" className="py-20 md:py-28 bg-background relative overflow-hidden transition-colors duration-250">
            {/* Background decorations */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header — matches site-wide pattern */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
                        Support & Guidance
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-base text-text-muted">
                        Get quick answers to common questions about A4Tool&apos;s payroll, compliance, and onboarding capabilities.
                    </p>
                </div>

                {/* FAQ List */}
                <div className="max-w-3xl mx-auto">
                    <ul className="space-y-3" role="list">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <li
                                    key={index}
                                    className={`enterprise-card rounded-2xl transition-all duration-300 ${isOpen
                                        ? 'border-primary/40 bg-primary/5 shadow-md shadow-primary/5 dark:shadow-primary/10 !border-primary/40'
                                        : ''
                                        }`}
                                >
                                    <button
                                        className="w-full flex items-center gap-4 px-5 py-4 text-left bg-transparent hover:bg-primary/5 rounded-2xl transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                                        onClick={() => toggle(index)}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-answer-${index}`}
                                    >
                                        <span className="flex-1 font-medium text-foreground text-sm sm:text-base">
                                            {faq.question}
                                        </span>
                                        <span
                                            className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full transition-all duration-300 ${isOpen
                                                ? 'bg-primary text-white rotate-180'
                                                : 'bg-primary/10 text-primary'
                                                }`}
                                            aria-hidden="true"
                                        >
                                            <ChevronDown className="w-4 h-4" />
                                        </span>
                                    </button>

                                    {/* Answer panel – grid‑based height transition (no layout shift) */}
                                    <div
                                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div
                                                id={`faq-answer-${index}`}
                                                className="px-5 pb-5 text-sm sm:text-base text-text-muted leading-relaxed"
                                                role="region"
                                                aria-labelledby={`faq-btn-${index}`}
                                            >
                                                {faq.answer.split('\n').map((para, i) =>
                                                    para.trim() ? <p key={i} className="mb-3 last:mb-0">{para}</p> : null
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Footer trust badge */}
                    <div className="mt-8 flex items-center justify-center gap-4 text-xs text-text-muted">
                        <div className="flex items-center gap-1.5">
                            <HelpCircle className="w-4 h-4 text-primary" />
                            <span>Have more questions?</span>
                        </div>
                        <div className="h-4 w-px bg-border-muted" />
                        <a href="#demo" className="text-primary font-bold hover:underline">
                            Talk to our team
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}