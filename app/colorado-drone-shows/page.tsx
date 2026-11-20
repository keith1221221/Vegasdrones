import RegionalShowGuide, { regionalGuideMetadata } from "@/components/RegionalShowGuide";
import { regionalShowGuides } from "@/lib/regionalShowGuides";

const guide = regionalShowGuides["colorado"];
export const metadata = regionalGuideMetadata(guide);
export default function Page() { return <RegionalShowGuide guide={guide} />; }
