import { useQuery } from '@tanstack/react-query';
import { PracticeChart } from '../../components/PracticeChart';
import { Flame, Party, Stars, Trophy as TrophyIcon } from '../../components/icons';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2, CalendarClock, ClipboardList, IndianRupee, PencilLine, Star, Trophy as TrophyLucide } from 'lucide-react';
import { get } from '../../services/api';
import { useKid } from '../../hooks/useKid';
import { Badge, EmptyState, ErrorState, Skeleton, statusTone } from '../../components/ui';
import { Mascot } from '../../components/celebration';

const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

export default function ParentHome() {
  const { kid, id, loading } = useKid();
  const q = useQuery({ queryKey: ['home', id], queryFn: () => get(`/parent/children/${id}/home`), enabled: !!id });
  if (loading || q.isLoading) return <div className="space-y-3"><Skeleton className="h-28" /><Skeleton className="h-40" /></div>;
  if (!kid) return <EmptyState mood="idle" title="No child linked yet" hint="Please ask the Gurukul office to link your child to this email." />;
  if (q.error) return <ErrorState error={q.error} retry={() => q.refetch()} />;
  const h = q.data;
  const stats = [
    { icon: <Flame size={26} />, v: h.streak ?? 0, l: 'Day streak' },
    { icon: <TrophyIcon size={26} />, v: h.points ?? 0, l: 'Points' },
    { icon: <Star size={22} className="text-sun" fill="currentColor" />, v: h.latestTest ? `${h.latestTest.score}%` : '–', l: 'Last test' },
  ];
  const tile = 'flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-sky/10 transition hover:-translate-y-0.5 hover:shadow-lg';
  const iconBox = 'grid h-11 w-11 shrink-0 place-items-center rounded-xl';
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* HERO */}
      <motion.section initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy via-navy to-[#0b5aa6] p-5 text-white sm:p-8">
        <svg className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/2 opacity-20" viewBox="0 0 300 200" preserveAspectRatio="xMaxYMid slice" aria-hidden>
          {[40, 100, 160, 220, 280].map((x, i) => (
            <g key={x}><rect x={x - 1.5} y="0" width="3" height="200" fill="#fff" opacity=".5" />
              {[0, 1, 2].map((k) => <ellipse key={k} cx={x} cy={30 + k * 22 + (i % 2) * 14} rx="15" ry="9" fill={['#FFA723', '#EC6206', '#2F8EE0', '#fff', '#2BB88F'][(i + k) % 5]} />)}
              {[0, 1, 2, 3].map((k) => <ellipse key={`e${k}`} cx={x} cy={118 + k * 20 - (i % 3) * 10} rx="15" ry="9" fill={['#EC6206', '#FFA723', '#fff', '#2F8EE0', '#2BB88F'][(i + k + 2) % 5]} />)}</g>
          ))}
        </svg>
        <div className="relative flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun">{greeting()}</p>
            <h1 className="mt-1 truncate text-3xl font-extrabold sm:text-5xl">{kid.name}</h1>
            <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
              <span className="rounded-full bg-sun px-3 py-1 text-ink">Level {kid.abacusLevel ?? 1}</span>
              {(kid.courseIds ?? []).slice(0, 2).map((c: any) => <span key={c._id} className="rounded-full border border-white/30 px-3 py-1 text-white/90">{c.name}</span>)}
            </div>
          </div>
          <Mascot mood="wave" size={96} className="hidden shrink-0 sm:block" />
        </div>
        <div className="relative mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {stats.map((x) => (
            <div key={x.l} className="rounded-2xl bg-white/10 p-3 text-center ring-1 ring-white/15 backdrop-blur sm:p-4">
              <div className="mx-auto mb-1 grid h-8 w-8 place-items-center text-sun">{x.icon}</div>
              <p className="font-display text-2xl font-extrabold leading-none sm:text-3xl">{x.v}</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-white/65 sm:text-xs">{x.l}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {h.pendingTests > 0 && (
        <Link to="/parent/tests" className="flex items-center justify-between gap-3 rounded-2xl bg-saffron px-5 py-4 font-display text-lg font-bold text-white shadow-soft active:scale-[.99]">
          <span className="flex items-center gap-2"><ClipboardList size={22} />{h.pendingTests} test{h.pendingTests > 1 ? 's' : ''} waiting. Take it now!</span><ArrowRight size={20} />
        </Link>
      )}

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-3 gap-3">
        {[['/parent/practice', <PencilLine key="p" size={22} />, 'Practise', 'bg-sun/25 text-amber-700'], ['/parent/tests', <ClipboardList key="t" size={22} />, 'Tests', 'bg-sky/15 text-sky'], ['/parent/leaderboard', <TrophyLucide key="l" size={22} />, 'Leaderboard', 'bg-saffron/15 text-saffron']].map(([to, ic, l, c]: any) => (
          <Link key={to} to={to} className="flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center font-display text-sm font-extrabold text-navy shadow-soft ring-1 ring-sky/10 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:justify-center sm:gap-3 sm:p-4 sm:text-base">
            <span className={`${iconBox} ${c}`}>{ic}</span>{l}
          </Link>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <PracticeChart childId={id!} />
        <div className="grid content-start gap-3">
          <div className={tile}><span className={`${iconBox} bg-mint/15 text-mint`}><CalendarCheck2 size={22} /></span>
            <div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/50">Today</p>{h.todayStatus ? <Badge tone={statusTone(h.todayStatus)}>{h.todayStatus}</Badge> : <p className="text-ink/60">No class marked yet</p>}</div></div>
          <div className={tile}><span className={`${iconBox} bg-sky/15 text-sky`}><CalendarClock size={22} /></span>
            <div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/50">Next class</p>{h.next ? <p className="font-display text-lg font-bold leading-tight text-navy">{h.next.when} · {h.next.time}<span className="block text-sm font-normal text-ink/70">{h.next.name}</span></p> : <p className="text-ink/60">No classes scheduled</p>}</div></div>
          <Link to="/parent/fees" className={tile}><span className={`${iconBox} bg-saffron/15 text-saffron`}><IndianRupee size={22} /></span>
            <div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/50">Pending fee</p><p className={`font-display text-2xl font-extrabold ${h.pendingFee ? 'text-saffron' : 'text-mint'}`}>{h.pendingFee ? `₹${h.pendingFee}` : <span className="inline-flex items-center gap-2">All clear <Party size={24} /></span>}</p></div></Link>
          <Link to="/parent/tests" className={tile}><span className={`${iconBox} bg-sun/25 text-amber-700`}><Star size={22} /></span>
            <div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/50">Latest test</p>{h.latestTest ? <p className="font-display text-2xl font-extrabold text-navy">{h.latestTest.score}% <Stars n={h.latestTest.stars} size={18} /><span className="block text-sm font-normal text-ink/70">{h.latestTest.title}</span></p> : <p className="text-ink/60">No tests yet</p>}</div></Link>
        </div>
      </div>
    </div>
  );
}
