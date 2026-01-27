// data/services.ts

export interface Service {
  id: string;
  categoryId: string;
  title: string;
  shortDescription: string;
  details: string[];
}

export const services: Service[] = [
  {
    id: "srv1",
    categoryId: "cat1",
    title: "Complete Eye Examination",
    shortDescription:
      "A comprehensive eye check-up using state-of-the-art equipment to assess vision clarity, eye pressure, retina health, and overall eye function.",
    details: [
      "Visual acuity test",
      "Eye pressure check",
      "Retina screening",
      "Computerized diagnosis",
    ],
  },
  {
    id: "srv2",
    categoryId: "cat2",
    title: "LASIK Eye Surgery",
    shortDescription:
      "Advanced laser-based procedure for permanent vision correction, providing clear sight without glasses or contact lenses.",
    details: [
      "Blade-free LASIK",
      "Painless procedure",
      "Fast recovery",
      "High success rate",
    ],
  },
  {
    id: "srv3",
    categoryId: "cat3",
    title: "Advanced Cataract Surgery",
    shortDescription:
      "Modern cataract removal surgery with lens implant to restore clear vision quickly and safely.",
    details: [
      "Phaco surgery",
      "Premium IOL lens",
      "Quick healing",
      "Crystal clear vision",
    ],
  },
  {
    id: "srv4",
    categoryId: "cat4",
    title: "Glaucoma Management",
    shortDescription:
      "Personalized treatment plan to control eye pressure, prevent optic nerve damage, and preserve vision over time.",
    details: [
      "Medication therapy",
      "Laser treatment",
      "Surgical solutions",
      "Regular monitoring",
    ],
  },
  {
    id: "srv5",
    categoryId: "cat5",
    title: "Retina Care Services",
    shortDescription:
      "Expert care and treatment for various retinal disorders including diabetic retinopathy and macular degeneration.",
    details: [
      "Diabetic retinopathy",
      "Macular degeneration",
      "Laser therapy",
      "Injection treatment",
    ],
  },
  {
    id: "srv6",
    categoryId: "cat6",
    title: "ICL Lens Implant",
    shortDescription:
      "Implantable contact lens procedure for high vision correction without altering the cornea, providing sharp, clear vision.",
    details: [
      "No cornea cutting",
      "Reversible procedure",
      "Sharp vision",
      "Long-term safety",
    ],
  },
  {
    id: "srv7",
    categoryId: "cat7",
    title: "Keratoconus Control",
    shortDescription:
      "Treatment and monitoring program to slow keratoconus progression and improve vision using advanced techniques.",
    details: [
      "Corneal cross linking",
      "Special contact lenses",
      "Vision stabilization",
      "Long-term monitoring",
    ],
  },
  {
    id: "srv8",
    categoryId: "cat8",
    title: "Eyeglasses Consultation",
    shortDescription:
      "Professional guidance to select perfect eyeglasses, with accurate eye measurements, frame fitting, and lens customization.",
    details: [
      "Accurate power test",
      "Frame selection",
      "Lens customization",
      "Comfort fitting",
    ],
  },
  // New services added
  {
    id: "srv9",
    categoryId: "cat1",
    title: "Pediatric Eye Examination",
    shortDescription:
      "Specialized eye check-up for children to ensure proper vision development and detect any early eye conditions.",
    details: [
      "Child-friendly visual acuity test",
      "Screening for lazy eye",
      "Color vision testing",
      "Preventive eye care advice",
    ],
  },
  {
    id: "srv10",
    categoryId: "cat2",
    title: "PRK Laser Surgery",
    shortDescription:
      "A laser-based procedure for vision correction suitable for patients with thin corneas or other LASIK restrictions.",
    details: [
      "Surface laser treatment",
      "No flap creation",
      "Gradual recovery",
      "Effective for various prescriptions",
    ],
  },
  {
    id: "srv11",
    categoryId: "cat3",
    title: "Multifocal Lens Implant",
    shortDescription:
      "Lens implant that restores vision at multiple distances, reducing dependence on glasses after cataract surgery.",
    details: [
      "Distance and near vision correction",
      "Reduced need for reading glasses",
      "Quick recovery",
      "High patient satisfaction",
    ],
  },
  {
    id: "srv12",
    categoryId: "cat5",
    title: "Retinal Surgery",
    shortDescription:
      "Advanced surgical interventions for severe retinal conditions, ensuring vision preservation and preventing further damage.",
    details: [
      "Retinal detachment repair",
      "Vitrectomy",
      "Laser photocoagulation",
      "Post-surgery rehabilitation",
    ],
  },
];
