import BenefitImage1 from '@/assets/images/benefit__1.png';
import BenefitImage2 from '@/assets/images/benefit__2.png';
import BenefitImage3 from '@/assets/images/benefit__3.png';

export interface Benefit {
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
        image: BenefitImage1,
        link: "/"
    },
    {
        title: "The right people",
        subtitle: "Aren't always within reach",
        direction: "Meet the community",
        image: BenefitImage2,
        link: "/"
    },
    {
        title: "Opportunities Exists",
        subtitle: "Access is the problem",
        image: BenefitImage3,
        direction: "See opportunities",
        link: "/"
    }
];