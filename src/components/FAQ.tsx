// components/FaqAccordion.tsx
"use client"
import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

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
            "Yes. We provide pre-configured, employee-friendly salary structures and assist with payroll compliance during onboarding—at no additional cost. Our platform is aligned with India's latest Labour Codes (Wages, Social Security, Industrial Relations, and OSH), ensuring support for key requirements like standardized wage structures, social security coverage, and compliant payroll processes. You can fully customize policies to match your organization's needs.",
    },
];

function AccordionPanel({ isOpen, id, children }: { isOpen: boolean; id: string; children: React.ReactNode }) {
    const innerRef = useRef<HTMLDivElement>(null);
    const [maxHeight, setMaxHeight] = useState<number>(0);

    // Keep the measured height in sync with content size, even if it
    // changes while off-screen (font load, resize, etc.)
    useEffect(() => {
        const el = innerRef.current;
        if (!el) return;

        const update = () => setMaxHeight(el.scrollHeight);
        update();

        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // Re-measure right before opening, in case layout changed while collapsed/off-screen
    useEffect(() => {
        if (isOpen && innerRef.current) {
            setMaxHeight(innerRef.current.scrollHeight);
        }
    }, [isOpen]);

    return (
        <div
            id={id}
            className="overflow-hidden transition-[max-height] duration-300 ease-out"
            style={{ maxHeight: isOpen ? `${maxHeight}px` : '0px' }}
            role="region"
        >
            <div ref={innerRef} className="pb-6 pr-8 text-sm sm:text-base text-text-muted leading-relaxed">
                {children}
            </div>
        </div>
    );
}

export default function FaqAccordion() {
    const [openIndices, setOpenIndices] = useState<number[]>([]);

    const toggle = (index: number) => {
        setOpenIndices((prev) =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        );
    };

    return (
        <section id="faq" className="py-20 md:py-28 bg-background relative transition-colors duration-250 [overflow-anchor:none]">
            <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                    <div className="lg:w-1/3 shrink-0">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight lg:sticky lg:top-32">
                            Frequently asked<br className="hidden lg:block" /> questions
                        </h2>
                    </div>

                    <div className="lg:w-2/3 w-full">
                        <ul className="flex flex-col" role="list" style={{ overflowAnchor: 'none' }}>
                            {faqs.map((faq, index) => {
                                const isOpen = openIndices.includes(index);
                                const answerId = `faq-answer-${index}`;

                                return (
                                    <li
                                        key={index}
                                        className="border-b border-border-muted/50 last:border-b-0 [overflow-anchor:none]"
                                    >
                                        <button
                                            className="w-full flex items-center justify-between gap-4 py-5 md:py-6 text-left bg-transparent transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                                            onClick={() => toggle(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={answerId}
                                        >
                                            <span className="font-medium text-foreground text-base sm:text-lg">
                                                {faq.question}
                                            </span>
                                            <span
                                                className={`flex-shrink-0 flex items-center justify-center transition-transform duration-300 text-text-muted ${isOpen ? 'rotate-180' : ''}`}
                                                aria-hidden="true"
                                            >
                                                <ChevronDown className="w-5 h-5" />
                                            </span>
                                        </button>

                                        <AccordionPanel isOpen={isOpen} id={answerId}>
                                            {faq.answer.split('\n').map((para, i) =>
                                                para.trim() ? <p key={i} className="mb-3 last:mb-0">{para}</p> : null
                                            )}
                                        </AccordionPanel>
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