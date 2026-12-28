import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "name" | "children">;

export interface SolarIconProps<Name extends string> extends IconProps {
    name: Name;
}
