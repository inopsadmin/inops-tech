import type { FAQItem } from "@/app/components/FAQPageJsonLd";

/* Rendered by the homepage accordion and emitted as FAQPage JSON-LD from this same array. */
export const homeFaqItems: FAQItem[] = [
  {
    question: "How are InOps, Iddion and Sambal related?",
    answer:
      "InOps IT Solutions Pvt. Ltd., founded in Bengaluru in 2014, supplies and maintains attendance and access-control hardware. It is also the home of Iddion, whose software includes Iddion RegX for contract labour management and Iddion HRIS, and of Sambal, which offers Salary++ earned wage access.",
  },
  {
    question: "Which biometric attendance devices and face readers do you supply?",
    answer:
      "InOps supplies face recognition terminals, fingerprint readers and RFID readers for factories, warehouses and plants. Face recognition records attendance without contact, cards or PINs. Terminal models are matched to each gate’s lighting, dust and weather conditions during the site survey.",
  },
  {
    question: "What turnstiles and access control do you install?",
    answer:
      "InOps installs tripod turnstiles for indoor lanes, full-height turnstiles for perimeter gates and flap barriers for office and visitor lanes. Lanes work with biometric or card verification, and most industrial sites use a mix, matched gate by gate during the site survey.",
  },
  {
    question: "What is OptiCam CCTV attendance?",
    answer:
      "OptiCam is a computer-vision platform that uses the CCTV cameras you already own to record attendance without contact, as people walk through. It can run alongside turnstile lanes to absorb shift-change peaks without queues.",
  },
  {
    question: "Do you offer biometric AMC across India?",
    answer:
      "Yes. The InOps annual maintenance contract covers preventive visits, corrective repairs, firmware management, remote device-health monitoring and on-site engineer support for biometric terminals, RFID readers and turnstiles, under one contract and one SLA across every site in India.",
  },
  {
    question: "How do you handle DPDP 2027 and air-gapped requirements?",
    answer:
      "Data handling is designed to align with DPDP Act obligations: consent is captured digitally at enrolment, and biometric templates are access-controlled with configurable retention. Iddion HRIS can be deployed on-premises where data residency requires it. If your site needs a fully air-gapped setup, confirm the configuration with InOps before ordering.",
  },
];
