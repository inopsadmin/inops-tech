import SecondaryPageJsonLd from "@/app/components/SecondaryPageJsonLd";
import { routeMetadata } from "@/app/lib/seoMetadata";
import type { Metadata } from "next";

const PAGE_TITLE = "Face Attendance: Reader, Mobile & CCTV | InOps";
const PAGE_DESCRIPTION =
  "Compare three ways to capture face attendance at Indian factories: dedicated gate readers, the InOps mobile app, and existing CCTV cameras — all feeding one CLMS record.";

export const metadata: Metadata = routeMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/identity-and-face-solution",
  extraKeywords: [
    "face recognition attendance system",
    "face attendance system India",
    "identity and face attendance",
    "face attendance reader mobile cctv",
    "face recognition factory attendance",
  ],
});

const FAQ_ITEMS = [
  {
    question: "What is a face recognition attendance system?",
    answer:
      "A face recognition attendance system identifies workers by their facial geometry at the gate or on a mobile device, recording entry and exit without a card or PIN. InOps offers three capture modes — a dedicated gate reader, a smartphone app, and existing CCTV cameras — all feeding a single attendance record in the InOps CLMS.",
  },
  {
    question: "Which face attendance option is best for a factory gate?",
    answer:
      "A dedicated face recognition reader is best for high-volume factory gates handling hundreds of workers per shift change. It operates with liveness detection, offline buffering, and turnstile integration. For dispersed sites or field workers, the mobile app is more practical; for wide open areas already covered by IP cameras, CCTV-based attendance avoids additional hardware.",
  },
  {
    question: "Can I use my existing CCTV cameras for attendance?",
    answer:
      "Yes. InOps CCTV attendance uses AI analytics on your existing IP camera feeds to detect and identify enrolled workers as they enter. No new biometric terminals are required at CCTV-covered entry points, though a dedicated reader may still be preferred for primary shift-change gates due to liveness detection and throughput.",
  },
  {
    question: "Do all three options feed the same attendance record?",
    answer:
      "Yes. Whether a worker checks in via a gate reader, the mobile app, or a CCTV camera, the event lands in the same InOps CLMS record — tagged to the worker, their contractor agency, and the shift. Payroll, CLRA compliance, and billing verification all draw from the unified record.",
  },
];

export default function IdentityFaceSolutionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SecondaryPageJsonLd
        path="/identity-and-face-solution"
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Identity & Face Solutions", path: "/identity-and-face-solution" },
        ]}
        faqItems={FAQ_ITEMS}
      />
      {children}
    </>
  );
}
