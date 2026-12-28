"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function NumberField({ label, value, onChange, suffix, min, step = "any" }: {
  label: string; value: string; onChange: (v: string) => void; suffix?: string; min?: number; step?: string;
}) {
  return <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium">{label}</label>
    <div className="relative">
      <Input type="number" min={min} step={step} value={value} onChange={(e) => onChange(e.target.value)} inputMode="decimal" />
      {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{suffix}</span>}
    </div>
  </div>;
}

function ResultBox({ children }: { children: React.ReactNode }) {
  return <div aria-live="polite" className="rounded-xl bg-primary-soft px-5 py-4 text-center"><p className="font-display text-xl font-bold text-primary sm:text-2xl">{children}</p></div>;
}

function PercentageCalculator() {
  const [mode, setMode] = React.useState<"of" | "what" | "change">("of");
  const [a, setA] = React.useState(""); const [b, setB] = React.useState("");
  const x = Number(a); const y = Number(b);
  const valid = a.trim() !== "" && b.trim() !== "" && Number.isFinite(x) && Number.isFinite(y) && (mode !== "what" || y !== 0) && (mode !== "change" || x !== 0);
  const result = !valid ? null : mode === "of" ? `${(x * y / 100).toFixed(2)} (${y}% of ${x})` : mode === "what" ? `${(x / y * 100).toFixed(2)}%` : `${((y - x) / Math.abs(x) * 100).toFixed(2)}%`;
  return <div className="flex flex-col gap-5">
    <div className="flex flex-wrap gap-2">{([{id:"of",label:"X% of Y"},{id:"what",label:"X is what % of Y"},{id:"change",label:"Percentage change"}] as const).map((item)=><Button key={item.id} type="button" size="sm" variant={mode===item.id?"default":"outline"} onClick={()=>setMode(item.id)}>{item.label}</Button>)}</div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <NumberField label={mode === "change" ? "Original value" : mode === "what" ? "Part (X)" : "Value (Y)"} value={a} onChange={setA}/>
      <NumberField label={mode === "change" ? "New value" : mode === "what" ? "Total (Y)" : "Percentage"} value={b} onChange={setB} suffix={mode === "of" ? "%" : undefined}/>
    </div>
    {result && <ResultBox>{result}</ResultBox>}
    {mode === "change" && x < 0 && valid && <p className="text-xs text-muted-foreground">Percentage change uses the absolute original value as the denominator.</p>}
  </div>;
}

function BmiCalculator() {
  const [unit,setUnit]=React.useState<"metric"|"imperial">("metric"); const [height,setHeight]=React.useState(""); const [weight,setWeight]=React.useState("");
  const h=Number(height); const w=Number(weight); const valid=height.trim()!==""&&weight.trim()!==""&&h>0&&w>0;
  const bmi=valid?(unit==="metric"?w/Math.pow(h/100,2):(w*703)/Math.pow(h,2)):null;
  const category=bmi===null?"":bmi<18.5?"Underweight":bmi<25?"Normal weight":bmi<30?"Overweight":"Obesity range";
  return <div className="flex flex-col gap-5">
    <div className="flex gap-2"><Button type="button" size="sm" variant={unit==="metric"?"default":"outline"} onClick={()=>{setUnit("metric");setHeight("");setWeight("");}}>Metric</Button><Button type="button" size="sm" variant={unit==="imperial"?"default":"outline"} onClick={()=>{setUnit("imperial");setHeight("");setWeight("");}}>Imperial</Button></div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><NumberField label={`Height (${unit==="metric"?"cm":"inches"})`} value={height} onChange={setHeight}/><NumberField label={`Weight (${unit==="metric"?"kg":"lb"})`} value={weight} onChange={setWeight}/></div>
    {bmi!==null&&Number.isFinite(bmi)&&<ResultBox>BMI: {bmi.toFixed(1)} — {category}</ResultBox>}
    <p className="text-xs text-muted-foreground">BMI is a screening measure for adults, not a diagnosis. It may not be appropriate for children, pregnancy or some athletes.</p>
  </div>;
}

function parseDate(value:string) { const [y,m,d]=value.split("-").map(Number); return new Date(Date.UTC(y,m-1,d)); }
function AgeCalculator() {
  const today=new Date(); const todayString=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
  const [birth,setBirth]=React.useState(""); const [target,setTarget]=React.useState(todayString);
  let result: {years:number;months:number;days:number;totalDays:number}|null=null;
  if(birth&&target){const s=parseDate(birth);const e=parseDate(target);if(e>=s){let years=e.getUTCFullYear()-s.getUTCFullYear();let months=e.getUTCMonth()-s.getUTCMonth();let days=e.getUTCDate()-s.getUTCDate();if(days<0){months--;days+=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),0)).getUTCDate();}if(months<0){years--;months+=12;}result={years,months,days,totalDays:Math.floor((e.getTime()-s.getTime())/86400000)};}}
  return <div className="flex flex-col gap-5"><div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><div className="flex flex-col gap-1.5"><label className="text-sm font-medium">Birth date</label><Input type="date" max={target||undefined} value={birth} onChange={e=>setBirth(e.target.value)}/></div><div className="flex flex-col gap-1.5"><label className="text-sm font-medium">Calculate age on</label><Input type="date" min={birth||undefined} value={target} onChange={e=>setTarget(e.target.value)}/></div></div>{result&&<><ResultBox>{result.years} years, {result.months} months, {result.days} days</ResultBox><p className="text-center text-sm text-muted-foreground">Total elapsed days: {result.totalDays.toLocaleString()}</p></>}{birth&&target&&parseDate(target)<parseDate(birth)&&<p role="alert" className="text-sm text-destructive">The target date must be on or after the birth date.</p>}</div>;
}

