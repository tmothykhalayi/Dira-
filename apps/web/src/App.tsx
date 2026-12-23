import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BookOpenCheck,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Menu,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
  X,
} from 'lucide-react';
import { diraApi } from './api';
import type { FundingRecord, FundingSummary, VerificationFinding } from './types';

type View = 'Overview' | 'Funding records' | 'Verification';
type Result<T> = { data: T; error: null } | { data: null; error: string };

const money = (amount: number) =>
  new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(amount);

function useDiraData() {
  const [summary, setSummary] = useState<Result<FundingSummary>>({
    data: null,
    error: 'Loading dashboard…',
  });
  const [records, setRecords] = useState<Result<FundingRecord[]>>({
    data: null,
    error: 'Loading records…',
  });
  const [findings, setFindings] = useState<Result<VerificationFinding[]>>({
    data: null,
    error: 'Loading verification results…',
  });

  useEffect(() => {
    diraApi
      .summary()
      .then((data) => setSummary({ data, error: null }))
      .catch((error: unknown) =>
        setSummary({
          data: null,
          error: error instanceof Error ? error.message : 'Unable to load dashboard data.',
        }),
      );
    diraApi
      .records()
      .then((data) => setRecords({ data, error: null }))
      .catch((error: unknown) =>
        setRecords({
          data: null,
          error: error instanceof Error ? error.message : 'Unable to load funding records.',
        }),
      );
    diraApi
      .verifications()
      .then((data) => setFindings({ data, error: null }))
      .catch((error: unknown) =>
        setFindings({
          data: null,
          error: error instanceof Error ? error.message : 'Unable to load verification results.',
        }),
      );
  }, []);

  return { summary, records, findings };
}

