"use client";

import { useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Handle,
  Position,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

function Card1Body() {
  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-gray-900">
          Verified Profile
        </span>

        <span className="text-[10px] font-semibold text-[#9A6B1E] bg-[#F3D9A0] rounded-md px-2 py-0.5">
          Step 1
        </span>
      </div>

      <p className="text-[11px] text-gray-600 leading-relaxed">
        Clinicians create a verified profile with credentials, then browse and
        apply for locum shifts that match their availability.
      </p>
    </>
  );
}

function Card2Body() {
  return (
    <>
      <div className="text-center mb-2">
        <span className="text-sm font-bold text-gray-900">
          Ward Nurse — ICU
        </span>

        <div className="text-[10px] text-gray-500">
          St. Mary&apos;s Hospital
        </div>
      </div>

      <div className="flex justify-center gap-2 mb-3">
        <span className="text-[10px] font-semibold text-[#9A6B1E] bg-[#F3D9A0] rounded-md px-2.5 py-[3px]">
          Locum
        </span>

        <span className="text-[10px] font-semibold text-gray-700 bg-[#E8E2D4] rounded-md px-2.5 py-[3px]">
          Day Shift
        </span>
      </div>

      <div className="text-xs font-bold text-gray-900 mb-2">Shift Schedule</div>

      <div className="flex flex-col gap-2">
        {[
          "Friday — 14 Jun, 2024",
          "Saturday — 15 Jun, 2024",
          "Sunday — 16 Jun, 2024",
        ].map((d) => (
          <div
            key={d}
            className="flex items-center gap-2 text-[11px] text-gray-600"
          >
            <span className="w-[13px] h-[13px] border-[1.5px] border-[#D8B978] rounded" />
            {d}
          </div>
        ))}
      </div>
    </>
  );
}

function Card3Body() {
  return (
    <>
      <div className="grid grid-cols-3 gap-2 text-center mb-3">
        {[
          ["Pay Rate", "£28/hr"],
          ["Hours", "36"],
          ["Total", "£1,008"],
        ].map(([k, v]) => (
          <div key={k}>
            <div className="w-[30px] h-[30px] mx-auto mb-1 rounded-full bg-[#F3D9A0]" />

            <div className="text-[9px] text-gray-500">{k}</div>

            <div className="text-[11px] font-bold text-gray-900">{v}</div>
          </div>
        ))}
      </div>

      <div className="text-xs font-bold text-gray-900 mb-1">
        Payment Details
      </div>

      <p className="text-[10px] text-gray-600 leading-relaxed mb-3">
        Payment is released within 48 hours of shift completion. All payments
        are processed securely through Medico Link.
      </p>

      <div className="flex gap-2">
        <button className="flex-1 bg-[#2E865E] text-white text-[10px] font-semibold rounded-lg py-2 transition-all duration-300 hover:scale-[1.03] hover:shadow-md active:scale-[0.98]">
          Confirm Payment
        </button>

        <button className="flex-1 bg-[#F0C886] text-gray-800 text-[10px] font-semibold rounded-lg py-2 transition-all duration-300 hover:scale-[1.03] hover:shadow-md active:scale-[0.98]">
          View Details
        </button>
      </div>
    </>
  );
}

/* ── Node types ── */
type CardNodeData = {
  width: number;
  body: React.ReactNode;
  active?: boolean;
};

function FlowCardNode({ data }: { data: CardNodeData }) {
  return (
    <div
      style={{ width: data.width }}
      className={`
        rounded-2xl border p-[5px]
        transition-all duration-500 ease-out
        ${
          data.active
            ? "border-[#D9B46B] shadow-[0_25px_80px_rgba(217,180,107,0.25)] scale-[1.03]"
            : "border-[#E8CFA0]"
        }
        bg-white
      `}
    >
      <Handle
        id="in-hi"
        type="target"
        position={Position.Left}
        style={{ top: 56, opacity: 0 }}
      />

      <Handle
        id="out-lo"
        type="source"
        position={Position.Right}
        style={{ top: "70%", opacity: 0 }}
      />

      <div
        className={`
          rounded-[14px] p-[18px]
          transition-all duration-500
          ${data.active ? "bg-[#FFF5DF]" : "bg-[#F6EFDD]"}
        `}
      >
        {data.body}
      </div>
    </div>
  );
}

const nodeTypes = {
  flowCard: FlowCardNode,
};

