// data/categories.ts
import {
  Eye,
  ScanEye,
  Microscope,
  Binoculars,
  Activity,
  Contact,
  CircleDot,
  Glasses,
} from "lucide-react";

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: unknown;
}

export const categories: Category[] = [
  {
    id: "cat1",
    name: "Vision Diagnosis",
    slug: "vision-diagnosis",
    icon: Eye,
  },
  {
    id: "cat2",
    name: "Laser Vision Correction",
    slug: "laser-vision-correction",
    icon: ScanEye,
  },
  {
    id: "cat3",
    name: "Cataract Surgery",
    slug: "cataract-surgery",
    icon: Microscope,
  },
  {
    id: "cat4",
    name: "Glaucoma Treatment",
    slug: "glaucoma-treatment",
    icon: Binoculars,
  },
  {
    id: "cat5",
    name: "Retinal Disease Treatment",
    slug: "retinal-disease-treatment",
    icon: Activity,
  },
  {
    id: "cat6",
    name: "Phakic Lens Implantation",
    slug: "phakic-lens-implantation",
    icon: Contact,
  },
  {
    id: "cat7",
    name: "Keratoconus Treatment",
    slug: "keratoconus-treatment",
    icon: CircleDot,
  },
  {
    id: "cat8",
    name: "Selection of Glasses",
    slug: "selection-of-glasses",
    icon: Glasses,
  },
];
