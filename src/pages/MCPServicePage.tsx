import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  Globe,
  Mail,
  MessageSquareText,
  PackageCheck,
  ReceiptText,
  Table2,
  Wallet,
} from 'lucide-react';
import { ARCH_NODES, IMAGES, MCP_TOOLS, type PageRoute } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

interface MCPServicePageProps {
  onNavigate: (page: PageRoute) => void;
  onTryTool: (prompt: string) => void;
}

const TOOL_ICONS = {
  book: BookOpen,
  sheet: Table2,
  package: PackageCheck,
  receipt: ReceiptText,
  wallet: Wallet,
  globe: Globe,
  calc: Calculator,
  clock: Clock,
  mail: Mail,
};

const SERVICE_BENEFITS = [
  {
    title: 'Instant Replies',
    detail: 'Answers rates, timings, and delivery fee questions 24/7 in Roman Urdu and English.',
  },
  {
    title: 'No Lost Orders',
    detail: 'Every customer order is captured with name, phone, city, and address straight into Sheets.',
  },
  {
    title: 'Automatic Hisaab',
    detail: 'Sales and supplier expenses update live ledgers without manual end-of-day tallying.',
  },
  {
    title: 'Low-Stock Awareness',
    detail: 'Reads live inventory counts before confirming orders so out-of-stock surprises disappear.',
  },
  {
    title: 'Low Operating Cost',
    detail: 'Built on Google Sheets, lightweight RAG, and n8n MCP workflows instead of costly ERP suites.',
  },
];

const SHEET_TABS = [
  { name: 'Products', detail: 'Item rates per kg, categories, origins, and stock quantities' },
  { name: 'Orders', detail: 'Customer name, phone, city, delivery address, items, and status' },
  { name: 'Sales', detail: 'Completed counter and online sales synced via record_sale' },
  { name: 'Expenses', detail: 'Daily operating costs and wholesale purchases via record_expense' },
];

