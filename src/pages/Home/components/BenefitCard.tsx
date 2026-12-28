import { SolarIcon } from "@/components/icons/SolarIcon";
import type { BenefitCardProps } from "../types";
import { Link } from "react-router";
import ArrowRightOutline from "@/components/icons/ArrowRightOutline";

function BenefitCard({ benefit }: BenefitCardProps) {
    return (
        <div className="h-[30.4rem] rounded-[1.75rem] bg-brand-green relative overflow-hidden shadow-md hover:scale-[1.03] duration-300 transition-all">
            {/* overlay */}
            <div className="z-50 w-full h-full absolute top-0 left-0 bg-linear-to-t from-black/95 to-transparent"></div>

            {/* image */}
            <div className="w-full h-full relative">
                <img loading="lazy" alt="" src={benefit.image} className="w-full h-full object-cover" />
            </div>

            <span className="absolute left-5 top-5 z-50 grid size-11 place-items-center rounded-full bg-black/35 text-white backdrop-blur-sm">
                <SolarIcon name={benefit.icon} />
            </span>

            {/* content */}
            <div className="z-100 absolute top-0 left-0 w-full h-full text-white flex items-end gap-3 px-4 pb-4">
                <div className="w-full">
                    <div>
                        <h4 className="font-grotesque text-[1.7rem] font-bold leading-[2.1rem] tracking-[0.05rem]">
                            {benefit.title}
                        </h4>
                        <p className="text-subtitle-md leading-[1.4rem]">{benefit.subtitle}</p>
                    </div>
                    <hr className="w-full mt-5 border-white/60" />
                    <div className="flex items-center  justify-between py-2">
                        <p className="font-medium">{benefit.direction}</p>
                        <Link
                            aria-label={benefit.direction}
                            to={benefit.link}
                            className="w-[2.5rem] h-[2.5rem] rounded-full bg-white flex justify-center items-center hover:scale-[1.04] duration-300"
                        >
                            <ArrowRightOutline className="text-black" width="1.5em" height="1.5em" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BenefitCard;