function App() {
  const { summary, records, findings } = useDiraData();
  const [view, setView] = useState<View>('Overview');
  const [domainFilter, setDomainFilter] = useState('All programmes');
  const [search, setSearch] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const filteredRecords = useMemo(() => {
    if (!records.data) return [];
    const query = search.trim().toLowerCase();
    return records.data.filter((record) => {
      const matchesDomain = domainFilter === 'All programmes' || record.domain === domainFilter;
      const matchesSearch =
        !query ||
        [record.entity, record.reference, record.county, record.period]
          .join(' ')
          .toLowerCase()
          .includes(query);
      return matchesDomain && matchesSearch;
    });
  }, [records.data, domainFilter, search]);

  const changeView = (nextView: View) => {
    setView(nextView);
    setMobileNavOpen(false);
  };

  return (
    <div className="app-shell">
      {mobileNavOpen && <button className="mobile-backdrop" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation" />}
      <aside className={`sidebar ${mobileNavOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark">D</div>
          <div>
            <div className="brand-name">DIRA</div>
            <div className="brand-caption">PUBLIC FUNDS MONITOR</div>
          </div>
          <button className="icon-button mobile-close" onClick={() => setMobileNavOpen(false)} aria-label="Close menu">
            <X size={19} />
          </button>
        </div>

        <div className="workspace-switch">
          <div className="workspace-avatar">KE</div>
          <div className="workspace-copy">
            <strong>Kenya overview</strong>
            <span>Prototype workspace</span>
          </div>
          <ChevronDown size={16} className="muted" />
        </div>

        <div className="nav-section-label">WORKSPACE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          <NavButton active={view === 'Overview'} onClick={() => changeView('Overview')} icon={<LayoutDashboard size={18} />}>
            Overview
          </NavButton>
          <NavButton active={view === 'Funding records'} onClick={() => changeView('Funding records')} icon={<Wallet size={18} />}>
            Funding records
            <span className="nav-count">{summary.data?.recordCount ?? '—'}</span>
          </NavButton>
          <NavButton active={view === 'Verification'} onClick={() => changeView('Verification')} icon={<ClipboardCheck size={18} />}>
            Verification
            {summary.data?.pendingReviewCount ? <span className="nav-alert" /> : null}
          </NavButton>
          <button className="nav-item nav-disabled" title="Planned for a later prototype increment">
            <FileText size={18} />
            Documents
            <span className="coming-soon">SOON</span>
          </button>
        </nav>

        <div className="nav-section-label domain-label">FUNDING DOMAINS</div>
        <div className="domain-list">
          <div><span className="domain-dot dot-cdf" />NG-CDF</div>
          <div><span className="domain-dot dot-ngaaf" />NGAAF</div>
          <div><span className="domain-dot dot-capitation" />School capitation</div>
        </div>

        <div className="sidebar-bottom">
          <div className="privacy-card">
            <div className="privacy-icon"><ShieldCheck size={17} /></div>
            <div>
              <strong>Evidence first</strong>
              <p>Flags prompt review. They are not findings of wrongdoing.</p>
            </div>
          </div>
          <button className="help-link"><CircleHelp size={17} /> About this prototype</button>
          <div className="profile-row">
            <div className="profile-avatar">DA</div>
            <div className="profile-copy"><strong>Demo analyst</strong><span>Read-only access</span></div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <div className="breadcrumbs"><span>DIRA</span><span className="crumb-slash">/</span><strong>{view}</strong></div>
          <div className="topbar-actions">
            <span className="prototype-pill"><span /> SYNTHETIC DATA</span>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
            <div className="topbar-divider" />
            <div className="period-picker"><span>Funding period</span><strong>FY 2025/26</strong><ChevronDown size={15} /></div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span className="live-dot" /> NATIONAL OVERVIEW <span className="eyebrow-divider">/</span> KENYA</div>
              <h1>{view === 'Overview' ? 'Funding at a glance' : view}</h1>
              <p className="page-subtitle">
                {view === 'Overview' && 'A clearer view of allocation, disbursement and reported receipt.'}
                {view === 'Funding records' && 'Browse funding records and their reported financial stages.'}
                {view === 'Verification' && 'Deterministic comparisons for authorised human review.'}
              </p>
            </div>
            <div className="heading-actions">
              <button className="secondary-button" onClick={() => window.print()}><FileText size={16} /> Export snapshot</button>
              <button className="primary-button" onClick={() => changeView('Funding records')}><BookOpenCheck size={16} /> View records</button>
            </div>
          </div>

          <div className="notice-banner">
            <div className="notice-mark"><Activity size={17} /></div>
            <p><strong>Prototype workspace.</strong> All displayed records are synthetic examples for demonstration; they are not actual public-fund data.</p>
            <button onClick={() => changeView('Verification')}>How to read flags <ArrowUpRight size={14} /></button>
          </div>

          {view === 'Overview' && (
            <Overview
              summary={summary}
              records={records}
              findings={findings}
              onViewRecords={() => changeView('Funding records')}
              onViewVerification={() => changeView('Verification')}
            />
          )}
          {view === 'Funding records' && (
            <RecordsView
              records={records}
              filteredRecords={filteredRecords}
              domainFilter={domainFilter}
              setDomainFilter={setDomainFilter}
              search={search}
              setSearch={setSearch}
            />
          )}
          {view === 'Verification' && <VerificationView findings={findings} />}
          <footer className="page-footer">
            <span>DIRA <b>·</b> Public Funds Transparency Prototype</span>
            <span><span className="footer-status" /> Systems operational <b>·</b> Data last updated 18 Jun 2026</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  children: ReactNode;
}) {
  return <button className={`nav-item ${active ? 'nav-active' : ''}`} onClick={onClick}>{icon}{children}</button>;
}

function LoadingOrError({ message }: { message: string }) {
  return <div className={`data-message ${message.startsWith('Loading') ? '' : 'data-error'}`}>{message}</div>;
}

function Overview({
  summary,
  records,
  findings,
  onViewRecords,
  onViewVerification,
}: {
  summary: Result<FundingSummary>;
  records: Result<FundingRecord[]>;
  findings: Result<VerificationFinding[]>;
  onViewRecords: () => void;
  onViewVerification: () => void;
}) {
  const discrepancyCount = findings.data?.filter((item) => item.status !== 'matched').length;
  return (
    <>
      {summary.data ? (
        <section className="metrics-grid" aria-label="Funding metrics">
          <MetricCard label="Total allocation" value={money(summary.data.totalAllocationKes)} change="Across all demo records" icon={<Wallet size={18} />} tone="green" />
          <MetricCard label="Reported received" value={money(summary.data.totalReceivedKes)} change="Recipient-reported amounts" icon={<ArrowDownRight size={19} />} tone="blue" />
          <MetricCard label="Records in workspace" value={String(summary.data.recordCount).padStart(2, '0')} change="Across 3 funding domains" icon={<FileText size={18} />} tone="purple" />
          <MetricCard label="Needs review" value={String(summary.data.pendingReviewCount).padStart(2, '0')} change="Missing or differing records" icon={<Activity size={18} />} tone="amber" />
        </section>
      ) : <LoadingOrError message={summary.error} />}

      <section className="middle-grid">
        <div className="panel allocation-panel">
          <div className="panel-heading">
            <div><h2>Funding by domain</h2><p>Allocation compared with reported receipt</p></div>
            <button className="bare-button" aria-label="Funding chart information"><CircleHelp size={17} /></button>
          </div>
          {summary.data ? (
            <div className="domain-chart">
              <div className="chart-legend"><span><i className="legend-allocation" /> Allocation</span><span><i className="legend-received" /> Reported received</span></div>
              {summary.data.domainTotals.map((domain, index) => {
                const max = Math.max(...summary.data!.domainTotals.map((item) => item.allocationKes));
                return (
                  <div className="chart-row" key={domain.domain}>
                    <div className="chart-label"><span className={`domain-dot dot-${index}`} />{domain.domain}</div>
                    <div className="chart-bars">
                      <div className="bar-track"><div className={`bar-fill bar-allocation fill-${index}`} style={{ width: `${(domain.allocationKes / max) * 100}%` }} /></div>
                      <div className="bar-track"><div className={`bar-fill bar-received fill-${index}`} style={{ width: `${(domain.receivedKes / max) * 100}%` }} /></div>
                    </div>
                    <div className="chart-value">{money(domain.allocationKes)}</div>
                  </div>
                );
              })}
              <div className="chart-axis"><span>0</span><span>2.5m</span><span>5m</span><span>7.5m</span><span>10m KES</span></div>
            </div>
          ) : <LoadingOrError message={summary.error} />}
        </div>

        <div className="panel verification-panel">
          <div className="panel-heading">
            <div><h2>Verification snapshot</h2><p>Disbursement vs. recorded receipt</p></div>
            <div className="snapshot-icon"><ClipboardCheck size={18} /></div>
          </div>
          {findings.data ? (
            <>
              <div className="snapshot-total">
                <strong>{String(discrepancyCount ?? 0).padStart(2, '0')}</strong>
                <span>items need a closer look</span>
              </div>
              <div className="snapshot-progress">
                <div><span>Matching comparisons</span><strong>{findings.data.filter((item) => item.status === 'matched').length} / {findings.data.length}</strong></div>
                <div className="progress-track"><span style={{ width: `${(findings.data.filter((item) => item.status === 'matched').length / Math.max(findings.data.length, 1)) * 100}%` }} /></div>
                <p>Matching records are not independently verified.</p>
              </div>
              <button className="text-button" onClick={onViewVerification}>Review verification results <ArrowUpRight size={15} /></button>
            </>
          ) : <LoadingOrError message={findings.error} />}
        </div>
      </section>

      <section className="panel records-panel">
        <div className="panel-heading records-heading">
          <div><h2>Recent funding records</h2><p>Latest updates across the three funding domains</p></div>
          <button className="text-button" onClick={onViewRecords}>View all records <ArrowUpRight size={15} /></button>
        </div>
        {records.data ? <FundingTable records={records.data.slice(0, 5)} /> : <LoadingOrError message={records.error} />}
      </section>
    </>
  );
}

function MetricCard({ label, value, change, icon, tone }: { label: string; value: string; change: string; icon: ReactNode; tone: string }) {
  return (
    <article className="metric-card">
      <div className="metric-top"><span>{label}</span><div className={`metric-icon ${tone}`}>{icon}</div></div>
      <div className="metric-value">{value}</div>
      <div className="metric-change"><span>{change}</span><span className="metric-trend"><ArrowUpRight size={13} /></span></div>
    </article>
  );
}

function RecordsView({
  records,
  filteredRecords,
  domainFilter,
  setDomainFilter,
  search,
  setSearch,
}: {
  records: Result<FundingRecord[]>;
  filteredRecords: FundingRecord[];
  domainFilter: string;
  setDomainFilter: (value: string) => void;
  search: string;
  setSearch: (value: string) => void;
}) {
  return (
    <section className="panel records-panel full-records">
      <div className="records-toolbar">
        <div><h2>Funding records</h2><p>Allocation, disbursement, receipt and expenditure remain separate stages.</p></div>
        <div className="filter-controls">
          <label className="search-field"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records" /></label>
          <label className="select-field"><SlidersHorizontal size={15} /><select value={domainFilter} onChange={(event) => setDomainFilter(event.target.value)}><option>All programmes</option><option>NG-CDF</option><option>NGAAF</option><option>Capitation</option></select></label>
        </div>
      </div>
      {records.data ? <FundingTable records={filteredRecords} /> : <LoadingOrError message={records.error} />}
      {records.data && filteredRecords.length === 0 && <div className="empty-state">No records match these filters.</div>}
    </section>
  );
}

function VerificationView({ findings }: { findings: Result<VerificationFinding[]> }) {
  return (
    <section className="panel records-panel full-records">
      <div className="records-toolbar">
        <div><h2>Verification results</h2><p>Comparisons use disbursement and receipt values for the same demo record.</p></div>
        <span className="review-guidance"><ShieldCheck size={15} /> Human review required</span>
      </div>
      {findings.data ? (
        <div className="verification-list">
          {findings.data.map((finding) => (
            <article className="finding-row" key={finding.recordId}>
              <div className={`finding-icon ${finding.status}`}><ClipboardCheck size={18} /></div>
              <div className="finding-main">
                <div className="finding-title"><strong>{finding.entity}</strong><StatusBadge status={finding.status} /></div>
                <div className="record-meta">{finding.reference} <span>·</span> {finding.domain}</div>
                <p>{finding.explanation}</p>
              </div>
              <div className="finding-difference">
                <span>{finding.status === 'missing_evidence' ? 'Receipt' : 'Difference'}</span>
                <strong>{finding.differenceKes === null ? 'Not recorded' : money(finding.differenceKes)}</strong>
              </div>
            </article>
          ))}
        </div>
      ) : <LoadingOrError message={findings.error} />}
      <div className="disclaimer"><ShieldCheck size={16} /><span>A discrepancy or missing value is a prompt to review source documents; it is not evidence of misuse or wrongdoing.</span></div>
    </section>
  );
}

function FundingTable({ records }: { records: FundingRecord[] }) {
  return (
    <div className="table-scroll">
      <table className="funding-table">
        <thead><tr><th>RECORD / ENTITY</th><th>DOMAIN</th><th>PERIOD</th><th>ALLOCATION</th><th>REPORTED RECEIPT</th><th>STATUS</th></tr></thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td><div className="record-name">{record.entity}</div><div className="record-meta">{record.reference} <span>·</span> {record.county}</div></td>
              <td><DomainTag domain={record.domain} /></td>
              <td className="period-cell">{record.period}</td>
              <td className="amount-cell">{money(record.allocationKes)}</td>
              <td className="amount-cell">{record.receivedKes === null ? <span className="not-reported">Not recorded</span> : money(record.receivedKes)}</td>
              <td><RecordStatusBadge status={record.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      {records.length === 0 && <div className="empty-state">No funding records to display.</div>}
    </div>
  );
}

function DomainTag({ domain }: { domain: FundingRecord['domain'] }) {
  const tagClass = domain === 'NG-CDF' ? 'cdf-tag' : domain === 'NGAAF' ? 'ngaaf-tag' : 'cap-tag';
  return <span className={`domain-tag ${tagClass}`}><i />{domain}</span>;
}

function StatusBadge({ status }: { status: VerificationFinding['status'] }) {
  const labels = { matched: 'Matched', discrepancy: 'Review difference', missing_evidence: 'Missing receipt' };
  return <span className={`status-badge status-${status}`}><i />{labels[status]}</span>;
}

function RecordStatusBadge({ status }: { status: FundingRecord['status'] }) {
  const label = status === 'verified' ? 'Record reviewed' : 'Pending review';
  return <span className={`status-badge record-status-${status}`}><i />{label}</span>;
}

export default App;
