import { Container } from "@/layouts/Container";
import Pattern from "@/assets/images/pattern.png";
import BenefitCard from "../components/BenefitCard";
import { benefits } from "../data/benefit";
export function BenefitsSection() {
    return (
        <section className="relative bg-brand-green">
            {/* pattern */}
            <div className="w-full h-[6rem]">
                <img alt="" src={Pattern} className="w-full h-full" />
            </div>

            <div className="py-section">
                <Container>
                    <div className="split">
                        <div>
                            <h5 className="uppercase text-subtitle-xs font-medium leading-3xs text-brand-yellow tracking-xs">
                                The Problem
                            </h5>
                            <h2 className="font-grotesque text-heading font-bold text-white tracking-[-1.9px] leading-6xl">
                                Building is hard. <br /> Access shouldn’t be.
                            </h2>
                        </div>
                        <div>
                            <h4 className="text-white block text-left leading-2xl text-subtitle border-t-2 border-brand-yellow pt-[1.5rem]">
                                Ambition can get you started. Building takes more.
                            </h4>
                        </div>
                    </div>

                    <div className="mt-20">
                        <div className="grid md:grid-cols-3 gap-4">
                            {benefits.map((benefit) => (
                                <BenefitCard key={benefit.title} benefit={benefit} />
                            ))}
                        </div>
                    </div>
                </Container>
            </div>
        </section>
    );
}
