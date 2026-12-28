import type { SolarIconName } from "@/components/icons/SolarIcon";
import BenefitImage1 from "@/assets/images/benefit__1.png";
import BenefitImage2 from "@/assets/images/benefit__2.png";
import BenefitImage3 from "@/assets/images/benefit__3.png";

export interface Benefit {
    icon: SolarIconName;
    title: string;
    subtitle: string;
    direction: string;
    image: string;
    link: string;
}

export const benefits: Benefit[] = [
    {
        title: "Too much information",
        subtitle: "But not enough clarity",
        direction: "See the cohorts",
        icon: "layers",
        image: BenefitImage1,
        link: "/events",
    },
    {
        title: "The right people",
        subtitle: "Aren't always within reach",
        direction: "Meet the community",
        icon: "users-group-rounded",
        image: BenefitImage2,
        link: "/communities",
    },
    {
        title: "Opportunities exist",
        subtitle: "Access is the problem",
        icon: "compass",
        image: BenefitImage3,
        direction: "See opportunities",
        link: "/communities#opportunities",
    },
];
