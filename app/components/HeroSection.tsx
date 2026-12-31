const css = `
.ih{font-family:var(--font-inter),Inter,system-ui,sans-serif;position:relative;min-height:100vh;width:100%;display:flex;align-items:center}
.ih *{box-sizing:border-box;margin:0;padding:0}
.ih .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
.ih .inner{position:relative;z-index:2;width:100%;display:flex;align-items:center;padding:0 64px 120px;gap:0}
.ih .content{flex:0 0 45%;min-width:0}
.ih .visual{flex:0 0 55%;min-width:0;display:flex;align-items:flex-end;justify-content:flex-end}
.ih .visual img{width:100%;height:auto;object-fit:contain;filter:drop-shadow(0 24px 48px rgba(0,0,0,.5))}
.ih .tabs-bar{position:absolute;bottom:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:14px;padding:20px 56px 32px}
.ih .tab{flex:1;display:flex;align-items:center;justify-content:center;padding:14px 10px;border:1.5px solid rgba(45,212,191,.5);border-radius:16px;font-size:13.5px;font-weight:600;color:#e2e8f0;text-decoration:none;background:transparent;transition:background .2s,border-color .2s,color .2s;white-space:nowrap}
.ih .tab:hover{background:rgba(45,212,191,.08);border-color:rgba(45,212,191,.8);color:#fff}
.ih .eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:600;color:#fff;background:rgba(29,95,209,.18);border:1px solid rgba(56,189,248,.3);padding:7px 16px;border-radius:999px;letter-spacing:.05em;text-transform:uppercase;margin-bottom:28px}
.ih .eyebrow i{width:6px;height:6px;border-radius:50%;background:#38bdf8;flex:none;animation:pulse 2s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.4)}}
.ih h1{font-size:38px;line-height:1.1;font-weight:800;letter-spacing:-1px;color:#fff;margin-bottom:22px}
.ih h1 em{font-style:normal;background:linear-gradient(90deg,#38bdf8 0%,#2f7bf5 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ih .sub{font-size:15px;line-height:1.65;color:#94a3b8;margin-bottom:36px}
.ih .sub b{color:#cbd5e1;font-weight:600}
.ih .btns{display:flex;gap:14px;flex-wrap:wrap}
.ih .b1{background:#1d5fd1;color:#fff;padding:12px 22px;border-radius:999px;font-weight:700;font-size:13px;text-decoration:none;cursor:pointer;transition:background .2s,box-shadow .2s;box-shadow:0 8px 24px rgba(29,95,209,.4)}
.ih .b1:hover{background:#1a53bc;box-shadow:0 12px 32px rgba(29,95,209,.55)}
.ih .b2{border:1.5px solid rgba(255,255,255,.3);color:#e2e8f0;padding:11px 22px;border-radius:999px;font-weight:600;font-size:13px;text-decoration:none;cursor:pointer;background:rgba(255,255,255,.06);backdrop-filter:blur(8px);transition:background .2s}
.ih .b2:hover{background:rgba(255,255,255,.12)}
@media(max-width:900px){
 .ih .inner{flex-direction:column;padding:calc(var(--home-nav-offset) + 12px) 24px 140px;gap:24px}
 .ih .content{flex:none;width:100%}
 .ih .visual{width:100%;max-width:380px;margin:0 auto}
 .ih h1{font-size:34px;letter-spacing:-1px}
 .ih .sub{font-size:16px}
 .ih .tabs-bar{bottom:0;padding:14px 16px;gap:8px;flex-wrap:wrap}
 .ih .tab{flex:1 1 calc(33% - 8px);font-size:12px;padding:10px 6px}
}
`;

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div style={{ marginTop: "calc(16px - var(--home-nav-offset))" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="ih">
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
        <div className="inner">
          <div className="content">
            <span className="eyebrow">
              <i />
              Hardware + Software + Wages, From One Company
            </span>
            <h1>
              Contract Labour Compliance That <em>Starts at the Gate</em>
            </h1>
            <p className="sub">
              We build the face readers, the CLMS and the wage layer, and support all three on site.{" "}
              Unverified workers stay out. Wages run on gate-verified attendance.
            </p>
            <div className="btns">
              <Link href="/contact" className="b1">Book a Demo</Link>
              <Link href="https://www.iddion.com/clms" className="b2">See Iddion RegX CLMS →</Link>
            </div>
          </div>
          <div className="visual">
            <Image
              src="/images/reader_laptop_mobile_transparent.webp"
              alt="InOps biometric reader, laptop dashboard and mobile app"
              width={540}
              height={540}
              priority
              sizes="(max-width:900px) 80vw, 45vw"
            />
          </div>
        </div>
        <div className="tabs-bar">
          <Link href="/face-recognition-attendance" className="tab">Verify</Link>
          <Link href="/biometric-devices"           className="tab">Gate Hardware</Link>
          <Link href="/cctv-attendance"             className="tab">Attendance</Link>
          <Link href="https://www.iddion.com/clms"  className="tab">Compliance</Link>
          <Link href="https://www.iddion.com/hris"                        className="tab">Wages</Link>
          <Link href="https://www.sambal.work/salary-plus-plus"          className="tab">Earned Wages</Link>
        </div>
      </div>

    </div>
  );
}
