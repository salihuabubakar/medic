import Image from "next/image";

const GOLD = "#FFC77D";

function ConnectorFlat() {
  // line-54 (53x9). Stretches horizontally to fill the gap.
  return (
    <svg
      viewBox="0 0 53 9"
      preserveAspectRatio="none"
      className="w-full h-[9px]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M-4.91142e-05 4.33014L4.33008 8.66027L8.66021 4.33014L4.33008 1.19209e-05L-4.91142e-05 4.33014ZM52.6602 4.33014L48.3301 1.19209e-05L44 4.33014L48.3301 8.66027L52.6602 4.33014ZM4.33008 5.08014H48.3301V3.58014H4.33008V5.08014Z"
        fill={GOLD}
      />
    </svg>
  );
}

function ConnectorUp() {
  // line-55 (61x127): horizontal in low, steps UP, horizontal out high.
  return (
    <svg
      viewBox="0 0 61 127"
      preserveAspectRatio="none"
      className="w-full h-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M-4.91142e-05 122.33L4.33008 126.66L8.66021 122.33L4.33008 118L-4.91142e-05 122.33ZM60.6602 4.33014L56.3301 1.19209e-05L52 4.33014L56.3301 8.66027L60.6602 4.33014ZM35.3301 122.33V123.08H36.0801V122.33H35.3301ZM35.3301 4.33014V3.58014H34.5801V4.33014H35.3301ZM4.33008 123.08H35.3301V121.58H4.33008V123.08ZM36.0801 122.33V4.33014H34.5801V122.33H36.0801ZM35.3301 5.08014H56.3301V3.58014H35.3301V5.08014Z"
        fill={GOLD}
      />
    </svg>
  );
}

function ConnectorDown() {
  // line-57 (56x62): horizontal in high, steps DOWN, horizontal out low.
  return (
    <svg
      viewBox="0 0 56 62"
      preserveAspectRatio="none"
      className="w-full h-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M-4.91142e-05 56.8301L4.33008 61.1603L8.66021 56.8301L4.33008 52.5L-4.91142e-05 56.8301ZM55.1602 4.33014L50.8301 1.19209e-05L46.5 4.33014L50.8301 8.66027L55.1602 4.33014ZM21.3301 56.8301V57.5801H22.0801V56.8301H21.3301ZM21.3301 4.33014V3.58014H20.5801V4.33014H21.3301ZM4.33008 57.5801H21.3301V56.0801H4.33008V57.5801ZM22.0801 56.8301V4.33014H20.5801V56.8301H22.0801ZM21.3301 5.08014H50.8301V3.58014H21.3301V5.08014Z"
        fill={GOLD}
      />
    </svg>
  );
}

