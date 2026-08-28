export type Service = {
  title: string;
  description: string;
  icon: string;
};

export type Review = {
  name: string;
  location: string;
  text: string;
};

export type Guide = {
  title: string;
  description: string;
  category: string;
};

export const services: Service[] = [
  {
    title: "AC Repair",
    description: "Fast diagnosis and dependable air conditioning repairs.",
    icon: "icons/ac-repair.png",
  },
  {
    title: "AC Installation",
    description: "Professional AC replacement and new system installation.",
    icon: "icons/ac-installation.png",
  },
  {
    title: "Heating",
    description: "Reliable heating repair and installation for your home.",
    icon: "icons/heating.png",
  },
  {
    title: "Maintenance",
    description: "Preventive HVAC maintenance to keep your system efficient.",
    icon: "icons/maintenance.png",
  },
  {
    title: "Heat Pump",
    description: "Efficient heat pump repair, service and installation.",
    icon: "icons/heat-pump.png",
  },
  {
    title: "Indoor Air Quality",
    description: "Cleaner, healthier and more comfortable indoor air.",
    icon: "icons/indoor-air-quality.png",
  },
];

export const areas = [
  "Dallas",
  "Plano",
  "Frisco",
  "McKinney",
  "Allen",
  "Richardson",
  "Carrollton",
  "Irving",
  "Addison",
  "Prosper",
];

export const reviews: Review[] = [
  {
    name: "Rachel Colston",
    location: "Dallas, TX",
    text: "Excellent service from start to finish. The technician was professional, knowledgeable and fixed our AC quickly.",
  },
  {
    name: "Eric Ruiz",
    location: "Plano, TX",
    text: "Very responsive and honest. They explained exactly what was wrong and gave us a clear solution.",
  },
  {
    name: "Barbara Powers",
    location: "Frisco, TX",
    text: "Our technician arrived on time and made the entire process incredibly easy. Highly recommended.",
  },
];

export const guides: Guide[] = [
  {
    category: "AC Repair",
    title: "How Much Does AC Repair Cost?",
    description:
      "Understand the common factors that influence HVAC repair costs in Dallas.",
  },
  {
    category: "HVAC",
    title: "Repair vs. Replace Your AC",
    description:
      "Learn when repairing your system makes sense and when replacement is the better investment.",
  },
  {
    category: "Troubleshooting",
    title: "Common AC Problems",
    description:
      "Simple signs that your air conditioner may need professional attention.",
  },
];

export const certifications = [
  "Licensed HVAC Professionals",
  "Factory Trained Technicians",
  "Fully Insured",
  "Same-Day Service",
];

export const symptoms = [
  "AC blowing warm air",
  "Weak airflow",
  "Strange noises",
  "System constantly running",
  "High energy bills",
  "AC won't turn on",
];