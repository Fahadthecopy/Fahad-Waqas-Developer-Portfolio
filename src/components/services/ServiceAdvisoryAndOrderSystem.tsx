/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Globe,
  Search,
  Check,
  Trash2,
  Edit3,
  Send,
  ShieldAlert,
  RefreshCw,
  Clock,
  Info,
  ChevronDown,
  FileText,
  Phone,
  SlidersHorizontal
} from 'lucide-react';
import {
  SERVICE_CATALOG,
  SERVICE_CATEGORY_LABELS,
  SUPPORTED_COUNTRIES,
  VERIFIED_FALLBACK_EXCHANGE_RATE,
  formatUsd,
  formatPkr,
  type ExchangeRateInfo,
  type PersistedServiceRequest,
  type RequestStatusType,
  type ServiceCatalogItem,
  type ServiceCategoryId
} from '../../data/serviceCatalog';
import { SERVICE_ADVISORY_DATA } from '../../data/serviceAdvisoryData';

interface StoredTokenEntry {
  reference: string;
  accessToken: string;
  serviceId: ServiceCategoryId;
}

const STORAGE_KEY_REQUESTS = 'fw_service_request_tokens_v1';

function readStoredTokens(): StoredTokenEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_REQUESTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredToken(entry: StoredTokenEntry) {
  const existing = readStoredTokens().filter((e) => e.reference !== entry.reference);
  window.localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify([entry, ...existing]));
}

function getStatusBadgeMeta(status: RequestStatusType): {
  classes: string;
  dotClass: string;
  label: string;
} {
  switch (status) {
    case 'Approved':
    case 'Completed':
      return {
        classes: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/35',
        dotClass: 'text-emerald-400',
        label: status
      };
    case 'Cancelled':
    case 'Cancellation Requested':
      return {
        classes: 'text-rose-300 bg-rose-500/10 border-rose-500/35',
        dotClass: 'text-rose-400',
        label: status
      };
    case 'Modification Requested':
    case 'Under Review':
      return {
        classes: 'text-amber-300 bg-amber-500/10 border-amber-500/35',
        dotClass: 'text-amber-400',
        label: status
      };
    case 'Submitted':
    case 'In Progress':
      return {
        classes: 'text-sky-300 bg-sky-500/10 border-sky-500/35',
        dotClass: 'text-sky-400',
        label: status
      };
    default:
      return {
        classes: 'text-slate-300 bg-slate-500/10 border-slate-500/35',
        dotClass: 'text-slate-400',
        label: status
      };
  }
}

function getPricingTagMeta(item: ServiceCatalogItem): {
  label: string;
  classes: string;
} {
  switch (item.pricingType) {
    case 'fixed':
      return {
        label: 'Fixed Price',
        classes: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30'
      };
    case 'starting':
      return {
        label: 'Starting Price',
        classes: 'text-sky-300 bg-sky-500/10 border-sky-500/30'
      };
    case 'requirement_based':
      return {
        label: 'Requirement-Based',
        classes: 'text-amber-300 bg-amber-500/10 border-amber-500/30'
      };
    case 'custom_quote':
    default:
      return {
        label: 'Custom Quote Required',
        classes: 'text-slate-300 bg-white/[0.05] border-white/[0.15]'
      };
  }
}

export interface SemanticDeltaRow {
  label: string;
  previousPercent: number;
  currentPercent: number;
  unit?: string;
  higherIsBetter?: boolean;
  note: string;
}

