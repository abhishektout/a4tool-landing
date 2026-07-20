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
    const [openIndices, setOpenIndices] = useState<number[]>([]);

    const toggle = (index: number) => {
        setOpenIndices((prev) =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        );
    };

    return (
        <section id="faq" className="py-20 md:py-28 bg-background relative transition-colors duration-250">
            {/* Background decorations */}
            <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                    {/* Left Column: Heading */}
                    <div className="lg:w-1/3 shrink-0">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight lg:sticky lg:top-32">
                            Frequently asked<br className="hidden lg:block" /> questions
                        </h2>
                    </div>

                    {/* Right Column: FAQ List */}
                    <div className="lg:w-2/3 w-full">
                        <ul className="flex flex-col" role="list" style={{ overflowAnchor: 'none' }}>
                            {faqs.map((faq, index) => {
                                const isOpen = openIndices.includes(index);

                                return (
                                    <li
                                        key={index}
                                        className="border-b border-border-muted/50 last:border-b-0"
                                    >
                                        <button
                                            className="w-full flex items-center justify-between gap-4 py-5 md:py-6 text-left bg-transparent transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                                            onClick={() => toggle(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-${index}`}
                                        >
                                            <span className="font-medium text-foreground text-base sm:text-lg">
                                                {faq.question}
                                            </span>
                                            <span
                                                className={`flex-shrink-0 flex items-center justify-center transition-transform duration-300 text-text-muted ${isOpen
                                                    ? 'rotate-180'
                                                    : ''
                                                    }`}
                                                aria-hidden="true"
                                            >
                                                <ChevronDown className="w-5 h-5" />
                                            </span>
                                        </button>

                                        {/* Answer panel */}
                                        <div
                                            className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div
                                                    id={`faq-answer-${index}`}
                                                    className="pb-6 pr-8 text-sm sm:text-base text-text-muted leading-relaxed"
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
                    </div>
                </div>
            </div>
        </section>
    );
}