export function MCPServicePage({ onNavigate, onTryTool }: MCPServicePageProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('server');
  const activeNode =
    ARCH_NODES.find((node) => node.id === selectedNodeId) ?? ARCH_NODES[3];

  return (
    <div className="bg-[#FAF7F2]">
      {/* Intro Banner Split */}
      <section className="border-b border-[#17231D]/10 bg-[#113124] text-[#FAF7F2]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] text-[#E8D7B2] uppercase">
              Model Context Protocol
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Dukaan-Daar Assistant — MCP Service
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E3DDD0] sm:text-lg">
              Think of MCP (Model Context Protocol) as a <strong className="font-semibold text-[#FAF7F2]">USB port for AI</strong>.
              Instead of writing custom integrations for every chatbot, one MCP server exposes
              Al-Noor&apos;s tools and shop data once — and any compatible AI client (n8n AI Agent,
              LangGraph agent, or WhatsApp agent) can plug straight in.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('agent')}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#C9A45C] px-5 text-sm font-semibold text-[#0B2219] transition-colors hover:bg-[#D8B876]"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>Test Live AI Agent</span>
              </button>
              <a
                href="#architecture"
                className="inline-flex h-11 items-center rounded-lg border border-[#FAF7F2]/35 px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
              >
                Inspect Architecture
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/30 bg-[#0B2219]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                <SafeImage
                  src={IMAGES.agentAvatar}
                  alt="Friendly deep green and gold AI robot assistant illustration for Al-Noor Dry Fruits House"
                  fallbackLabel="Dukaan-Daar Assistant"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="px-5 py-3.5 text-xs text-[#DDD6C7]">
                One standardized MCP server powering WhatsApp, website chat, and internal shop bookkeeping.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Diagram (Pure HTML/CSS boxes and arrows) */}
      <section id="architecture" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
            System Flow
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
            How the MCP Pipeline Connects
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A554E] sm:text-base">
            Select any stage below to read how a customer message travels from chat to live
            Google Sheets and back in seconds.
          </p>
        </div>

        {/* Desktop horizontal flow / mobile vertical flow */}
        <div className="mt-10 rounded-2xl border border-[#17231D]/10 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2">
            {ARCH_NODES.map((node, index) => {
              const selected = node.id === selectedNodeId;
              const isServer = node.id === 'server';
              return (
                <div
                  key={node.id}
                  className="flex flex-1 flex-col items-center gap-3 lg:flex-row lg:gap-2"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={selected}
                    className={`flex w-full min-h-[88px] cursor-pointer flex-col items-center justify-center rounded-xl border px-3 py-4 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] ${
                      selected
                        ? 'border-[#113124] bg-[#113124] text-[#FAF7F2] shadow-sm'
                        : isServer
                          ? 'border-[#B89246] bg-[#FAF7F2] text-[#113124] hover:bg-[#F2ECE0]'
                          : 'border-[#17231D]/14 bg-[#FAF7F2] text-[#113124] hover:border-[#B89246]/60 hover:bg-[#F2ECE0]'
                    }`}
                  >
                    <span className="text-xs font-semibold tracking-tight sm:text-sm">
                      {node.label}
                    </span>
                    <span
                      className={`mt-1 text-[11px] leading-snug ${
                        selected ? 'text-[#E8D7B2]' : 'text-[#636E66]'
                      }`}
                    >
                      {node.sublabel}
                    </span>
                  </button>

                  {index < ARCH_NODES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex shrink-0 items-center justify-center text-[#9F7932]"
                    >
                      <ArrowDown className="h-4 w-4 lg:hidden" />
                      <ArrowRight className="hidden h-4 w-4 lg:block" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Connected backends summary */}
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#17231D]/8 pt-5 sm:grid-cols-4">
            {[
              { name: 'Google Sheets', role: 'Live catalog & ledger' },
              { name: 'Vector Store', role: '18 FAQ & policy chunks' },
              { name: 'Gmail', role: 'Order receipts' },
              { name: 'Tavily Search', role: 'Live market rates' },
            ].map((backend) => (
              <div
                key={backend.name}
                className="rounded-lg bg-[#F2ECE0]/75 px-3.5 py-2.5 text-xs"
              >
                <p className="font-semibold text-[#113124]">{backend.name}</p>
                <p className="mt-0.5 text-[#636E66]">{backend.role}</p>
              </div>
            ))}
          </div>

          {/* Selected stage explanation */}
          <div className="mt-6 flex flex-col justify-between gap-2 rounded-xl bg-[#FAF7F2] px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9F7932] uppercase">
                Selected Stage · {activeNode.label} ({activeNode.sublabel})
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#17231D]">
                {activeNode.role}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9 MCP Tools Grid */}
      <section className="border-y border-[#17231D]/8 bg-[#F2ECE0]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
              Exposed Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
              9 MCP Tools Inside the Server
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A554E] sm:text-base">
              Each tool is documented with typed inputs so the Gemini agent calls the exact
              function needed for any customer request.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MCP_TOOLS.map((tool) => {
              const Icon = TOOL_ICONS[tool.iconKey];
              return (
                <article
                  key={tool.name}
                  className="flex flex-col rounded-xl border border-[#17231D]/8 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(17,49,36,0.2)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#113124] text-[#E8D7B2]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-[#636E66]">{tool.category}</span>
                  </div>

                  <h3 className="mt-4 font-mono text-sm font-medium text-[#113124] break-all">
                    {tool.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A554E]">
                    {tool.description}
                  </p>

                  <div className="mt-5 border-t border-[#17231D]/8 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onTryTool(tool.samplePrompt)}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium text-[#113124] transition-colors duration-200 hover:bg-[#F2ECE0] hover:text-[#1F533E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246]"
                    >
                      <span>Try this tool</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data Sources (Unstructured + Structured RAG) */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
            Grounded Knowledge
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
            Dual RAG Data Sources
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Unstructured RAG */}
          <article className="flex flex-col rounded-2xl border border-[#17231D]/10 bg-white p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F2ECE0] text-[#113124]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-[#9F7932] uppercase">
                  Unstructured RAG
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#113124]">
                  Vector Store Knowledge Base
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A554E]">
              Semantic search retrieves exact policy clauses for shop timings, Jumma break,
              delivery charges, return rules, bulk discounts, and storage tips.
            </p>

            <dl className="mt-6 divide-y divide-[#17231D]/8 border-t border-[#17231D]/8 text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#636E66]">Source Document</dt>
                <dd className="font-mono text-xs font-medium text-[#113124]">
                  Shop_Policies_and_FAQs.txt
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#636E66]">Indexed Chunks</dt>
                <dd className="font-semibold text-[#113124] tabular-nums">
                  18 chunks
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#636E66]">MCP Tool</dt>
                <dd className="font-mono text-xs font-medium text-[#1F533E]">
                  search_shop_policies
                </dd>
              </div>
            </dl>
          </article>

          {/* Structured RAG */}
          <article className="flex flex-col rounded-2xl border border-[#17231D]/10 bg-white p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F2ECE0] text-[#113124]">
                <Database className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-[#9F7932] uppercase">
                  Structured RAG
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#113124]">
                  Live Google Sheets Ledger
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A554E]">
              Tabular reads and appends keep pricing, inventory counts, orders, sales, and
              daily expenses synchronized across the shop counter and AI chat.
            </p>

            <dl className="mt-6 divide-y divide-[#17231D]/8 border-t border-[#17231D]/8 text-sm">
              {SHEET_TABS.map((tab) => (
                <div
                  key={tab.name}
                  className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                >
                  <dt className="font-mono text-xs font-medium text-[#113124]">
                    {tab.name}
                  </dt>
                  <dd className="text-xs text-[#636E66] sm:text-right">{tab.detail}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-t border-[#17231D]/8 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
                Business Impact
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
                Built for Real Pakistani Retail Operations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('agent')}
              className="inline-flex h-11 w-fit cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#113124] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F533E]"
            >
              <span>Try the AI Agent Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-[#17231D]/8 bg-white p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-[#1F533E]" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#113124]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A554E]">
                  {benefit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