export default function FlexibleWork() {
  const [activeStep, setActiveStep] = useState(0);

  const nodes = useMemo<Node[]>(
    () => [
      {
        id: "c1",
        type: "flowCard",
        position: { x: 60, y: 70 },
        data: {
          width: 240,
          body: <Card1Body />,
          active: activeStep === 0,
        },
        draggable: false,
        selectable: false,
      },
      {
        id: "c2",
        type: "flowCard",
        position: { x: 430, y: 0 },
        data: {
          width: 262,
          body: <Card2Body />,
          active: activeStep === 1,
        },
        draggable: false,
        selectable: false,
      },
      {
        id: "c3",
        type: "flowCard",
        position: { x: 822, y: 0 },
        data: {
          width: 262,
          body: <Card3Body />,
          active: activeStep === 2,
        },
        draggable: false,
        selectable: false,
      },
    ],
    [activeStep],
  );

  const edges = useMemo<Edge[]>(() => {
    const activeStroke = "#D6A54C";
    const inactiveStroke = "#E7DFCE";

    return [
      {
        id: "e1",
        source: "c1",
        target: "c2",
        sourceHandle: "out-lo",
        targetHandle: "in-hi",
        type: "smoothstep",
        animated: activeStep >= 1,
        label: "Submit your details",
        style: {
          stroke: activeStep >= 1 ? activeStroke : inactiveStroke,
          strokeWidth: activeStep >= 1 ? 3 : 2.5,
        },
        pathOptions: {
          borderRadius: 14,
        },
        labelStyle: {
          fontSize: 10,
          fontWeight: 700,
          fill: activeStep >= 1 ? "#A16207" : "#374151",
        },
        labelBgStyle: {
          fill: "#fff",
        },
        labelBgPadding: [12, 7],
        labelBgBorderRadius: 8,
      },

      {
        id: "e2",
        source: "c2",
        target: "c3",
        sourceHandle: "out-lo",
        targetHandle: "in-hi",
        type: "smoothstep",
        animated: activeStep >= 2,
        label: "Get paid & rated",
        style: {
          stroke: activeStep >= 2 ? activeStroke : inactiveStroke,
          strokeWidth: activeStep >= 2 ? 3 : 2.5,
        },
        pathOptions: {
          borderRadius: 14,
        },
        labelStyle: {
          fontSize: 10,
          fontWeight: 700,
          fill: activeStep >= 2 ? "#A16207" : "#374151",
        },
        labelBgStyle: {
          fill: "#fff",
        },
        labelBgPadding: [12, 7],
        labelBgBorderRadius: 8,
      },
    ];
  }, [activeStep]);

  return (
    <section className="bg-[#F5F5F4] pt-16 lg:pt-20 px-5 lg:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F1E9D8] rounded-full px-4 py-1.5 text-xs text-gray-700 font-semibold mb-5">
            <span className="w-2 h-2 bg-[#5A9BD4] rounded-full animate-pulse" />
            What is Locum?
          </div>

          <h2 className="text-3xl lg:text-[46px] font-extrabold text-[#1A1A1A] leading-[1.12] tracking-tight mb-4">
            Flexible Shift Work For
            <br className="hidden lg:block" />
            Healthcare Professionals
          </h2>

          <p className="text-gray-500 text-sm lg:text-[15px] max-w-md lg:max-w-[540px] mx-auto leading-relaxed">
            Locum work lets healthcare professionals choose shift work that fits
            their schedule, similar to freelancing in healthcare.
          </p>
        </div>

        {/* INTERACTIVE CONTROLS */}
        <div className="hidden min-[1172px]:flex justify-center gap-3 mb-8">
          {["Profile", "Find Shift", "Get Paid"].map((item, index) => (
            <button
              key={item}
              onClick={() => setActiveStep(index)}
              className={`
                px-5 py-2 rounded-full text-sm font-semibold
                transition-all duration-300
                ${
                  activeStep === index
                    ? "bg-[#1A1A1A] text-white shadow-lg scale-105"
                    : "bg-white text-gray-600 hover:bg-[#EFE8D7]"
                }
              `}
            >
              {item}
            </button>
          ))}
        </div>

        {/* DESKTOP FLOW */}
        <div className="hidden min-[1172px]:block h-[230px] overflow-hidden">
          <div className="rounded-3xl p-6 bg-transparent">
            <div style={{ width: 1224, height: 440 }} className="mx-auto">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                panOnDrag={false}
                zoomOnScroll={false}
                zoomOnPinch={false}
                zoomOnDoubleClick={false}
                preventScrolling={false}
                fitView={false}
                proOptions={{ hideAttribution: false }}
              >
                <Background color="transparent" />
              </ReactFlow>
            </div>
          </div>
        </div>
        {/* MOBILE / TABLET STACK */}
        <div className="min-[1172px]:hidden flex flex-col pb-16">
          {[
            { Body: Card1Body, label: null },
            { Body: Card2Body, label: "Submit your details" },
            { Body: Card3Body, label: "Get paid & rated" },
          ].map(({ Body, label }, index) => (
            <div key={index} className="flex flex-col">
              {/* Connector — only between cards, not before the first */}
              {label && (
                <div className="flex flex-col items-center py-1">
                  {/* Top line segment */}
                  <div
                    className="w-[2px] h-4"
                    style={{
                      background:
                        "repeating-linear-gradient(to bottom, #D8B978 0px, #D8B978 5px, transparent 5px, transparent 10px)",
                    }}
                  />

                  {/* Label pill with dot on each side */}
                  <div className="flex items-center gap-2 my-1">
                    <span className="text-[11px] font-bold text-gray-700 bg-white border border-[#E8D4A0] rounded-lg px-3 py-1">
                      {label}
                    </span>
                  </div>

                  {/* Bottom line segment */}
                  <div
                    className="w-[2px] h-4"
                    style={{
                      background:
                        "repeating-linear-gradient(to bottom, #D8B978 0px, #D8B978 5px, transparent 5px, transparent 10px)",
                    }}
                  />
                </div>
              )}

              {/* Card */}
              <div
                className="rounded-2xl bg-white border border-[#E8CFA0] p-[5px] transition-all duration-300 active:scale-[0.98]"
                style={{
                  borderRight: "2px solid #E8CFA0",
                  borderBottom: "3px solid #E8CFA0",
                }}
              >
                <div className="rounded-[14px] bg-[#F6EFDD] p-[18px]">
                  <Body />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
