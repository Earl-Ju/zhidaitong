"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const STEPS = [
  { id: 1, title: "基本信息", subtitle: "职业与工龄", icon: "👤" },
  { id: 2, title: "收入状况", subtitle: "月收入与资产", icon: "💼" },
  { id: 3, title: "负债情况", subtitle: "现有贷款与信用卡", icon: "💳" },
  { id: 4, title: "征信记录", subtitle: "查询次数与逾期", icon: "📋" },
  { id: 5, title: "申请意向", subtitle: "产品与金额", icon: "🏦" },
];

const JOB_TYPES = [
  { value: "gov",     label: "政府/公务员" },
  { value: "state",   label: "国企/央企" },
  { value: "private", label: "私企员工" },
  { value: "self",    label: "自雇/个体" },
  { value: "none",    label: "暂无工作" },
];

const PRODUCTS = [
  { value: "招行闪电贷", label: "招行 闪电贷" },
  { value: "工行融e借",  label: "工行 融e借" },
  { value: "建行快贷",   label: "建行 快贷" },
  { value: "平安新一贷", label: "平安 新一贷" },
];

type Form = { [key: string]: any };

const defaultForm: Form = {
  age: 30, job_type: "private", work_years: 2,
  monthly_income: 8000, provident_fund_months: 12,
  existing_monthly_payment: 0, credit_card_used: 0, credit_card_limit: 0,
  inquiries_6m: 2, inquiries_2y: 4, overdue_count: 0, overdue_90d: 0,
  bank_balance: 20000, has_property: false, property_value: 0, property_loan: 0,
  loan_amount: 100000, loan_term: 12, loan_purpose: "消费",
  product: "招行闪电贷", is_salary_bank: false, has_existing_product: false,
};

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-black text-gray-700 mb-2">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1.5">{hint}</p>}
    </div>
  );
}

function NumInput({ value, onChange, prefix, suffix, min = 0 }: any) {
  return (
    <div className="flex items-center border-2 rounded-2xl overflow-hidden transition-all focus-within:border-[#00D4C8]"
      style={{ borderColor: "#E5E7EB" }}>
      {prefix && <span className="px-3 py-3 text-gray-400 text-sm border-r bg-gray-50" style={{ borderColor: "#E5E7EB" }}>{prefix}</span>}
      <input
        type="number" min={min}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="flex-1 px-4 py-3 text-gray-800 focus:outline-none bg-white text-sm font-semibold"
      />
      {suffix && <span className="px-3 py-3 text-gray-400 text-sm border-l bg-gray-50" style={{ borderColor: "#E5E7EB" }}>{suffix}</span>}
    </div>
  );
}

