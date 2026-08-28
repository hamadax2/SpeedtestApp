'use client'

import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowDownToLine, ArrowUpFromLine, Globe2, History, Languages, LoaderCircle, Radio, RotateCcw, Zap } from 'lucide-react'

const phases = ['جاهز للبدء', 'جاري قياس التنزيل', 'جاري قياس الرفع', 'جاري قياس زمن الاستجابة', 'اكتمل الاختبار']
const history = [{ date: 'اليوم، 10:42 ص', download: '92.4', upload: '18.7', ping: '24' }, { date: 'أمس، 08:16 م', download: '88.1', upload: '16.2', ping: '29' }, { date: 'الأحد، 02:05 م', download: '95.6', upload: '21.4', ping: '21' }]

function Metric({ icon: Icon, label, value, unit, tone }: { icon: typeof ArrowDownToLine, label: string, value: string, unit: string, tone: string }) {
  return <div className="group flex flex-1 items-center gap-4 rounded-2xl border border-border bg-card/70 p-4 transition duration-300 hover:-translate-y-1 hover:border-primary/50">
    <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon /></div>
    <div><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-semibold tracking-tight">{value} <span className="text-xs font-normal text-muted-foreground">{unit}</span></p></div>
  </div>
}

export default function Home() {
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState(0)
  const [progress, setProgress] = useState(0)
  const [values, setValues] = useState({ download: '—', upload: '—', ping: '—' })
  const [language, setLanguage] = useState('AR')

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = current + 2
        if (next >= 100) { setRunning(false); setPhase(4); setValues({ download: '94.8', upload: '19.6', ping: '23' }); return 100 }
        setPhase(next < 42 ? 1 : next < 76 ? 2 : 3)
        if (next > 30 && next < 72) setValues((v) => ({ ...v, download: `${(next * 1.06).toFixed(1)}` }))
        if (next >= 72) setValues((v) => ({ ...v, upload: `${((next - 60) * .48).toFixed(1)}`, ping: `${Math.max(23, 48 - Math.round(next / 4))}` }))
        return next
      })
    }, 90)
    return () => window.clearInterval(timer)
  }, [running])

  const circumference = 2 * Math.PI * 112
  const dashOffset = useMemo(() => circumference - (progress / 100) * circumference, [progress, circumference])
  const start = () => { setValues({ download: '—', upload: '—', ping: '—' }); setProgress(0); setPhase(1); setRunning(true) }

  return <main className="min-h-screen overflow-hidden px-4 py-5 sm:px-8 lg:px-12">
    <div className="mx-auto max-w-6xl">
      <header className="animate-enter flex items-center justify-between" style={{ animationDelay: '50ms' }}>
        <div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_28px_rgba(255,107,61,.22)]"><Zap fill="currentColor" /></div><div><p className="text-lg font-bold tracking-tight">نبض</p><p className="text-xs text-muted-foreground">اختبار سرعة الإنترنت</p></div></div>
        <button onClick={() => setLanguage(language === 'AR' ? 'EN' : 'AR')} className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground transition hover:border-primary hover:text-foreground" aria-label="تغيير اللغة"><Languages /> {language}</button>
      </header>

      <section className="animate-enter mt-14 text-center" style={{ animationDelay: '120ms' }}><div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs text-muted-foreground"><span className={`size-2 rounded-full bg-primary ${running ? 'animate-pulse-dot' : ''}`} /> {running ? 'يتم الآن اختبار الاتصال' : 'متصل ومستعد للاختبار'}</div><h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">اكتشف قوة <span className="text-primary">اتصالك</span></h1><p className="mx-auto mt-4 max-w-lg text-pretty leading-6 text-muted-foreground">نتائج دقيقة وسريعة لسرعة الإنترنت لديك، في أي وقت ومن أي مكان.</p></section>

      <section className="animate-enter relative mx-auto mt-10 max-w-2xl rounded-[2rem] border border-border bg-card/80 p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-10" style={{ animationDelay: '200ms' }}>
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-primary/70 shadow-[0_0_18px_4px_rgba(255,107,61,.3)]" />
        <div className="relative mx-auto flex size-64 items-center justify-center sm:size-72">
          <svg className="pointer-events-none absolute inset-0 -rotate-90" viewBox="0 0 256 256"><circle cx="128" cy="128" r="112" fill="none" stroke="#292f3b" strokeWidth="10" /><circle cx="128" cy="128" r="112" fill="none" stroke="#ff6b3d" strokeLinecap="round" strokeWidth="10" strokeDasharray={circumference} strokeDashoffset={dashOffset} style={{ transition: 'stroke-dashoffset .12s linear' }} /></svg>
          <div className="text-center"><p className="text-sm text-muted-foreground">{phases[phase]}</p><p className="mt-1 text-6xl font-semibold tracking-tighter">{running ? (phase === 1 ? values.download : phase === 2 ? values.upload : values.ping) : (phase === 4 ? values.download : '—')}</p><p className="mt-1 text-sm text-muted-foreground">{phase === 3 || phase === 4 ? 'ms' : 'Mbps'}</p></div>
        </div>
        <button onClick={start} disabled={running} className="mx-auto mt-5 flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:scale-[1.03] hover:shadow-primary/30 active:scale-95 disabled:cursor-wait disabled:opacity-75">{running ? <LoaderCircle className="animate-spin-slow" /> : phase === 4 ? <RotateCcw /> : <Radio />} {running ? 'جارٍ القياس...' : phase === 4 ? 'إعادة الاختبار' : 'ابدأ الاختبار'}</button>
      </section>

      <section className="animate-enter mt-6 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '280ms' }}><Metric icon={ArrowDownToLine} label="سرعة التنزيل" value={values.download} unit="Mbps" tone="bg-orange-500/10 text-orange-400" /><Metric icon={ArrowUpFromLine} label="سرعة الرفع" value={values.upload} unit="Mbps" tone="bg-indigo-500/10 text-indigo-400" /><Metric icon={Activity} label="زمن الاستجابة" value={values.ping} unit="ms" tone="bg-sky-500/10 text-sky-400" /></section>

      <section className="animate-enter mt-10 pb-10" style={{ animationDelay: '350ms' }}><div className="mb-4 flex items-center justify-between"><h2 className="flex items-center gap-2 font-semibold"><History /> الاختبارات الأخيرة</h2><span className="text-xs text-muted-foreground">محفوظة على هذا الجهاز</span></div><div className="overflow-hidden rounded-2xl border border-border bg-card/50"><div className="divide-y divide-border">{history.map((item) => <div className="flex items-center justify-between gap-3 px-4 py-4 text-sm transition hover:bg-muted/40" key={item.date}><div className="flex items-center gap-3"><Globe2 className="text-muted-foreground" /><span className="text-muted-foreground">{item.date}</span></div><div className="hidden gap-5 text-xs sm:flex"><span className="text-orange-300">↓ {item.download}</span><span className="text-indigo-300">↑ {item.upload}</span><span className="text-sky-300">◉ {item.ping} ms</span></div><span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">مكتمل</span></div>)}</div></div></section>
      <footer className="pb-5 text-center text-xs text-muted-foreground">قد تختلف النتائج حسب الخادم والشبكة والأجهزة المتصلة.</footer>
    </div>
  </main>
}
