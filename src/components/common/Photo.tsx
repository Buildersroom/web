import type { PhotoProps } from "./types";
export function Photo({ name }: PhotoProps) {
    return <img className="photo" loading="lazy" src={"/images/" + name + ".png"} alt="" />;
}