function ChipGroup({ options, value, onChange }: { options: {value:string,label:string}[]; value: string; onChange: (v:string)=>void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(o => (
        <button key={o.value} type="button" onClick={() => onChange(o.value)}
          className="px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all"
          style={value === o.value
            ? { borderColor: "#1C2B4A", backgroundColor: "#1C2B4A", color: "white" }
            : { borderColor: "#E5E7EB", color: "#6B7280", backgroundColor: "white" }
          }>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({ value, onChange, yesLabel="是", noLabel="否" }: any) {
  return (
    <div className="flex gap-3">
      {[{v:true,l:yesLabel},{v:false,l:noLabel}].map(o => (
        <button key={String(o.v)} type="button" onClick={() => onChange(o.v)}
          className="flex-1 py-2.5 rounded-full border-2 text-sm font-semibold transition-all"
          style={value === o.v
            ? { borderColor: "#1C2B4A", backgroundColor: "#1C2B4A", color: "white" }
            : { borderColor: "#E5E7EB", color: "#6B7280", backgroundColor: "white" }
          }>
          {o.l}
        </button>
      ))}
    </div>
  );
}

export default function EvaluatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<Form>(defaultForm);
  const [loading, setLoading] = useState(false);

  function set(key: string, val: any) { setForm(f => ({ ...f, [key]: val })); }

  async function submit() {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers: any = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`${API}/api/evaluate`, {
        method: "POST", headers, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "评估失败");
      router.push(`/report/${data.report_id}`);
    } catch (e: any) {
      alert(e.message);
      setLoading(false);
    }
  }

  const stepContent: Record<number, React.ReactNode> = {
    1: (
      <div className="space-y-5">
        <Field label="年龄">
          <NumInput value={form.age} onChange={(v: number) => set("age", v)} suffix="岁" min={18} />
        </Field>
        <Field label="职业类型" hint="不同职业对收入稳定性的评分权重不同">
          <ChipGroup options={JOB_TYPES} value={form.job_type} onChange={v => set("job_type", v)} />
        </Field>
        <Field label="现单位工龄" hint="在当前单位连续工作的年数，越长越好">
          <NumInput value={form.work_years} onChange={(v: number) => set("work_years", v)} suffix="年" />
        </Field>
      </div>
    ),
    2: (
      <div className="space-y-5">
        <Field label="税后月收入" hint="包含工资、奖金等稳定性收入">
          <NumInput value={form.monthly_income} onChange={(v: number) => set("monthly_income", v)} prefix="¥" suffix="元/月" />
        </Field>
        <Field label="公积金连续缴纳时长">
          <NumInput value={form.provident_fund_months} onChange={(v: number) => set("provident_fund_months", v)} suffix="个月" />
        </Field>
        <Field label="银行存款余额" hint="所有银行账户合计（越高越好）">
          <NumInput value={form.bank_balance} onChange={(v: number) => set("bank_balance", v)} prefix="¥" suffix="元" />
        </Field>
        <Field label="名下是否有房产">
          <Toggle value={form.has_property} onChange={(v: boolean) => set("has_property", v)} />
        </Field>
        {form.has_property && (
          <>
            <Field label="房产市值">
              <NumInput value={form.property_value} onChange={(v: number) => set("property_value", v)} prefix="¥" suffix="元" />
            </Field>
            <Field label="房产剩余贷款">
              <NumInput value={form.property_loan} onChange={(v: number) => set("property_loan", v)} prefix="¥" suffix="元" />
            </Field>
          </>
        )}
      </div>
    ),
    3: (
      <div className="space-y-5">
        <Field label="每月现有贷款还款额" hint="房贷、车贷、消费贷等月供合计（不含本次申请）">
          <NumInput value={form.existing_monthly_payment} onChange={(v: number) => set("existing_monthly_payment", v)} prefix="¥" suffix="元/月" />
        </Field>
        <Field label="信用卡已用额度">
          <NumInput value={form.credit_card_used} onChange={(v: number) => set("credit_card_used", v)} prefix="¥" suffix="元" />
        </Field>
        <Field label="信用卡总授信额度">
          <NumInput value={form.credit_card_limit} onChange={(v: number) => set("credit_card_limit", v)} prefix="¥" suffix="元" />
        </Field>
      </div>
    ),
    4: (
      <div className="space-y-5">
        <Field label="近 6 个月征信查询次数" hint="每次申请贷款/信用卡都会产生1次查询">
          <NumInput value={form.inquiries_6m} onChange={(v: number) => set("inquiries_6m", v)} suffix="次" />
        </Field>
        <Field label="近 2 年征信查询次数">
          <NumInput value={form.inquiries_2y} onChange={(v: number) => set("inquiries_2y", v)} suffix="次" />
        </Field>
        <Field label="近 2 年逾期还款次数" hint="包括信用卡、贷款逾期">
          <NumInput value={form.overdue_count} onChange={(v: number) => set("overdue_count", v)} suffix="次" />
        </Field>
        <Field label="是否有 90 天以上逾期记录">
          <Toggle
            value={form.overdue_90d > 0}
            onChange={(v: boolean) => set("overdue_90d", v ? 1 : 0)}
            yesLabel="有" noLabel="无"
          />
        </Field>
      </div>
    ),
    5: (
      <div className="space-y-5">
        <Field label="目标贷款产品">
          <ChipGroup options={PRODUCTS} value={form.product} onChange={v => set("product", v)} />
        </Field>
        <Field label="申请金额">
          <NumInput value={form.loan_amount} onChange={(v: number) => set("loan_amount", v)} prefix="¥" suffix="元" />
        </Field>
        <Field label="申请期限">
          <ChipGroup
            options={[{value:"6",label:"6个月"},{value:"12",label:"12个月"},{value:"24",label:"24个月"},{value:"36",label:"36个月"}]}
            value={String(form.loan_term)}
            onChange={v => set("loan_term", Number(v))}
          />
        </Field>
        <Field label="是否为目标银行代发工资账户" hint="代发工资客户审批优势明显">
          <Toggle value={form.is_salary_bank} onChange={(v: boolean) => set("is_salary_bank", v)} />
        </Field>
        <Field label="是否持有目标银行信用卡/存款产品">
          <Toggle value={form.has_existing_product} onChange={(v: boolean) => set("has_existing_product", v)} />
        </Field>
      </div>
    ),
  };

  const progressPct = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F0F2F5" }}>
      {/* ── Header ─────────────────────────────────────────── */}
      <div style={{ backgroundColor: "#1C2B4A" }} className="sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: "#00D4C8" }}>
              <span className="text-[#1C2B4A] text-xs font-black">智</span>
            </div>
            <span className="font-black text-white">智贷通</span>
          </Link>
          <span className="text-sm font-semibold" style={{ color: "#00D4C8" }}>
            {step} / {STEPS.length}
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-1" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
          <div className="h-full transition-all duration-500" style={{ width: `${progressPct}%`, backgroundColor: "#00D4C8" }}/>
        </div>
      </div>

      {/* ── Step header ─────────────────────────────────────── */}
      <div style={{ backgroundColor: "#1C2B4A" }} className="pb-6">
        <div className="max-w-2xl mx-auto px-4 pt-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{STEPS[step-1].icon}</span>
            <div>
              <h1 className="text-xl font-black text-white">{STEPS[step-1].title}</h1>
              <p className="text-white/40 text-sm">{STEPS[step-1].subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Step dots ────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex gap-2 justify-center">
          {STEPS.map(s => (
            <div key={s.id} className="w-2 h-2 rounded-full transition-all"
              style={{
                backgroundColor: s.id === step ? "#1C2B4A" : s.id < step ? "#00D4C8" : "#D1D5DB",
                transform: s.id === step ? "scale(1.4)" : "scale(1)"
              }}/>
          ))}
        </div>
      </div>

      {/* ── Form card ────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 pb-4">
        <div className="card shadow-sm">
          {stepContent[step]}
        </div>
      </div>

      {/* ── Navigation ───────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 pb-6">
        <div className="flex gap-3">
          {step > 1 && (
            <button onClick={() => setStep(s => s-1)}
              className="btn-outline flex-none px-6 py-3 text-sm">
              ← 上一步
            </button>
          )}
          {step < STEPS.length ? (
            <button onClick={() => setStep(s => s+1)}
              className="btn-dark flex-1 text-sm py-3">
              下一步 →
            </button>
          ) : (
            <button onClick={submit} disabled={loading}
              className="btn-primary flex-1 text-sm py-3 font-black disabled:opacity-60">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  评估中...
                </span>
              ) : "生成评估报告 →"}
            </button>
          )}
        </div>
        <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1.5">
          <svg className="w-3 h-3 text-[#00D4C8]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
          </svg>
          所有数据加密传输，不影响征信记录
        </p>
      </div>
    </div>
  );
}
