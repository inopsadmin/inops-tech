const css = `
.fa{font-family:var(--font-inter),Inter,system-ui,sans-serif;position:relative;width:100%;display:flex;flex-direction:column;justify-content:center;min-height:100vh}
.fa *{box-sizing:border-box;margin:0;padding:0}
.fa .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
.fa .ov{display:none}
.fa .fa-hero{position:relative;z-index:2;display:flex;align-items:center;gap:48px;padding:calc(var(--home-nav-offset) + 16px) 64px 0}
.fa .content{flex:0 0 50%;min-width:0}
.fa .visual{flex:1;min-width:0;display:flex;align-items:flex-end;justify-content:center}
.fa .visual img{width:100%;max-width:560px;height:auto;object-fit:contain;filter:drop-shadow(0 24px 48px rgba(0,0,0,.5))}
.fa .eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:600;color:#fff;background:rgba(29,95,209,.18);border:1px solid rgba(56,189,248,.3);padding:6px 14px;border-radius:999px;letter-spacing:.05em;text-transform:uppercase;margin-bottom:16px}
.fa .eyebrow i{width:6px;height:6px;border-radius:50%;background:#38bdf8;flex:none;animation:fa-p 2s ease-in-out infinite}
@keyframes fa-p{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.4)}}
.fa h1{font-size:38px;line-height:1.1;font-weight:800;letter-spacing:-1px;color:#fff;margin-bottom:14px;max-width:640px}
.fa h1 em{font-style:normal;background:linear-gradient(90deg,#38bdf8 0%,#2f7bf5 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.fa .sub{font-size:15px;line-height:1.6;color:#94a3b8;margin-bottom:20px;max-width:560px}
.fa .btns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px}
.fa .b1{background:#1d5fd1;color:#fff;padding:11px 20px;border-radius:999px;font-weight:700;font-size:13px;text-decoration:none;transition:background .2s,box-shadow .2s;box-shadow:0 8px 24px rgba(29,95,209,.4)}
.fa .b1:hover{background:#1a53bc;box-shadow:0 12px 32px rgba(29,95,209,.55)}
.fa .b2{border:1.5px solid rgba(255,255,255,.3);color:#e2e8f0;padding:10px 20px;border-radius:999px;font-weight:600;font-size:13px;text-decoration:none;background:rgba(255,255,255,.06);backdrop-filter:blur(8px);transition:background .2s}
.fa .b2:hover{background:rgba(255,255,255,.12)}
.fa .stats{display:flex;gap:24px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,.1);padding-top:16px;margin-bottom:20px}
.fa .stat strong{display:block;font-size:20px;font-weight:800;letter-spacing:-.5px;color:#fff}
.fa .stat span{font-size:11px;color:#64748b;margin-top:1px;display:block}

.fa .strip{position:relative;z-index:2;padding:16px 56px;border-top:1px solid rgba(255,255,255,.08)}
.fa .strip-lead{font-size:14px;font-weight:700;color:#e2e8f0;margin-bottom:12px}
.fa .sg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.fa .step{border-radius:12px;padding:14px 14px}
.fa .step.hi{background:rgba(29,95,209,.18);border:1.5px solid rgba(56,189,248,.2);text-decoration:none;transition:background .2s,border-color .2s}
.fa .step.hi:hover{background:rgba(29,95,209,.28);border-color:rgba(56,189,248,.5)}
.fa .step.mu{background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.08);text-decoration:none;transition:background .2s}
.fa .step .stag{font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;display:block;margin-bottom:6px}
.fa .step.hi .stag{color:#38bdf8}
.fa .step.mu .stag{color:#475569}
.fa .step h3{font-size:13.5px;font-weight:700;margin-bottom:4px}
.fa .step.hi h3{color:#e2e8f0}
.fa .step.mu h3{color:#64748b}
.fa .step p{font-size:12px;line-height:1.5}
.fa .step.hi p{color:#64748b}
.fa .step.mu p{color:#475569}

.fa .trust{position:relative;z-index:2;padding:16px 56px 28px;display:flex;flex-wrap:wrap;align-items:flex-start;gap:20px 40px}
.fa .trust .tblock{display:flex;flex-direction:column;gap:6px}
.fa .trust .lbl{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#334155}
.fa .trust .regx{font-size:14px;font-weight:700;color:#38bdf8;text-decoration:none}
.fa .trust .regx span{display:block;font-size:11.5px;font-weight:400;color:#64748b;margin-top:1px}
.fa .trust .family{display:flex;flex-wrap:wrap;gap:6px 0;align-items:center}
.fa .trust .family a{font-size:12px;font-weight:600;color:#94a3b8;text-decoration:none;padding:0 10px;border-left:1px solid rgba(255,255,255,.1);transition:color .15s}
.fa .trust .family a:first-child{border-left:none;padding-left:0}
.fa .trust .family a:hover{color:#e2e8f0}


@media(max-width:1024px){
 .fa .fa-hero{gap:32px;padding:calc(var(--home-nav-offset) + 16px) 32px 0}
 .fa .strip{padding:14px 24px}
 .fa .trust{padding:10px 24px 16px}
 .fa .sg{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:768px){
 .fa .fa-hero{flex-direction:column;padding:calc(var(--home-nav-offset) + 16px) 24px 0;gap:24px}
 .fa .content{flex:none;width:100%}
 .fa .visual{width:100%;max-width:360px;margin:0 auto}
 .fa h1{font-size:28px;letter-spacing:-.5px}
 .fa .sub{font-size:14px}
 .fa .stats{gap:16px}
 .fa .strip{padding:14px 16px}
 .fa .sg{grid-template-columns:1fr 1fr;gap:8px}
 .fa .trust{padding:10px 16px 16px}
 .fa .trust .item{font-size:11.5px;padding:0 8px}
}
`;

