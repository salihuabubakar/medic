import Image from "next/image";

export default function FindAndHire() {
  return (
    <>
      {/* ── MOBILE ONLY ── */}
      <section
        id="hire"
        className="lg:hidden py-8 px-4"
        style={{ backgroundColor: "#F5C07A" }}
      >
        <div className="flex flex-col items-center text-center">
          <h2
            className="font-black text-gray-900 leading-tight mb-3"
            style={{
              fontSize: "clamp(1.6rem, 7vw, 2rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Find Your Next Job
            <br />
            Or Professionals
          </h2>

          <p
            className="text-gray-800 mb-6 leading-snug"
            style={{ fontSize: "0.75rem", maxWidth: "280px" }}
          >
            Sign up today and get your next locum or full-time job. Sign up as
            an organisation, hire and manage all your staff and scheduling in
            one platform.
          </p>

          <a
            href="#"
            style={{
              display: "inline-block",
              backgroundColor: "#2E6B4F",
              color: "#fff",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "10px 22px",
              textDecoration: "none",
              marginBottom: "28px",
            }}
            className="rounded"
          >
            Download App
          </a>

          <div
            className="relative w-full"
            style={{
              height: "260px",
              backgroundColor: "#3B6E52",
              borderRadius: "14px",
              overflow: "hidden",
            }}
          >
            <Image
              src="/assets/photo-team.png"
              alt="Healthcare team smiling"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ── DESKTOP ONLY (original, completely untouched) ── */}
      <section id="hire" className="hidden lg:block bg-[#EDE0CC] py-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{ backgroundColor: "#F5C07A" }}
          >
            {/* subtle bottom connection system */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {/* long horizontal line */}
              <div
                className="absolute left-0 right-0 h-px"
                style={{
                  bottom: "56px",
                  background:
                    "linear-gradient(to right, rgba(255,255,255,0.18), rgba(255,255,255,0.5), rgba(255,255,255,0.18))",
                }}
              />

              {/* vertical faded lines */}
              <div className="absolute inset-x-0 bottom-0 flex justify-between px-10">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-px"
                    style={{
                      height: "56px",
                      background:
                        "linear-gradient(to bottom, rgba(255,255,255,0.45), rgba(255,255,255,0))",
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(200,155,60,0.35) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(200,155,60,0.35) 1px, transparent 1px)
                `,
                backgroundSize: "25% 50%",
              }}
            />

            <div
              className="relative flex flex-row items-stretch"
              style={{ minHeight: "360px" }}
            >
              <div className="flex-1 flex flex-col justify-center px-12 py-12 relative">
                <div
                  className="absolute"
                  style={{
                    left: "18px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    border: "1.5px solid rgba(0,0,0,0.25)",
                  }}
                />

                <h2
                  className="font-black text-gray-900 leading-tight mb-4"
                  style={{
                    fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Find Your Next Job
                  <br />
                  Or Professionals
                </h2>

                <p
                  className="text-gray-800 mb-7 leading-snug"
                  style={{ fontSize: "0.7rem", maxWidth: "230px" }}
                >
                  Sign up today and get your next locum or full-time job. Sign
                  up as an organisation, hire and manage all your staff and
                  scheduling in one platform.
                </p>

                <div>
                  <a
                    href="#"
                    style={{
                      display: "inline-block",
                      backgroundColor: "#2E6B4F",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      padding: "8px 18px",
                      textDecoration: "none",
                    }}
                    className="rounded"
                  >
                    Download App
                  </a>
                </div>
              </div>

              <div
                className="flex-shrink-0 relative"
                style={{
                  width: "42%",
                  margin: "14px 14px 14px 0",
                  borderRadius: "14px",
                  overflow: "hidden",
                  backgroundColor: "#3B6E52",
                }}
              >
                <Image
                  src="/assets/photo-team.png"
                  alt="Healthcare team smiling"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
