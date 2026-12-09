import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, CalendarCheck2, ClipboardList, IndianRupee, MessageSquarePlus, Users } from 'lucide-react';
import { get } from '../../services/api';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui';

const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
const inr = (n: number) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const panel = 'rounded-[22px] bg-white p-5 shadow-soft ring-1 ring-sky/10';
const iconBox = 'grid h-11 w-11 shrink-0 place-items-center rounded-xl';

export default function Dashboard() {
  const q = useQuery({ queryKey: ['dash'], queryFn: () => get('/admin/dashboard'), refetchInterval: 60000 });
  if (q.isLoading) return <div className="space-y-4"><Skeleton className="h-40" /><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}</div></div>;
  if (q.error) return <ErrorState error={q.error} retry={() => q.refetch()} />;
  const d = q.data;
  const pct = d.due ? Math.min(100, Math.round((d.collected / d.due) * 100)) : 0;
  const today = new Date(new Date().setHours(0, 0, 0, 0));

  const hero = [
    { l: 'Active students', v: d.students },
    { l: "Today's attendance", v: d.attendancePct === null ? '–' : `${d.attendancePct}%` },
    { l: 'New enquiries', v: d.newEnquiries },
  ];
  const tiles = [
    { to: '/admin/fees', icon: <IndianRupee size={22} />, c: 'bg-mint/15 text-mint', l: 'Collected this month', v: inr(d.collected), s: `of ${inr(d.due)} due` },
    { to: '/admin/fees', icon: <AlertTriangle size={22} />, c: 'bg-saffron/15 text-saffron', l: 'Overdue invoices', v: d.overdue, s: d.overdue ? 'Needs follow-up' : 'All paid on time' },
    { to: '/admin/enquiries', icon: <MessageSquarePlus size={22} />, c: 'bg-sun/25 text-amber-700', l: 'New enquiries', v: d.newEnquiries, s: `${d.followUps.length} follow-up${d.followUps.length === 1 ? '' : 's'} due` },
    { to: '/admin/tests', icon: <ClipboardList size={22} />, c: 'bg-sky/15 text-sky', l: 'Upcoming tests', v: d.upcomingTests.length, s: 'Open right now' },
  ];
  const actions = [
    ['/admin/students', <Users key="s" size={20} />, 'Students'], ['/admin/attendance', <CalendarCheck2 key="a" size={20} />, 'Attendance'],
    ['/admin/enquiries', <MessageSquarePlus key="e" size={20} />, 'Enquiries'], ['/admin/fees', <IndianRupee key="f" size={20} />, 'Fees'],
  ] as const;

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <motion.section initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy via-navy to-[#0b5aa6] p-5 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-sun/20 blur-3xl" />
        <p className="relative text-xs font-extrabold uppercase tracking-[0.2em] text-sun">{greeting()}</p>
        <h1 className="relative mt-1 text-3xl font-extrabold sm:text-4xl">Today at Krishna Gurukul</h1>
        <p className="relative mt-1 text-white/70">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <div className="relative mt-5 grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-3">
          {hero.map((x) => (
            <div key={x.l} className="rounded-2xl bg-white/10 p-3 text-center ring-1 ring-white/15 backdrop-blur sm:p-4">
              <p className="font-display text-2xl font-extrabold leading-none sm:text-3xl">{x.v}</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-white/65 sm:text-xs">{x.l}</p>
            </div>
          ))}
        </div>
      </motion.section>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map(([to, ic, l]) => (
          <Link key={to} to={to} className="flex items-center justify-center gap-2 rounded-2xl bg-white p-3 font-display text-sm font-extrabold text-navy shadow-soft ring-1 ring-sky/10 transition hover:-translate-y-0.5 hover:shadow-lg sm:text-base">{ic}{l}</Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.l} to={t.to} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-sky/10 transition hover:-translate-y-0.5 hover:shadow-lg">
            <span className={`${iconBox} ${t.c}`}>{t.icon}</span>
            <div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/50">{t.l}</p><p className="font-display text-2xl font-extrabold leading-tight text-navy">{t.v}</p><p className="truncate text-xs text-ink/60">{t.s}</p></div>
          </Link>
        ))}
        <div className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-sky/10 sm:col-span-2 xl:col-span-4">
          <div className="flex items-center justify-between text-sm font-bold text-navy"><span>Fees collected this month</span><span>{pct}%</span></div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-sky/10"><div className="h-full rounded-full bg-mint" style={{ width: `${pct}%` }} /></div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className={panel}>
          <h2 className="mb-2 flex items-center justify-between text-lg font-extrabold text-navy">Today's follow-ups <Link to="/admin/enquiries" className="text-sm font-bold text-saffron">All <ArrowRight className="inline" size={14} /></Link></h2>
          {d.followUps.length ? d.followUps.map((e: any) => <Link to="/admin/enquiries" key={e._id} className="flex justify-between gap-3 border-t border-sky/10 py-2.5"><span className="truncate font-bold">{e.name}</span><span className={`shrink-0 text-sm ${new Date(e.followUpAt) < today ? 'font-bold text-red-600' : 'text-ink/60'}`}>{new Date(e.followUpAt).toLocaleDateString('en-IN')}</span></Link>) : <EmptyState title="No follow-ups due" />}
        </section>
        <section className={panel}>
          <h2 className="mb-2 text-lg font-extrabold text-navy">Low attendance (30 days)</h2>
          {d.lowAttendance.length ? d.lowAttendance.map((s: any) => <Link to={`/admin/students/${s.id}`} key={s.id} className="flex justify-between gap-3 border-t border-sky/10 py-2.5"><span className="truncate font-bold">{s.name}</span><span className="shrink-0 rounded-full bg-red-50 px-2.5 py-0.5 text-sm font-bold text-red-600">{s.pct}%</span></Link>) : <EmptyState mood="cheer" title="Everyone is regular" />}
        </section>
        <section className={panel}>
          <h2 className="mb-2 flex items-center justify-between text-lg font-extrabold text-navy">Upcoming tests <Link to="/admin/tests" className="text-sm font-bold text-saffron">All <ArrowRight className="inline" size={14} /></Link></h2>
          {d.upcomingTests.length ? d.upcomingTests.map((t: any) => <div key={t._id} className="flex justify-between gap-3 border-t border-sky/10 py-2.5"><span className="truncate font-bold">{t.title}</span><span className="shrink-0 text-sm text-ink/60">closes {new Date(t.closeAt).toLocaleDateString('en-IN')}</span></div>) : <EmptyState title="No open tests" />}
        </section>
      </div>
    </div>
  );
}
