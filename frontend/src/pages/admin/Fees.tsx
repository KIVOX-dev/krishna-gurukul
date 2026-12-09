import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, Bell, Download, IndianRupee, Receipt, Search, Wallet, Wallet2 } from 'lucide-react';
import { download, errMsg, get, post } from '../../services/api';
import { toast } from '../../store';
import { Badge, Button, EmptyState, ErrorState, Field, Input, Modal, PageTitle, Select, SkeletonList, statusTone, cx } from '../../components/ui';
import { ResourcePage } from '../../components/ResourcePage';

function Invoices() {
  const qc = useQueryClient(); const [status, setStatus] = useState(''); const [pay, setPay] = useState<any>(null); const [amount, setAmount] = useState(''); const [mode, setMode] = useState('cash'); const [ref, setRef] = useState(''); const [busy, setBusy] = useState(false); const [search, setSearch] = useState('');
  const q = useQuery({ queryKey: ['invoices', status], queryFn: () => get('/admin/fees/invoices', { status: status || undefined }) });
  const reload = () => qc.invalidateQueries({ queryKey: ['invoices'] });
  const run = async (fn: () => Promise<any>, ok: string) => { setBusy(true); try { const r = await fn(); toast.ok(typeof ok === 'string' ? ok : ''); reload(); return r; } catch (e) { toast.err(errMsg(e)); } finally { setBusy(false); } };
  async function receipt(id: string) { try { const r = await get(`/admin/fees/invoices/${id}/receipt`); window.open(r.url, '_blank'); } catch { toast.err('No receipt yet'); } }
  const all: any[] = q.data ?? [];
  const rows = all.filter((r) => !search.trim() || (r.studentId?.name ?? '').toLowerCase().includes(search.trim().toLowerCase()));
  const sum = (k: string) => all.reduce((a, r) => a + (Number(r[k]) || 0), 0);
  const inr = (n: number) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const overdueCount = all.filter((r) => r.status === 'overdue').length;
  const cards = [
    { l: 'Billed', v: inr(sum('total')), icon: <IndianRupee size={20} />, c: 'bg-sky/15 text-sky' },
    { l: 'Collected', v: inr(sum('paid')), icon: <Wallet2 size={20} />, c: 'bg-mint/15 text-mint' },
    { l: 'Outstanding', v: inr(sum('balance')), icon: <Wallet size={20} />, c: 'bg-saffron/15 text-saffron' },
    { l: 'Overdue', v: overdueCount, icon: <AlertTriangle size={20} />, c: 'bg-red-50 text-red-600' },
  ];
  const tone: Record<string, string> = { paid: 'bg-mint/15 text-emerald-700', overdue: 'bg-red-50 text-red-600', partial: 'bg-sun/30 text-amber-800', due: 'bg-sky/15 text-sky' };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.l} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-sky/10">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${c.c}`}>{c.icon}</span>
            <div className="min-w-0"><p className="text-xs font-extrabold uppercase text-ink/50">{c.l}</p><p className="truncate font-display text-xl font-extrabold text-navy sm:text-2xl">{c.v}</p></div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-sky/10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {['', 'due', 'partial', 'overdue', 'paid'].map((s) => <button key={s} onClick={() => setStatus(s)} className={cx('min-h-10 rounded-full px-4 text-sm font-bold capitalize', status === s ? 'bg-navy text-white' : 'bg-sky/10 text-navy hover:bg-sky/20')}>{s || 'All'}</button>)}
        </div>
        <div className="relative lg:w-64"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" /><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student" className="pl-9" /></div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="blue" loading={busy} onClick={() => run(() => post('/admin/fees/generate'), 'Invoices generated for this cycle')}>Generate invoices</Button>
        <Button variant="sun" loading={busy} onClick={() => run(async () => { const r = await post('/admin/fees/remind-bulk'); toast.info(`${r.sent} reminders sent`); }, 'Done')}><Bell size={16} />Remind all overdue</Button>
        <Button variant="ghost" onClick={() => download('/admin/fees/defaulters.xlsx', 'defaulters.xlsx')}><Download size={16} />Defaulters Excel</Button>
      </div>

      {q.isLoading ? <SkeletonList /> : q.error ? <ErrorState error={q.error} retry={() => q.refetch()} /> : !rows.length ? <EmptyState title="No invoices found" /> : (
        <ul className="space-y-2.5">
          {rows.map((r) => {
            const pct = r.total ? Math.min(100, Math.round((r.paid / r.total) * 100)) : 0;
            const name = r.studentId?.name ?? '–';
            return (
              <li key={r._id} className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-sky/10 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-saffron to-sun font-display text-lg font-extrabold text-white">{name[0]}</span>
                  <div className="min-w-0"><p className="truncate font-display text-lg font-extrabold text-navy">{name}</p><p className="text-sm text-ink/60">{r.period} · due {new Date(r.dueDate).toLocaleDateString('en-IN')}</p></div>
                </div>
                <div className="sm:w-52">
                  <div className="flex justify-between text-sm"><span className="text-ink/60">Paid {inr(r.paid)} of {inr(r.total)}</span></div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-sky/10"><div className={cx('h-full rounded-full', r.status === 'overdue' ? 'bg-saffron' : 'bg-mint')} style={{ width: `${pct}%` }} /></div>
                </div>
                <div className="flex items-center justify-between gap-3 sm:w-72 sm:justify-end">
                  <div className="text-right"><p className={cx('font-display text-xl font-extrabold', r.balance ? 'text-saffron' : 'text-navy')}>{inr(r.balance)}</p><span className={cx('rounded-full px-2.5 py-0.5 text-xs font-bold', tone[r.status] ?? 'bg-sky/10 text-navy')}>{r.status}</span></div>
                  <div className="flex gap-1.5">
                    {r.balance > 0 && <Button small onClick={() => { setPay(r); setAmount(String(r.balance)); }}><Wallet size={16} />Pay</Button>}
                    {r.balance > 0 && <Button small variant="ghost" aria-label="Send reminder" onClick={() => run(() => post(`/admin/fees/invoices/${r._id}/remind`), 'Reminder sent')}><Bell size={16} /></Button>}
                    {r.receiptUrl && <Button small variant="ghost" aria-label="Receipt" onClick={() => receipt(r._id)}><Receipt size={16} /></Button>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Modal open={!!pay} onClose={() => setPay(null)} title={`Record payment · ${pay?.studentId?.name ?? ''}`}>
        <div className="space-y-3"><p>Balance ₹{pay?.balance}. Partial payments are fine.</p><Field label="Amount (₹)"><Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} /></Field>
          <Field label="Mode"><Select value={mode} onChange={(e) => setMode(e.target.value)}><option value="cash">Cash</option><option value="upi">UPI</option><option value="bank">Bank</option></Select></Field><Field label="Reference (optional)"><Input value={ref} onChange={(e) => setRef(e.target.value)} placeholder="UPI txn id" /></Field>
          <Button className="w-full" loading={busy} onClick={async () => { await run(() => post(`/admin/fees/invoices/${pay._id}/pay`, { amount: Number(amount), mode, ref: ref || undefined }), 'Payment recorded. Receipt emailed.'); setPay(null); }}>Save payment</Button></div>
      </Modal>
    </div>
  );
}

export default function Fees() {
  const [tab, setTab] = useState<'inv' | 'plans'>('inv'); const courses = useQuery({ queryKey: ['courses-a'], queryFn: () => get('/admin/courses') });
  return (
    <div><div className="mb-4 flex gap-2">{([['inv', 'Invoices'], ['plans', 'Fee plans']] as const).map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={cx('min-h-[44px] rounded-full px-5 font-display font-bold', tab === k ? 'bg-navy text-white' : 'bg-white text-navy shadow-soft')}>{l}</button>)}</div>
      {tab === 'inv' ? (<><PageTitle title="Fees" sub="Invoices, payments, receipts, reminders" /><Invoices /></>) : (
        <ResourcePage title="Fee plans" sub="One plan per course; invoices generate each cycle" endpoint="/admin/fees/plans" canDelete defaults={{ cycle: 'monthly', dueDay: 5, lateFee: 0 }}
          cols={[{ key: 'name', label: 'Plan', primary: true }, { key: 'course', label: 'Course', render: (r) => r.courseId?.name }, { key: 'amount', label: 'Amount', render: (r) => `₹${r.amount}` }, { key: 'cycle', label: 'Cycle' }, { key: 'dueDay', label: 'Due day' }, { key: 'lateFee', label: 'Late fee', render: (r) => `₹${r.lateFee}` }]}
          fields={[{ key: 'name', label: 'Plan name', required: true }, { key: 'courseId', label: 'Course', type: 'select', required: true, options: (courses.data ?? []).map((c: any) => ({ value: c._id, label: c.name })) }, { key: 'amount', label: 'Amount (₹)', type: 'number', required: true }, { key: 'cycle', label: 'Cycle', type: 'select', options: ['monthly', 'quarterly', 'term', 'one-time'].map((v) => ({ value: v, label: v })) }, { key: 'dueDay', label: 'Due day of month', type: 'number' }, { key: 'lateFee', label: 'Late fee (₹)', type: 'number' }]}
          toForm={(r) => ({ ...r, courseId: r.courseId?._id })} toPayload={(f) => ({ name: f.name, courseId: f.courseId, amount: Number(f.amount), cycle: f.cycle, dueDay: Number(f.dueDay) || 5, lateFee: Number(f.lateFee) || 0 })} />
      )}
    </div>
  );
}
