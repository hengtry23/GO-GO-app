import { Leaf, Utensils, MountainSnow } from "lucide-react";

export type Itinerary = {
  id: string;
  iconBgClassName: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
};

export const itineraries: Itinerary[] = [
  {
    id: "wellness",
    iconBgClassName: "bg-[#82d7ba]",
    icon: <Leaf className="text-green-700 size-5" />,
    title: "Wellness & Zen",
    description: (
      <>
        Yoga retreats in Koh Rong and spiritual
        <br />
        journeys through Angkor.
      </>
    ),
  },
  {
    id: "culinary",
    iconBgClassName: "bg-[#ffb68d]",
    icon: <Utensils className="text-orange-400 size-5" />,
    title: "Culinary Heritage",
    description: (
      <>
        From street food markets to fine-dining
        <br />
        Khmer cuisine.
      </>
    ),
  },
  {
    id: "hidden-trails",
    iconBgClassName: "bg-[#82cfff]",
    icon: <MountainSnow className="text-sky-900 size-5" />,
    title: "Hidden Trails",
    description: (
      <>
        Off-the-beaten-path treks in the
        <br />
        Cardamom Mountains.
      </>
    ),
  },
];