function ConnectorVertical() {
  // line-56b (9x53): vertical for the mobile stack.
  return (
    <svg
      viewBox="0 0 9 53"
      preserveAspectRatio="none"
      className="w-[9px] h-11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.33008 52.6602L8.66021 48.3301L4.33008 44L-4.91142e-05 48.3301L4.33008 52.6602ZM4.33008 -4.95911e-05L-4.91142e-05 4.33008L4.33008 8.66021L8.66021 4.33008L4.33008 -4.95911e-05ZM5.08008 48.3301L5.08008 4.33008H3.58008L3.58008 48.3301H5.08008Z"
        fill={GOLD}
      />
    </svg>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  // outer gold border -> white ring -> cream body
  return (
    <div className="rounded-[26px] border-[3px] border-r-[6px] border-b-6 border-[#FFC77D] bg-white p-[7px]">
      <div className="rounded-[20px] bg-[#F5EBDB]">{children}</div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[18px] border-[2px] border-[#FFC77D] bg-white px-7 py-5 text-center shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
      <p className="text-sm font-medium text-[#000000] leading-[1.35]">
        {children}
      </p>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs text-[#1F1F1F] bg-[#FFC77D] rounded-lg px-2.5 py-1.5 whitespace-nowrap">
      {children}
    </span>
  );
}

function CalendarGlyph() {
  return (
    <span className="inline-flex items-center justify-center w-[22px] h-[22px] shrink-0">
      <svg viewBox="0 0 22 22" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="2.5" y="4" width="17" height="15.5" rx="3" stroke="#FFC77D" strokeWidth="1.6" />
        <path d="M2.5 8.5H19.5" stroke="#FFC77D" strokeWidth="1.6" />
        <path d="M7 2.5V5.5M15 2.5V5.5" stroke="#FFC77D" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* ---- Cards ---- */

function VerificationCard() {
  return (
    <Card>
      <div className="p-7">
        <div className="flex items-center gap-3 mb-3">
          <h3 className="text-sm font-bold text-[#1F1F1F]">
            Verification Status
          </h3>
          <Tag>In progress</Tag>
        </div>
        <p className="text-xs leading-[1.5] text-[#1F1F1F]">
          Your credentials are still being verified by the Medics Link team. You
          still can&apos;t apply for jobs until this process is successful.
        </p>
      </div>
    </Card>
  );
}

function ScheduleCard() {
  return (
    <Card>
      <div className="p-7">
        <p className="text-center text-sm font-bold text-[#1F1F1F] mb-4">
          N250k / Shift
        </p>
        <div className="flex justify-center gap-2.5 mb-6 flex-wrap">
          <Tag>Locum</Tag>
          <Tag>2 shifts</Tag>
        </div>
        <h3 className="text-sm font-bold text-[#1F1F1F] mb-4">
          Shift Schedule
        </h3>
        <ul className="space-y-3.5">
          {["Friday 14 June, 2024", "Saturday 15 June, 2024"].map((d) => (
            <li
              key={d}
              className="flex items-center gap-3 text-xs text-[#1F1F1F]"
            >
              <CalendarGlyph />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function PaymentCard() {
  const metrics = [
    { label: "Pay / Shift", value: "N250k", icon: "icon-briefcase-orange.svg" },
    { label: "Hours / Shift", value: "9", icon: "icon-briefcase-orange2.svg" },
    { label: "No of Shifts", value: "2 Shift(s)", icon: "icon-briefcase-blue2.svg" },
  ];
  return (
    <Card>
      <div className="p-7">
        <div className="flex justify-between gap-2 mb-6">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col items-center text-center min-w-0">
                <Image
                  src={`/assets/${m.icon}`}
                  alt=""
                  width={45}
                  height={45}
                  aria-hidden="true"
                />
              <span className="text-xs text-[#1F1F1F] mb-0.5 whitespace-nowrap">
                {m.label}
              </span>
              <span className="text-sm font-bold text-[#1F1F1F] whitespace-nowrap">
                {m.value}
              </span>
            </div>
          ))}
        </div>
        <h3 className="text-sm font-bold text-[#1F1F1F] mb-2">
          Payment Details
        </h3>
        <p className="text-xs leading-[1.5] text-[#1F1F1F] mb-5">
          Payment has been sent by employer. Please confirm payment if received,
          or open dispute if not received
        </p>
        <div className="flex gap-3">
          <button className="flex-1 min-w-0 bg-[#2E865E] text-white text-xs font-semibold px-3.1 py-3.5 rounded-xl transition-transform hover:scale-[1.02] active:scale-[0.98]">
            Confirm Payment
          </button>
          <button className="flex-1 min-w-0 bg-[#FFC77D] text-[#1A1A1A] text-xs font-semibold px-3.1 py-3.5 rounded-xl transition-transform hover:scale-[1.02] active:scale-[0.98]">
            Open Dispute
          </button>
        </div>
      </div>
    </Card>
  );
}

export default function LocumFlow() {
  return (
    <div className="w-full">
      <div className="hidden xl:block w-full max-w-[1640px] mx-auto overflow-x-auto">
        <div className="h-[280px] overflow-hidden">
          <div className="flex items-start gap-1 min-w-[1000px]">
          {/* 1 — Verification (sits lowest) */}
          <div className="flex-[3.2] min-w-[190px] pt-[110px]">
            <VerificationCard />
          </div>

          {/* connector */}
          <div className="flex-[0.6] min-w-[22px] flex items-center pt-[78px] self-start mt-23">
            <ConnectorFlat />
          </div>

          {/* 2 — Shifts pill (centered against the cards) */}
          <div className="flex-[2] min-w-[130px] pt-[130px]">
            <Pill>
              Shifts that match
              <br />
              your schedule
            </Pill>
          </div>

          {/* connector — bend UP */}
          <div className="flex-[0.6] min-w-[22px] flex items-center self-start mt-[60px]">
            <ConnectorUp />
          </div>

          {/* 3 — Schedule card (mid height) */}
          <div className="flex-[3.3] min-w-[200px] pt-[42px]">
            <ScheduleCard />
          </div>

          {/* connector — bend UP */}
          <div className="flex-[0.6] min-w-[26px] self-start mt-[60px] h-[100px] flex items-center">
            <ConnectorUp />
          </div>

          {/* 4 — Competitive pill (sits higher) */}
          <div className="flex-[2] min-w-[130px] pt-[14px]">
            <Pill>
              Competitive pay
              <br />
              and benefits
            </Pill>
          </div>

          {/* connector — bend back DOWN */}
          <div className="flex-[0.6] min-w-[24px] self-start mt-[22px] h-[52px] flex items-center">
            <ConnectorDown />
          </div>

          {/* 5 — Payment card (sits highest) */}
          <div className="flex-[3.6] min-w-[220px] pt-0">
            <PaymentCard />
          </div>
        </div>
        </div>
      </div>

      {/* <1280px: centered vertical stack, shrinks to mobile */}
      <div className="xl:hidden flex flex-col items-center px-5 pb-16 lg:pb-24">
        <div className="w-full max-w-[420px]">
          <VerificationCard />
        </div>
        <ConnectorVertical />
        <div className="w-full max-w-[380px]">
          <Pill>Shifts that match your schedule</Pill>
        </div>
        <ConnectorVertical />
        <div className="w-full max-w-[420px]">
          <ScheduleCard />
        </div>
        <ConnectorVertical />
        <div className="w-full max-w-[380px]">
          <Pill>Competitive pay and benefits</Pill>
        </div>
        <ConnectorVertical />
        <div className="w-full max-w-[420px]">
          <PaymentCard />
        </div>
      </div>
    </div>
  );
}