import Image from "next/image";
import Link from "next/link";

export default function FaceAttendancePage() {
  return (
    <div style={{ marginTop: "calc(16px - var(--home-nav-offset))" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="fa">
        <Image
          className="bg"
          src="/images/hero-section.png"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div className="ov" aria-hidden />

        {/* Hero — two columns */}
        <div className="fa-hero">
          <div className="content">
            <span className="eyebrow">
              <i />
              Identity &amp; Face Solutions for Factories
            </span>
            <h1>
              Face Recognition Attendance on <em>Reader, Mobile and CCTV</em>
            </h1>
            <p className="sub">
              Enrol a worker's face once. It then works on our own face reader, on the mobile app and on your existing CCTV cameras, and feeds CLMS, HRIS and payroll.
            </p>
            <div className="btns">
              <Link href="/contact" className="b1">Get a Quote</Link>
              <Link href="#compare-options" className="b2">Compare the Three Options</Link>
            </div>
            <div className="stats">
              <div className="stat">
                <strong>3,000+</strong>
                <span>devices live</span>
              </div>
              <div className="stat">
                <strong>75+</strong>
                <span>sites</span>
              </div>
              <div className="stat">
                <strong>3</strong>
                <span>ways to capture</span>
              </div>
            </div>
          </div>
          <div className="visual">
            <Image
              src="/images/gate_reader_mobile_cctv_transparent_panels.webp"
              alt="Gate reader, mobile app and CCTV attendance panels"
              width={560}
              height={560}
              priority
              sizes="(max-width:768px) 80vw, 45vw"
            />
          </div>
        </div>

        {/* Step strip */}
        <div className="strip" id="how-it-works">
          <p className="strip-lead">Three ways to capture a face. One attendance record.</p>
          <div className="sg">
            <Link href="/face-recognition-attendance" className="step hi">
              <span className="stag">Best for plant gates</span>
              <h3>Gate reader</h3>
              <p>High-volume shift changes, with turnstiles</p>
            </Link>
            <Link href="https://www.iddion.com/worker-app" className="step hi">
              <span className="stag">Best for field sites</span>
              <h3>Mobile app</h3>
              <p>Only a phone needed, GPS-checked</p>
            </Link>
            <Link href="/cctv-attendance" className="step hi">
              <span className="stag">Best for open areas</span>
              <h3>CCTV</h3>
              <p>Uses the IP cameras you already have</p>
            </Link>
            <Link href="https://www.iddion.com/clms" className="step hi">
              <span className="stag">All three feed</span>
              <h3>Iddion RegX</h3>
              <p>One record for CLMS, HRIS and payroll</p>
            </Link>
          </div>
        </div>

        {/* Trust row */}
        <div className="trust">
          <div className="tblock">
            <span className="lbl">Also in this family</span>
            <div className="family">
              <Link href="/biometric-devices" className="">Biometric devices</Link>
              <Link href="/turnstiles-access" className="">Turnstiles &amp; flap barriers</Link>
              <Link href="/self-service-kiosk" className="">Self-service kiosk</Link>
              <Link href="/accessories" className="">Accessories</Link>
              <Link href="/services/biometric-amc" className="">Biometric AMC</Link>
            </div>
          </div>
        </div>

      </div>

      {/* Comparison table */}
      <section id="compare-options" className="bg-white pt-[80px] px-[6vw] pb-[96px]">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-[11px] tracking-[0.10em] uppercase text-[#1c7bb8] font-bold mb-4 pt-[50px]">Compare options</div>
          <h2 className="text-[clamp(24px,3vw,32px)] leading-[1.25] font-bold text-[#0b1e2d] mb-3">Three Ways to Capture Attendance</h2>
          <p className="text-[14.5px] leading-[1.65] text-[#667588] mb-10 max-w-[520px]">Every site is different. Pick the capture mode that fits your infrastructure and worker flow.</p>
          <div className="overflow-x-auto rounded-[14px] border border-[#e6eaee] shadow-[0_4px_24px_rgba(11,30,45,0.06)]">
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr className="bg-[#f4f6f8]">
                  <th className="text-left p-[14px_20px] text-[#94a3b8] font-bold tracking-[0.07em] uppercase text-[11px] border-b border-[#e6eaee] w-[20%]" />
                  {[
                    {
                      label: "Gate Reader",
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c7bb8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="3" width="20" height="18" rx="2"/>
                          <circle cx="12" cy="10" r="3"/>
                          <path d="M7 21v-1a5 5 0 0 1 10 0v1"/>
                          <line x1="8" y1="3" x2="8" y2="6"/>
                          <line x1="16" y1="3" x2="16" y2="6"/>
                        </svg>
                      ),
                    },
                    {
                      label: "Mobile App",
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c7bb8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="2" width="14" height="20" rx="2"/>
                          <line x1="12" y1="18" x2="12.01" y2="18"/>
                        </svg>
                      ),
                    },
                    {
                      label: "CCTV",
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c7bb8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M23 7l-7 5 7 5V7z"/>
                          <rect x="1" y="5" width="15" height="14" rx="2"/>
                        </svg>
                      ),
                    },
                  ].map(({ label, icon }) => (
                    <th key={label} className="text-left p-[14px_20px] font-bold tracking-[0.07em] uppercase text-[11px] border-b border-[#e6eaee] text-[#1c7bb8]">
                      <span className="block mb-2">{icon}</span>
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Best for",        "High-volume plant gates",  "Field & distributed sites",   "Open areas, existing cameras"],
                  ["Hardware needed", "Dedicated face terminal",  "Worker smartphone",            "IP cameras already on site"],
                  ["Liveness check",  "Yes — IR + 3D sensing",   "Yes — selfie + GPS",           "AI-based, no extra device"],
                  ["Works offline",   "Yes — local buffer",      "Yes — syncs on reconnect",     "Requires network for AI feed"],
                  ["Typical sites",   "Factories, warehouses",   "Construction, roads, depots",  "Large campuses, open yards"],
                ].map(([label, ...cols], i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-white" : "bg-[#f9fafb]"}>
                    <td className="p-[14px_20px] font-bold text-[#94a3b8] text-[11px] uppercase tracking-[0.07em] whitespace-nowrap border-b border-[#f1f5f9]">{label}</td>
                    {cols.map((v, j) => (
                      <td key={j} className="p-[14px_20px] text-[#0b1e2d] text-[14px] leading-[1.55] border-b border-[#f1f5f9]">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <section className="bg-[#f4f6f8] pt-[80px] px-[6vw] pb-[96px]">
        <div className="max-w-[780px] mx-auto">
          <div className="text-[11px] pt-[50px] tracking-[0.10em] uppercase text-[#1c7bb8] font-bold mb-4">FAQ</div>
          <h2 className="text-[clamp(24px,3vw,32px)] leading-[1.25] font-bold text-[#0b1e2d] mb-10">Frequently Asked Questions</h2>
          <div className="flex flex-col gap-3">
            {[
              { q: "Which face attendance option is best for a factory gate?",    a: "A dedicated face recognition reader handles high-volume shift changes with liveness detection, offline buffering, and turnstile integration. For dispersed field sites the mobile app needs only a smartphone; for open areas already covered by IP cameras, CCTV attendance avoids new hardware entirely." },
              { q: "Can I use my existing CCTV cameras for attendance?",          a: "Yes. InOps CCTV attendance runs AI analytics on your existing IP camera feeds to identify enrolled workers as they enter. No new terminals are needed at CCTV-covered points, though a dedicated reader may still be preferred at a primary gate for liveness detection and high throughput." },
              { q: "Do all three methods feed the same attendance record?",        a: "Yes. Gate reader, mobile, or CCTV — every event lands in the same InOps CLMS record, tagged to the worker, contractor agency, and shift. Payroll, CLRA compliance, and billing verification all draw from that unified record." },
              { q: "Can a site run more than one capture method at the same time?",a: "Yes. Many plants combine a gate reader at the main entry, mobile for supervisors and field workers, and CCTV at secondary access points. InOps deduplicates events automatically so a worker is counted once per gate event regardless of how many cameras or devices saw them." },
            ].map(({ q, a }) => (
              <details key={q} className="group bg-white border border-[#e6eaee] rounded-[14px] px-[22px] py-[18px] shadow-[0_1px_4px_rgba(11,30,45,0.05)]">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-[15px] font-semibold text-[#0b1e2d] marker:hidden [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#eff6ff] border border-[#bfdbfe] flex items-center justify-center text-[#1c7bb8] text-[16px] leading-none transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-[14px] text-[13.5px] leading-[1.75] text-[#6b7b8c] border-t border-[#f1f5f9] pt-[14px]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Book a Demo band */}
      <section style={{background:"linear-gradient(135deg,#1d4ed8 0%,#1e3a8a 100%)",padding:"80px 6vw 88px",fontFamily:"var(--font-inter),Inter,system-ui,sans-serif",textAlign:"center"}}>
        <div className="pt-[50px]"></div>
        <span style={{display:"inline-block",fontSize:"11px",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(186,230,253,0.9)",background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"999px",padding:"4px 14px",marginBottom:"16px"}}>Ready to deploy?</span>
        <h2 style={{fontSize:"28px",fontWeight:800,color:"#fff",marginBottom:"12px",letterSpacing:"-0.5px"}}>Book a Demo — We&apos;ll Recommend the Right Fit</h2>
        <p style={{fontSize:"15px",color:"rgba(186,230,253,0.85)",maxWidth:"520px",margin:"0 auto 32px",lineHeight:1.7}}>Tell us your gate count, worker headcount, and existing camera setup. We&apos;ll show you which combination of reader, mobile, and CCTV attendance gives you the fastest ROI.</p>
        <Link href="/contact" style={{display:"inline-block",background:"#fff",color:"#1d4ed8",fontWeight:700,fontSize:"15px",padding:"14px 36px",borderRadius:"999px",textDecoration:"none",boxShadow:"0 8px 32px rgba(0,0,0,0.2)"}}>Book a Demo</Link>
      </section>

    </div>
  );
}
