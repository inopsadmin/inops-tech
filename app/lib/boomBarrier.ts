import type { FAQItem } from "@/app/components/FAQPageJsonLd";

/* Add only confirmed specs. The "Models and boom lengths" table appears once this list has entries. */
export const boomBarrierModels: { model: string; boomLength: string; notes: string }[] = [];

export const boomBarrierFaqItems: FAQItem[] = [
  {
    question: "Does InOps supply and install boom barriers?",
    answer:
      "Yes. InOps supplies and installs boom barriers for factory and warehouse gates, with installation and annual maintenance across India.",
  },
  {
    question: "How are vehicles identified at the barrier?",
    answer:
      "Vehicle access can use RFID or ANPR (automatic number plate recognition), integrated into the same access records as your workforce.",
  },
  {
    question: "Which boom length do I need?",
    answer:
      "It depends on the width of the vehicle lane. The InOps team confirms the model and boom length for each gate before quoting.",
  },
  {
    question: "Can boom barriers be covered under an AMC?",
    answer:
      "Yes. Boom barriers can be covered under an InOps annual maintenance contract, along with biometric terminals, RFID readers and turnstiles.",
  },
  {
    question: "Do boom barriers replace turnstiles?",
    answer:
      "No. Boom barriers control vehicle lanes and turnstiles control pedestrian lanes. A plant gate with both kinds of traffic needs both.",
  },
];