export function SemanticMetricComparisonCard({
  title,
  subtitle,
  isSample = true,
  rows
}: {
  title: string;
  subtitle: string;
  isSample?: boolean;
  rows: SemanticDeltaRow[];
}) {
  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="text-xs font-mono text-sky-400 flex items-center space-x-1.5">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isSample
                ? 'Illustrative Benchmark Comparison · Sample Format'
                : 'Measured Scope Benchmarks'}
            </span>
          </div>
          <h4 className="font-display text-white text-lg font-bold mt-0.5">{title}</h4>
          <p className="text-slate-400 text-xs mt-0.5">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="text-emerald-400 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> Improvement
          </span>
          <span className="text-rose-400 flex items-center gap-1">
            <ArrowDownRight className="w-3.5 h-3.5" /> Decline / Risk
          </span>
          <span className="text-slate-400 flex items-center gap-1">
            <Minus className="w-3.5 h-3.5" /> ±0% Neutral
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {rows.map((row) => {
          const diff = row.currentPercent - row.previousPercent;
          const unit = row.unit ?? '%';
          const higherGood = row.higherIsBetter !== false;
          const isPositiveOutcome = diff === 0 ? null : higherGood ? diff > 0 : diff < 0;

          const badgeClasses =
            diff === 0
              ? 'text-slate-300 bg-slate-500/10 border-slate-500/30'
              : isPositiveOutcome
              ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/35'
              : 'text-rose-300 bg-rose-500/10 border-rose-500/35';

          const barColor =
            diff === 0
              ? 'bg-slate-400'
              : isPositiveOutcome
              ? 'bg-emerald-400'
              : 'bg-rose-400';

          return (
            <div
              key={row.label}
              className="p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-white">{row.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{row.note}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg border text-[11px] font-mono font-semibold shrink-0 flex items-center gap-1 tabular-nums ${badgeClasses}`}
                >
                  {diff > 0 ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : diff < 0 ? (
                    <ArrowDownRight className="w-3 h-3" />
                  ) : (
                    <Minus className="w-3 h-3" />
                  )}
                  <span>
                    {diff > 0 ? `+${diff}${unit}` : diff === 0 ? `±0${unit}` : `${diff}${unit}`}
                  </span>
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>
                  Baseline: <strong className="text-slate-300">{row.previousPercent}{unit}</strong>
                </span>
                <span>
                  Target / Current:{' '}
                  <strong className="text-white">{row.currentPercent}{unit}</strong>
                </span>
              </div>

              <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden relative">
                <div
                  style={{ width: `${Math.min(100, Math.max(0, row.currentPercent))}%` }}
                  className={`h-full rounded-full ${barColor}`}
                />
                <div
                  style={{ width: `${Math.min(100, Math.max(0, row.previousPercent))}%` }}
                  className="h-full rounded-full bg-slate-500/45 absolute top-0 left-0"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ServiceAdvisoryAndOrderSystem({
  serviceId
}: {
  serviceId: ServiceCategoryId;
}) {
  const advisory = SERVICE_ADVISORY_DATA[serviceId];
  const serviceName = SERVICE_CATEGORY_LABELS[serviceId];

  const catalogItems = useMemo(
    () => SERVICE_CATALOG.filter((item) => item.serviceId === serviceId),
    [serviceId]
  );

  // Sub-view organizer to keep UI crisp and scannable
  const [activeAdvisoryTab, setActiveAdvisoryTab] = useState<'capabilities' | 'mistakes' | 'solutions'>('capabilities');
  const [expandedMistakeId, setExpandedMistakeId] = useState<string | null>(
    advisory.mistakes[0]?.id || null
  );
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    advisory.mistakes[0]?.id || ''
  );

  // Country & Exchange Rate state
  const [countrySearch, setCountrySearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('Pakistan');
  const [rateInfo, setRateInfo] = useState<ExchangeRateInfo>(VERIFIED_FALLBACK_EXCHANGE_RATE);
  const [customRateEnabled, setCustomRateEnabled] = useState(false);
  const [customRateInput, setCustomRateInput] = useState<string>(
    String(VERIFIED_FALLBACK_EXCHANGE_RATE.usdToPkr)
  );
  const [isRefreshingRate, setIsRefreshingRate] = useState(false);

  // Client Selection State
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [orderStep, setOrderStep] = useState<'select' | 'review' | 'submitted'>('select');
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Client Intake Fields
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Submitted Order Lifecycle State (edit / cancel / history)
  const [activeRequest, setActiveRequest] = useState<PersistedServiceRequest | null>(null);
  const [activeToken, setActiveToken] = useState<string | null>(null);
  const [isEditingSubmitted, setIsEditingSubmitted] = useState(false);
  const [editSelectedIds, setEditSelectedIds] = useState<string[]>([]);
  const [editNotes, setEditNotes] = useState('');
  const [editReason, setEditReason] = useState('');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Reset when service changes inside the single container
  useEffect(() => {
    setExpandedMistakeId(advisory.mistakes[0]?.id || null);
    setSelectedProblemId(advisory.mistakes[0]?.id || '');
    setSelectedIds([]);
    setOrderStep('select');
    setShowSubmitConfirm(false);
    setFormError(null);
    setActionFeedback(null);
    setIsEditingSubmitted(false);
    setShowCancelDialog(false);

    // Load last saved request for this service if any exists for this browser
    const stored = readStoredTokens().find((entry) => entry.serviceId === serviceId);
    if (stored) {
      fetch(`/api/service-requests/${encodeURIComponent(stored.reference)}`, {
        headers: { 'x-request-token': stored.accessToken }
      })
        .then(async (res) => {
          if (!res.ok) return null;
          const data = (await res.json()) as { request?: PersistedServiceRequest };
          return data.request || null;
        })
        .then((req) => {
          if (req) {
            setActiveRequest(req);
            setActiveToken(stored.accessToken);
            setEditSelectedIds(req.selectedItemIds);
            setEditNotes(req.additionalNotes || '');
          } else {
            setActiveRequest(null);
            setActiveToken(null);
          }
        })
        .catch(() => {
          setActiveRequest(null);
          setActiveToken(null);
        });
    } else {
      setActiveRequest(null);
      setActiveToken(null);
    }
  }, [serviceId, advisory.mistakes]);

  // Load live / verified USD -> PKR exchange rate
  const fetchExchangeRate = async () => {
    setIsRefreshingRate(true);
    try {
      const res = await fetch('/api/exchange-rate');
      if (res.ok) {
        const data = (await res.json()) as ExchangeRateInfo;
        if (typeof data.usdToPkr === 'number' && data.usdToPkr > 0) {
          setRateInfo(data);
          if (!customRateEnabled) {
            setCustomRateInput(String(data.usdToPkr));
          }
        }
      }
    } catch {
      setRateInfo(VERIFIED_FALLBACK_EXCHANGE_RATE);
    } finally {
      setIsRefreshingRate(false);
    }
  };

  useEffect(() => {
    fetchExchangeRate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const effectiveRate = useMemo(() => {
    if (!customRateEnabled) return rateInfo.usdToPkr;
    const parsed = parseFloat(customRateInput);
    if (Number.isFinite(parsed) && parsed >= 50 && parsed <= 2000) {
      return parsed;
    }
    return rateInfo.usdToPkr;
  }, [customRateEnabled, customRateInput, rateInfo.usdToPkr]);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return SUPPORTED_COUNTRIES;
    return SUPPORTED_COUNTRIES.filter((c) => c.name.toLowerCase().includes(q));
  }, [countrySearch]);

  const activeCountryMeta =
    SUPPORTED_COUNTRIES.find((c) => c.name === selectedCountry) || SUPPORTED_COUNTRIES[0];

  const selectedItems = useMemo(
    () => catalogItems.filter((item) => selectedIds.includes(item.id)),
    [catalogItems, selectedIds]
  );

  // Dynamic subtotal breakdown
  const pricingSummary = useMemo(() => {
    let confirmedFixedUsd = 0;
    let estimatedStartingUsd = 0;
    let customQuoteCount = 0;

    for (const item of selectedItems) {
      if (item.pricingType === 'fixed' && item.priceUsd !== null) {
        confirmedFixedUsd += item.priceUsd;
      } else if (
        (item.pricingType === 'starting' || item.pricingType === 'requirement_based') &&
        item.priceUsd !== null
      ) {
        estimatedStartingUsd += item.priceUsd;
      } else {
        customQuoteCount += 1;
      }
    }

    const totalUsd = Number((confirmedFixedUsd + estimatedStartingUsd).toFixed(2));
    return {
      confirmedFixedUsd: Number(confirmedFixedUsd.toFixed(2)),
      estimatedStartingUsd: Number(estimatedStartingUsd.toFixed(2)),
      totalUsd,
      customQuoteCount
    };
  }, [selectedItems]);

  const toggleItemSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setFormError(null);
  };

  const selectSuggestedFix = (catalogId?: string) => {
    if (!catalogId) return;
    setSelectedIds((prev) => (prev.includes(catalogId) ? prev : [...prev, catalogId]));
    setOrderStep('select');
    const el = document.getElementById(`service-order-configurator-${serviceId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleProceedToReview = () => {
    if (selectedItems.length === 0) {
      setFormError('Select at least one service option to review your request.');
      return;
    }
    setFormError(null);
    setOrderStep('review');
  };

  const handleValidateBeforeConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (selectedItems.length === 0) {
      setFormError('Your order cannot be empty. Please select at least one item.');
      return;
    }
    if (clientName.trim().length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      setFormError('Please provide a valid email address.');
      return;
    }
    if (!termsAccepted) {
      setFormError('Please accept the pricing & scope terms before submitting.');
      return;
    }
    setShowSubmitConfirm(true);
  };

  const handleConfirmSubmitRequest = async () => {
    setIsSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch('/api/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId,
          country: selectedCountry,
          clientName: clientName.trim(),
          clientEmail: clientEmail.trim(),
          clientPhone: clientPhone.trim(),
          websiteUrl: websiteUrl.trim(),
          additionalNotes: additionalNotes.trim(),
          selectedItemIds: selectedIds
        })
      });

      const data = (await res.json()) as {
        error?: string;
        request?: PersistedServiceRequest;
        accessToken?: string;
      };

      if (!res.ok || !data.request || !data.accessToken) {
        setShowSubmitConfirm(false);
        setFormError(
          data.error || 'Server could not confirm your request submission. Please try again.'
        );
        return;
      }

      saveStoredToken({
        reference: data.request.reference,
        accessToken: data.accessToken,
        serviceId
      });
      setActiveRequest(data.request);
      setActiveToken(data.accessToken);
      setEditSelectedIds(data.request.selectedItemIds);
      setEditNotes(data.request.additionalNotes || '');
      setShowSubmitConfirm(false);
      setOrderStep('submitted');
      setActionFeedback({
        type: 'success',
        message: `Backend confirmed receipt of request ${data.request.reference}.`
      });
    } catch {
      setShowSubmitConfirm(false);
      setFormError(
        'Network error: Unable to reach the server to verify submission. Your request was not marked as submitted.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveModifiedRequest = async () => {
    if (!activeRequest || !activeToken) return;
    if (editSelectedIds.length === 0) {
      setActionFeedback({
        type: 'error',
        message: 'Keep at least one item selected, or use Cancel Request instead.'
      });
      return;
    }
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const res = await fetch(
        `/api/service-requests/${encodeURIComponent(activeRequest.reference)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-request-token': activeToken
          },
          body: JSON.stringify({
            action: 'modify',
            selectedItemIds: editSelectedIds,
            country: selectedCountry,
            additionalNotes: editNotes,
            modificationNote: editReason.trim() || 'Client updated selected service items.'
          })
        }
      );
      const data = (await res.json()) as {
        error?: string;
        request?: PersistedServiceRequest;
      };
      if (!res.ok || !data.request) {
        setActionFeedback({
          type: 'error',
          message: data.error || 'Could not update your service request.'
        });
        return;
      }
      setActiveRequest(data.request);
      setEditSelectedIds(data.request.selectedItemIds);
      setIsEditingSubmitted(false);
      setEditReason('');
      setActionFeedback({
        type: 'success',
        message: `Updated request ${data.request.reference}. New status: ${data.request.status}.`
      });
    } catch {
      setActionFeedback({
        type: 'error',
        message: 'Network error while updating your request.'
      });
    } finally {
      setActionBusy(false);
    }
  };

  const handleConfirmCancellation = async () => {
    if (!activeRequest || !activeToken) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const res = await fetch(
        `/api/service-requests/${encodeURIComponent(activeRequest.reference)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-request-token': activeToken
          },
          body: JSON.stringify({
            action: 'cancel',
            reason: cancelReason.trim() || 'Client requested cancellation.'
          })
        }
      );
      const data = (await res.json()) as {
        error?: string;
        request?: PersistedServiceRequest;
      };
      if (!res.ok || !data.request) {
        setActionFeedback({
          type: 'error',
          message: data.error || 'Could not submit cancellation request.'
        });
        return;
      }
      setActiveRequest(data.request);
      setShowCancelDialog(false);
      setCancelReason('');
      setActionFeedback({
        type: 'success',
        message: `Request ${data.request.reference} status updated to: ${data.request.status}.`
      });
    } catch {
      setActionFeedback({
        type: 'error',
        message: 'Network error while sending cancellation request.'
      });
    } finally {
      setActionBusy(false);
    }
  };

  const selectedProblem =
    advisory.mistakes.find((m) => m.id === selectedProblemId) || advisory.mistakes[0];

  return (
    <div className="space-y-6">
      {/* ========================================================================
          SECTION A: CAPABILITIES MATRIX + MISTAKES + PROBLEM -> SOLUTION
         ======================================================================== */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/90 border border-white/[0.08] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-sky-400">
              {serviceName} · Transparency, Mistakes & Solutions
            </div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Capabilities, Common Client Mistakes & Problem → Solution Guide
            </h4>
          </div>

          <div
            role="tablist"
            aria-label={`${serviceName} Advisory Views`}
            className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#050811] border border-white/[0.08] w-fit"
          >
            {[
              { id: 'capabilities' as const, label: 'What I Can / Cannot Do' },
              {
                id: 'mistakes' as const,
                label: `Client Mistakes (${advisory.mistakes.length})`
              },
              { id: 'solutions' as const, label: 'Problem → Solution' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeAdvisoryTab === tab.id}
                onClick={() => setActiveAdvisoryTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeAdvisoryTab === tab.id
                    ? 'bg-sky-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SUB-VIEW 1: WHAT I CAN DO / CANNOT DO / REQUIRES DISCUSSION */}
        {activeAdvisoryTab === 'capabilities' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Green: Can Do */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#050811]/90 border border-emerald-500/35 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Available · What I CAN Do</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {advisory.capabilities.canDo.map((line) => (
                  <li key={line} className="flex items-start space-x-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Red: Cannot Do */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#050811]/90 border border-rose-500/35 space-y-3">
              <div className="flex items-center space-x-2 text-rose-400 font-semibold text-sm">
                <XCircle className="w-4 h-4 shrink-0" />
                <span>Not Offered · What I CANNOT Do</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {advisory.capabilities.cannotDo.map((line) => (
                  <li key={line} className="flex items-start space-x-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Amber: Requires Info */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#050811]/90 border border-amber-500/35 space-y-3">
              <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Depends on Scope · Requires Additional Info</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {advisory.capabilities.requiresInfo.map((line) => (
                  <li key={line} className="flex items-start space-x-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* SUB-VIEW 2: ALL COMMON CLIENT MISTAKES (EXPANDABLE ACCORDIONS) */}
        {activeAdvisoryTab === 'mistakes' && (
          <div className="space-y-2.5">
            <p className="text-xs text-slate-400 mb-3">
              Review common {serviceName} pitfalls clients face before starting—click any mistake to see why it happens, its impact, and how we solve it cleanly.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {advisory.mistakes.map((m, idx) => {
                const isOpen = expandedMistakeId === m.id;
                return (
                  <div
                    key={m.id}
                    className={`rounded-2xl border overflow-hidden h-fit transition-colors ${
                      isOpen
                        ? 'bg-[#050811] border-rose-400/45 md:col-span-2'
                        : 'bg-[#050811]/75 border-white/[0.08] hover:border-white/[0.18]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedMistakeId(isOpen ? null : m.id)}
                      aria-expanded={isOpen}
                      className="w-full p-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <span className="text-[11px] font-mono text-rose-400 shrink-0 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-white text-xs sm:text-sm font-semibold truncate">
                          {m.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-rose-400' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="p-4 pt-3 border-t border-white/[0.06] space-y-3 text-xs">
                        <p className="text-slate-200 leading-relaxed">{m.simpleExplanation}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          <div className="p-3 rounded-xl bg-[#0b101e] border border-amber-500/25">
                            <div className="text-[11px] font-mono text-amber-400 font-semibold">
                              Why It Happens
                            </div>
                            <p className="text-slate-300 mt-1 leading-relaxed">{m.whyItHappens}</p>
                          </div>

                          <div className="p-3 rounded-xl bg-[#0b101e] border border-rose-500/25">
                            <div className="text-[11px] font-mono text-rose-400 font-semibold">
                              Problems & Project Impact
                            </div>
                            <p className="text-slate-300 mt-1 leading-relaxed">
                              {m.problemsCreated} {m.projectImpact}
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-[#0b101e] border border-sky-500/25">
                            <div className="text-[11px] font-mono text-sky-400 font-semibold">
                              Recommended Solution
                            </div>
                            <p className="text-slate-300 mt-1 leading-relaxed">
                              {m.recommendedSolution}
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-[#0b101e] border border-emerald-500/25 flex flex-col justify-between gap-2">
                            <div>
                              <div className="text-[11px] font-mono text-emerald-400 font-semibold">
                                How I Help Resolve It
                              </div>
                              <p className="text-slate-300 mt-1 leading-relaxed">{m.howIHelp}</p>
                            </div>
                            {m.suggestedCatalogId && (
                              <button
                                type="button"
                                onClick={() => selectSuggestedFix(m.suggestedCatalogId)}
                                className="mt-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-400 text-emerald-300 hover:text-slate-950 border border-emerald-500/35 text-[11px] font-semibold transition-colors cursor-pointer text-center"
                              >
                                Select Related Service ↓
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUB-VIEW 3: INTERACTIVE PROBLEM -> SOLUTION FLOW SYSTEM */}
        {activeAdvisoryTab === 'solutions' && selectedProblem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Problem Picker */}
            <div className="lg:col-span-5 space-y-2 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar">
              <div className="text-xs font-mono text-slate-400 mb-2">
                Select a Client Problem to Trace the Solution:
              </div>
              {advisory.mistakes.map((item) => {
                const active = item.id === selectedProblem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProblemId(item.id)}
                    className={`w-full p-3 rounded-xl text-left border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#050811] border-sky-400/60 text-white'
                        : 'bg-[#050811]/60 border-white/[0.07] text-slate-300 hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{item.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      {item.simpleExplanation}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 5-Stage Visual Vertical Flow */}
            <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-[#050811]/95 border border-white/[0.08] space-y-2.5">
              {[
                {
                  label: '1. CLIENT PROBLEM',
                  text: `${selectedProblem.title}: ${selectedProblem.simpleExplanation}`,
                  border: 'border-rose-500/40 text-rose-300'
                },
                {
                  label: '2. WHY IT HAPPENS',
                  text: selectedProblem.whyItHappens,
                  border: 'border-amber-500/40 text-amber-300'
                },
                {
                  label: '3. POSSIBLE CONSEQUENCES',
                  text: `${selectedProblem.problemsCreated} ${selectedProblem.projectImpact}`,
                  border: 'border-rose-500/35 text-rose-200'
                },
                {
                  label: '4. RECOMMENDED SOLUTION',
                  text: selectedProblem.recommendedSolution,
                  border: 'border-sky-500/40 text-sky-300'
                },
                {
                  label: '5. SERVICE I CAN PROVIDE',
                  text: selectedProblem.howIHelp,
                  border: 'border-emerald-500/45 text-emerald-300'
                }
              ].map((stage, i, arr) => (
                <div key={stage.label} className="space-y-1.5">
                  <div className={`p-3 rounded-xl bg-[#0b101e] border ${stage.border}`}>
                    <div className="text-[10px] font-mono font-bold tracking-wide">
                      {stage.label}
                    </div>
                    <p className="text-xs text-slate-200 mt-1 leading-relaxed">{stage.text}</p>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="flex justify-center">
                      <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  )}
                </div>
              ))}

              {selectedProblem.suggestedCatalogId && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => selectSuggestedFix(selectedProblem.suggestedCatalogId)}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Select Recommended Solution in Pricing Builder Below ↓
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================
          SECTION B: CLIENT SELECTION, COUNTRY, LIVE USD/PKR CALCULATOR & ORDERS
         ======================================================================== */}
      <div
        id={`service-order-configurator-${serviceId}`}
        className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/95 border border-sky-400/25 space-y-6"
      >
        {/* Header + Country & Exchange Rate Controls */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 border-b border-white/[0.08]">
          <div className="max-w-xl">
            <div className="text-xs font-mono text-sky-400">
              {serviceName} · Interactive Service Configurator & Quotation
            </div>
            <h4 className="font-display text-white text-xl sm:text-2xl font-bold mt-0.5">
              Select Only What You Need (Live USD & PKR)
            </h4>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
              Check individual {serviceName} tasks below, adjust your country, review confirmed vs. estimated items, and submit an official request with full edit & cancellation tracking.
            </p>
          </div>

          {/* Country Selector + Verified Exchange Rate Card */}
          <div className="p-4 rounded-2xl bg-[#050811] border border-white/[0.08] space-y-3 w-full lg:w-[410px] shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-sky-400" />
                <span>Client Location & Currency View</span>
              </span>
              <button
                type="button"
                onClick={fetchExchangeRate}
                disabled={isRefreshingRate}
                className="text-[11px] font-mono text-sky-400 hover:text-sky-300 flex items-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshingRate ? 'animate-spin' : ''}`} />
                <span>Refresh Rate</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Filter country..."
                  aria-label="Filter country list"
                  className="w-full pl-8 pr-2.5 py-2 rounded-xl bg-[#0b101e] border border-white/[0.08] text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                />
              </div>

              <select
                aria-label="Select Client Country"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-[#0b101e] border border-white/[0.08] text-xs text-white focus:outline-none focus:border-sky-400 cursor-pointer"
              >
                {filteredCountries.map((c) => (
                  <option key={c.code} value={c.name}>
                    {c.name} ({c.preferredPrimaryCurrency})
                  </option>
                ))}
                {!filteredCountries.some((c) => c.name === selectedCountry) && (
                  <option value={selectedCountry}>{selectedCountry}</option>
                )}
              </select>
            </div>

            <div className="text-[11px] text-slate-400 leading-relaxed">
              <strong className="text-slate-200">{activeCountryMeta.name}:</strong>{' '}
              {activeCountryMeta.applicableNote}
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <div className="text-slate-300 tabular-nums">
                1 USD ={' '}
                <strong className="text-emerald-400">Rs. {effectiveRate.toFixed(2)}</strong>
              </div>
              <span className="text-slate-400">
                {customRateEnabled
                  ? 'Custom Rate Active'
                  : rateInfo.isLive
                  ? `Live · Updated ${rateInfo.lastUpdated}`
                  : `Estimate (${rateInfo.lastUpdated})`}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px]">
              <label className="flex items-center space-x-1.5 text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customRateEnabled}
                  onChange={(e) => setCustomRateEnabled(e.target.checked)}
                  className="accent-sky-400 cursor-pointer"
                />
                <span>Configure manual rate</span>
              </label>
              {customRateEnabled && (
                <input
                  type="number"
                  step="0.5"
                  min="50"
                  max="2000"
                  value={customRateInput}
                  onChange={(e) => setCustomRateInput(e.target.value)}
                  aria-label="Manual USD to PKR exchange rate"
                  className="w-24 px-2 py-1 rounded-lg bg-[#0b101e] border border-sky-400/50 text-xs font-mono text-white text-right"
                />
              )}
            </div>
          </div>
        </div>

        {/* STEP 1: SERVICE SELECTION & LIVE PRICING */}
        {orderStep === 'select' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Selectable Service Options (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-300">
                  Available {serviceName} Options ({catalogItems.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedIds(catalogItems.map((i) => i.id))}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-200 text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    Select All
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    disabled={selectedIds.length === 0}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-rose-500/15 border border-white/[0.08] text-slate-300 hover:text-rose-300 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-40"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {catalogItems.map((item) => {
                  const checked = selectedIds.includes(item.id);
                  const tagMeta = getPricingTagMeta(item);
                  return (
                    <label
                      key={item.id}
                      className={`block p-4 rounded-2xl border transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#050811] border-sky-400/60'
                          : 'bg-[#050811]/70 border-white/[0.08] hover:border-white/[0.18]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start space-x-3 min-w-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItemSelection(item.id)}
                            className="mt-1 w-4 h-4 accent-sky-400 cursor-pointer shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-white text-sm font-semibold">{item.name}</span>
                              <span
                                className={`px-2 py-0.5 rounded-md border text-[10px] font-mono ${tagMeta.classes}`}
                              >
                                {tagMeta.label}
                              </span>
                            </div>
                            <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                              {item.shortDesc}
                            </p>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px] font-mono text-slate-400">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-sky-400" />
                                Delivery: {item.deliveryInfo}
                              </span>
                              {item.additionalRequirements && (
                                <span className="text-amber-300/90">
                                  Needs: {item.additionalRequirements}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 font-mono tabular-nums">
                          {item.priceUsd !== null ? (
                            <>
                              <div className="text-sm font-bold text-white">
                                {item.pricingType === 'starting' ? 'From ' : ''}
                                {formatUsd(item.priceUsd)}
                              </div>
                              <div className="text-[11px] text-emerald-400">
                                {formatPkr(item.priceUsd, effectiveRate)}
                              </div>
                            </>
                          ) : (
                            <div className="text-xs font-semibold text-amber-300">
                              Custom Quote
                              <br />
                              Required
                            </div>
                          )}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Pricing Calculator & Edit Controls (5 cols) */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-[#050811] border border-white/[0.1] space-y-4 lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center space-x-2">
                  <SlidersHorizontal className="w-4 h-4 text-sky-400" />
                  <h5 className="text-white text-sm font-bold">Live Pricing Summary</h5>
                </div>
                <span className="text-xs font-mono text-sky-300 tabular-nums">
                  Selected Services: {selectedItems.length}
                </span>
              </div>

              {selectedItems.length === 0 ? (
                <div className="py-6 text-center space-y-2 border border-dashed border-white/[0.1] rounded-xl px-4">
                  <div className="text-xs font-semibold text-slate-300">
                    No {serviceName} items selected yet
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Check one or more tasks on the left to calculate live USD and PKR totals automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.07] flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="text-white font-medium truncate">{item.name}</div>
                        <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                          {item.priceUsd !== null
                            ? `${formatUsd(item.priceUsd)} · ${formatPkr(item.priceUsd, effectiveRate)}`
                            : 'Custom Quote Required'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleItemSelection(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals Breakdown (Both USD & PKR Always Shown) */}
              <div className="p-4 rounded-xl bg-[#0b101e] border border-white/[0.08] space-y-2 text-xs">
                <div className="flex justify-between items-center text-slate-300 tabular-nums">
                  <span>Confirmed Fixed Items:</span>
                  <span className="font-mono">
                    {formatUsd(pricingSummary.confirmedFixedUsd)} (
                    {formatPkr(pricingSummary.confirmedFixedUsd, effectiveRate)})
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-300 tabular-nums">
                  <span>Estimated / Starting Items:</span>
                  <span className="font-mono">
                    {formatUsd(pricingSummary.estimatedStartingUsd)} (
                    {formatPkr(pricingSummary.estimatedStartingUsd, effectiveRate)})
                  </span>
                </div>
                {pricingSummary.customQuoteCount > 0 && (
                  <div className="flex justify-between items-center text-amber-300 tabular-nums">
                    <span>Custom Quote Required:</span>
                    <span className="font-mono">
                      {pricingSummary.customQuoteCount} item(s)
                    </span>
                  </div>
                )}

                <div className="pt-2.5 mt-2 border-t border-white/[0.08] flex items-baseline justify-between gap-2">
                  <div>
                    <div className="text-slate-400 text-[11px] font-mono">
                      Subtotal ({selectedCountry})
                    </div>
                    <div className="text-white text-xl font-display font-bold tabular-nums">
                      USD: {formatUsd(pricingSummary.totalUsd)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-400 text-[11px] font-mono">PKR Equivalent</div>
                    <div className="text-emerald-400 text-base font-mono font-bold tabular-nums">
                      PKR: {formatPkr(pricingSummary.totalUsd, effectiveRate)}
                    </div>
                  </div>
                </div>
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs">
                  {formError}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleProceedToReview}
                  className="flex-1 py-3 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Review Order & Submit →
                </button>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="py-3 px-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-300 text-xs font-medium cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: ORDER REVIEW & SUBMISSION FORM */}
        {orderStep === 'review' && (
          <form onSubmit={handleValidateBeforeConfirm} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h5 className="text-white text-base sm:text-lg font-bold">
                  Review Your {serviceName} Request
                </h5>
                <p className="text-slate-400 text-xs mt-0.5">
                  Verify selected items, edit or remove anything you no longer need, and confirm your contact details.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOrderStep('select')}
                className="px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-sky-400" />
                <span>Edit Order Items</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Review Summary Card */}
              <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#050811] border border-white/[0.08] space-y-3 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Client Country:</span>
                  <strong className="text-white">{selectedCountry}</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Service Category:</span>
                  <strong className="text-sky-400">{serviceName}</strong>
                </div>

                <div className="pt-2 border-t border-white/[0.07] space-y-2">
                  <div className="font-mono text-[11px] text-slate-400">Selected Items:</div>
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#0b101e] border border-white/[0.06]"
                    >
                      <div className="min-w-0">
                        <div className="text-white font-medium truncate">{item.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono tabular-nums">
                          {item.priceUsd !== null
                            ? `${formatUsd(item.priceUsd)} (${formatPkr(item.priceUsd, effectiveRate)})`
                            : 'Custom Quote Required'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleItemSelection(item.id)}
                        className="p-1 text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                        title="Remove from order"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/[0.08] space-y-1.5 tabular-nums">
                  <div className="flex justify-between text-white font-semibold">
                    <span>Total Estimated (USD):</span>
                    <span className="font-mono">{formatUsd(pricingSummary.totalUsd)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Total Estimated (PKR):</span>
                    <span className="font-mono">
                      {formatPkr(pricingSummary.totalUsd, effectiveRate)}
                    </span>
                  </div>
                  {pricingSummary.customQuoteCount > 0 && (
                    <p className="text-[11px] text-amber-300 pt-1">
                      Note: {pricingSummary.customQuoteCount} selected item(s) require manual quotation based on exact requirements and are excluded from automated totals.
                    </p>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.06] text-[11px] text-slate-400 leading-relaxed">
                  <strong className="text-slate-200">Terms & Scope Note:</strong> No fake charges or automatic billing occur here. Prices shown cover scoped tasks; starting estimates & custom quotes are confirmed with you in writing before work begins. No ranking or traffic guarantees are made.
                </div>
              </div>

              {/* Client Information Form */}
              <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-[#050811] border border-white/[0.08] space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] font-mono text-slate-300 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0b101e] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-300 block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0b101e] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-300 block mb-1">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      type="text"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+92 300 0610586"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0b101e] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-300 block mb-1">
                      Website URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="https://yourwebsite.com"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0b101e] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono text-slate-300 block mb-1">
                    Additional Project Requirements / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    placeholder="Share target deadlines, specific features to remove/add, or access questions..."
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0b101e] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <label className="flex items-start space-x-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 accent-sky-400 cursor-pointer"
                  />
                  <span>
                    I understand the listed pricing distinctions (fixed vs. starting estimate vs. custom quote) and want to submit this request for review.
                  </span>
                </label>

                {formError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs">
                    {formError}
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setOrderStep('select')}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white text-xs font-semibold cursor-pointer"
                  >
                    ← Edit Order
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Service Request</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Pre-Submission Confirmation Prompt */}
            {showSubmitConfirm && (
              <div className="p-4 rounded-2xl bg-[#050811] border border-amber-400/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-slate-200">
                  <strong className="text-amber-300 block">Confirm Final Submission</strong>
                  You are submitting {selectedItems.length} item(s) for {serviceName} (
                  {formatUsd(pricingSummary.totalUsd)} /{' '}
                  {formatPkr(pricingSummary.totalUsd, effectiveRate)}). Submit to server?
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleConfirmSubmitRequest}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting...' : 'Yes, Confirm & Submit'}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        {/* STEP 3 / ACTIVE REQUEST TRACKER, MODIFICATION & CANCELLATION */}
        {(orderStep === 'submitted' || activeRequest) && activeRequest && (
          <div className="p-5 rounded-2xl bg-[#050811] border border-emerald-500/35 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div>
                <div className="text-[11px] font-mono text-emerald-400">
                  Submitted Request Reference: {activeRequest.reference}
                </div>
                <h5 className="text-white text-base sm:text-lg font-bold mt-0.5">
                  {activeRequest.serviceCategoryName} Request ({activeRequest.country})
                </h5>
                <p className="text-xs text-slate-400 mt-0.5">
                  Submitted by {activeRequest.clientName} ({activeRequest.clientEmail})
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-xl border text-xs font-mono font-semibold ${
                    getStatusBadgeMeta(activeRequest.status).classes
                  }`}
                >
                  Status: {activeRequest.status}
                </span>
                {orderStep !== 'select' && (
                  <button
                    type="button"
                    onClick={() => setOrderStep('select')}
                    className="px-3 py-1 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 text-xs cursor-pointer"
                  >
                    New Selection
                  </button>
                )}
              </div>
            </div>

            {actionFeedback && (
              <div
                className={`p-3 rounded-xl border text-xs ${
                  actionFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/35 text-rose-300'
                }`}
              >
                {actionFeedback.message}
              </div>
            )}

            {/* Submitted Items & Totals */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="font-mono text-[11px] text-slate-400">
                  Confirmed Submitted Scope ({activeRequest.selectedItemsSnapshot.length} Items):
                </div>
                {activeRequest.selectedItemsSnapshot.map((it) => (
                  <div
                    key={it.id}
                    className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.07] flex items-center justify-between gap-2"
                  >
                    <span className="text-white font-medium">{it.name}</span>
                    <span className="font-mono text-slate-300 tabular-nums shrink-0">
                      {it.priceUsd !== null ? formatUsd(it.priceUsd) : 'Custom Quote'}
                    </span>
                  </div>
                ))}

                <div className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] flex flex-wrap justify-between gap-2 tabular-nums">
                  <span className="text-slate-300">
                    Estimated Total:{' '}
                    <strong className="text-white">
                      {formatUsd(activeRequest.totalEstimatedUsd)}
                    </strong>
                  </span>
                  <span className="text-emerald-400 font-mono font-bold">
                    Rs. {activeRequest.totalEstimatedPkr.toLocaleString('en-PK')}
                  </span>
                </div>

                {/* Next Steps */}
                <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-200 leading-relaxed">
                  <strong>Next Steps:</strong> Your request is logged with reference{' '}
                  <span className="font-mono">{activeRequest.reference}</span>. I will verify scope details and message you via email or WhatsApp (+92 300 0610586) before starting work.
                </div>
              </div>

              {/* Request History & Modify/Cancel Actions */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <div className="font-mono text-[11px] text-slate-400 mb-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-sky-400" />
                    <span>Modification & Status History</span>
                  </div>
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1 custom-scrollbar">
                    {activeRequest.history.map((entry, idx) => (
                      <div
                        key={`${entry.timestamp}-${idx}`}
                        className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.07]"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-white font-semibold">{entry.action}</span>
                          <span className="font-mono text-slate-400">
                            {new Date(entry.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{entry.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {activeRequest.status !== 'Cancelled' && activeRequest.status !== 'Completed' && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditSelectedIds(activeRequest.selectedItemIds);
                        setEditNotes(activeRequest.additionalNotes || '');
                        setIsEditingSubmitted((v) => !v);
                        setShowCancelDialog(false);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white text-xs font-semibold cursor-pointer"
                    >
                      {isEditingSubmitted ? 'Close Editor' : 'Edit Request'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCancelDialog(true);
                        setIsEditingSubmitted(false);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-semibold cursor-pointer"
                    >
                      Cancel Request
                    </button>
                  </div>
                )}

                <a
                  href={`https://wa.me/923000610586?text=${encodeURIComponent(
                    `Hi Fahad! Following up on my ${activeRequest.serviceCategoryName} request ${activeRequest.reference} (${formatUsd(activeRequest.totalEstimatedUsd)}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-semibold flex items-center justify-center space-x-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Share Reference on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Edit Submitted Request Panel */}
            {isEditingSubmitted && (
              <div className="p-4 rounded-2xl bg-[#0b101e] border border-sky-400/40 space-y-3 text-xs">
                <div className="font-semibold text-white">
                  Modify Selected Items for {activeRequest.reference}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {catalogItems.map((it) => {
                    const checked = editSelectedIds.includes(it.id);
                    return (
                      <label
                        key={it.id}
                        className="flex items-center space-x-2 p-2.5 rounded-xl bg-[#050811] border border-white/[0.07] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setEditSelectedIds((prev) =>
                              prev.includes(it.id)
                                ? prev.filter((x) => x !== it.id)
                                : [...prev, it.id]
                            )
                          }
                          className="accent-sky-400 cursor-pointer"
                        />
                        <span className="text-slate-200 truncate">{it.name}</span>
                      </label>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={editReason}
                  onChange={(e) => setEditReason(e.target.value)}
                  placeholder="Summary of modification (optional)"
                  className="w-full px-3 py-2 rounded-xl bg-[#050811] border border-white/[0.1] text-white text-xs"
                />
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Updated additional notes..."
                  className="w-full px-3 py-2 rounded-xl bg-[#050811] border border-white/[0.1] text-white text-xs"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingSubmitted(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/[0.05] text-slate-300 cursor-pointer"
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={handleSaveModifiedRequest}
                    className="px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold cursor-pointer disabled:opacity-50"
                  >
                    {actionBusy ? 'Saving...' : 'Submit Updated Request'}
                  </button>
                </div>
              </div>
            )}

            {/* Cancellation Confirmation Dialog */}
            {showCancelDialog && (
              <div className="p-4 rounded-2xl bg-[#0b101e] border border-rose-500/45 space-y-3 text-xs">
                <div className="flex items-start space-x-2 text-rose-300 font-semibold">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Confirm Cancellation for {activeRequest.reference}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Cancellation rules depend on request status: requests not yet started are cancelled immediately, while requests in{' '}
                  <strong>Under Review</strong>, <strong>Approved</strong>, or <strong>In Progress</strong> transition to{' '}
                  <strong>Cancellation Requested</strong> for manual review rather than automatic refunding.
                </p>
                <input
                  type="text"
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="Optional reason for cancelling..."
                  className="w-full px-3 py-2 rounded-xl bg-[#050811] border border-white/[0.1] text-white text-xs"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCancelDialog(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/[0.05] text-slate-300 cursor-pointer"
                  >
                    Keep Request
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={handleConfirmCancellation}
                    className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold cursor-pointer disabled:opacity-50"
                  >
                    {actionBusy ? 'Processing...' : 'Confirm Cancellation'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
