import type { FAQProps } from "./types";
import { SolarIcon } from "@/components/icons/SolarIcon";
import { Section } from "./Section";
const common = [
    [
        "What is The Builders Room?",
        "The Builders Room (TBR) is a Pan-African platform connecting founders, professionals and changemakers through practical cohorts, curated events and a growing community.",
    ],
    ["Who is TBR for?", "Founders, professionals, students and anyone building solutions across Africa."],
    [
        "How do the cohorts work?",
        "Each cohort brings builders together for practical sessions around a shared business challenge.",
    ],
    [
        "How can my organisation partner with TBR?",
        "Visit Partner with us to propose a programme, opportunity or collaboration.",
    ],
    [
        "What is the Community?",
        "A network where builders exchange experience, meet peers and find opportunities.",
    ],
    [
        "Where can I find upcoming cohorts and events?",
        "Visit Cohorts & Events to see upcoming sessions and request updates.",
    ],
];
const campus = [
    [
        "What is TBR Campus?",
        "TBR Campus connects students and emerging builders with founders, workshops and opportunities.",
    ],
    [
        "How can I bring TBR to my school?",
        "Choose Nominate above and tell us the name of your school and where it’s based.",
    ],
    ["Who can join TBR Campus?", "Students and emerging builders across Africa can express interest."],
    [
        "What does a campus representative do?",
        "Representatives help connect students on their campus with the Room and coordinate local activities.",
    ],
    [
        "How do I know when TBR Campus is coming to my school?",
        "Request campus updates using Join TBR Campus above.",
    ],
];
export function FAQ({ page = "home" }: FAQProps) {
    const questions =
        page === "campus"
            ? campus
            : page === "community"
              ? [
                    [
                        "How can I join the Community?",
                        "Use Get in the room to tell us about yourself, your work and what you’re looking for.",
                    ],
                    ...common.slice(1),
                ]
              : common;
    return (
        <Section id="faq">
            <div className="faq">
                <small>Frequently asked</small>
                <h2>
                    {page === "campus" ? (
                        "Questions about TBR Campus?"
                    ) : page === "community" ? (
                        "Before you get in the Room."
                    ) : (
                        <>
                            Questions about TBR?
                            <br />
                            We’ve got answers.
                        </>
                    )}
                </h2>
                {questions.map(([q, a], i) => (
                    <details key={q} name="questions" open={i === 0 && page !== "campus"}>
                        <summary>
                            {q}
                            <SolarIcon name="add" className="faq-expand" />
                            <SolarIcon name="minus" className="faq-collapse" />
                        </summary>
                        <p>{a}</p>
                    </details>
                ))}
            </div>
        </Section>
    );
}