const currencies=["USD","EUR","GBP","INR","CAD","AUD","JPY"] as const;
function MoneyFields({price,setPrice,currency,setCurrency,discount,setDiscount}:{price:string;setPrice:(v:string)=>void;currency:string;setCurrency:(v:string)=>void;discount:string;setDiscount:(v:string)=>void}){
 return <><div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><NumberField label="Original price" value={price} onChange={setPrice} min={0}/><NumberField label="Discount" value={discount} onChange={setDiscount} suffix="%" min={0}/></div><div className="flex flex-wrap items-center gap-2"><label htmlFor="currency" className="text-sm font-medium">Currency</label><select id="currency" className="rounded-lg border border-input bg-background px-3 py-2 text-sm" value={currency} onChange={e=>setCurrency(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></div></>;
}
function formatMoney(value:number,currency:string){return new Intl.NumberFormat(undefined,{style:"currency",currency,maximumFractionDigits:2}).format(value);}
function DiscountCalculator(){const[price,setPrice]=React.useState("");const[discount,setDiscount]=React.useState("");const[currency,setCurrency]=React.useState("USD");const p=Number(price);const d=Number(discount);const valid=price.trim()!==""&&discount.trim()!==""&&Number.isFinite(p)&&Number.isFinite(d)&&p>=0&&d>=0&&d<=100;const saved=valid?p*d/100:0;return <div className="flex flex-col gap-5"><MoneyFields price={price} setPrice={setPrice} discount={discount} setDiscount={setDiscount} currency={currency} setCurrency={setCurrency}/>{valid&&<ResultBox>Final price: {formatMoney(p-saved,currency)} · Save {formatMoney(saved,currency)}</ResultBox>}{discount!==""&&d>100&&<p role="alert" className="text-sm text-destructive">Discount cannot exceed 100%.</p>}</div>;}
function LoanEmiCalculator(){const[amount,setAmount]=React.useState("");const[rate,setRate]=React.useState("");const[term,setTerm]=React.useState("");const[currency,setCurrency]=React.useState("USD");const p=Number(amount),annual=Number(rate),months=Number(term);const valid=amount.trim()!==""&&rate.trim()!==""&&term.trim()!==""&&Number.isFinite(p)&&Number.isFinite(annual)&&Number.isFinite(months)&&p>0&&annual>=0&&months>0&&Number.isInteger(months);let emi:number|null=null;if(valid){const r=annual/1200;emi=r===0?p/months:p*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);}const total=emi===null?null:emi*months;return <div className="flex flex-col gap-5"><div className="grid grid-cols-1 gap-4 sm:grid-cols-3"><NumberField label="Loan principal" value={amount} onChange={setAmount} min={0}/><NumberField label="Annual interest rate" value={rate} onChange={setRate} suffix="%" min={0}/><NumberField label="Loan term" value={term} onChange={setTerm} suffix="months" min={1} step="1"/></div><div className="flex flex-wrap items-center gap-2"><label htmlFor="loan-currency" className="text-sm font-medium">Currency</label><select id="loan-currency" className="rounded-lg border border-input bg-background px-3 py-2 text-sm" value={currency} onChange={e=>setCurrency(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></div>{emi!==null&&total!==null&&<div className="grid gap-3 sm:grid-cols-2"><ResultBox>Monthly payment: {formatMoney(emi,currency)}</ResultBox><ResultBox>Total interest: {formatMoney(total-p,currency)}</ResultBox></div>}<p className="text-xs text-muted-foreground">Estimate assumes a fixed annual nominal interest rate and equal monthly payments. Taxes, fees and lender-specific rounding are excluded.</p></div>;}

export function CalculatorEngine({slug}:{slug:string}){switch(slug){case"percentage-calculator":return <PercentageCalculator/>;case"bmi-calculator":return <BmiCalculator/>;case"age-calculator":return <AgeCalculator/>;case"discount-calculator":return <DiscountCalculator/>;case"loan-emi-calculator":return <LoanEmiCalculator/>;default:return <p className="rounded-xl bg-surface px-4 py-6 text-center text-sm text-muted-foreground">This calculator is not available yet. Please check back soon.</p>;}}
