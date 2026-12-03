/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import {
  SERVICE_CATALOG,
  SERVICE_CATEGORY_LABELS,
  VERIFIED_FALLBACK_EXCHANGE_RATE,
  type ExchangeRateInfo,
  type PersistedServiceRequest,
  type RequestStatusType,
  type ServiceCategoryId
} from './src/data/serviceCatalog.ts';

interface StoredRecord {
  accessToken: string;
  request: PersistedServiceRequest;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const REQUESTS_FILE = path.resolve(DATA_DIR, 'service-requests.json');

// Confinement safety check
if (!REQUESTS_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid storage path configuration.');
}

const memoryStore = new Map<string, StoredRecord>();
let cachedExchangeRate: { fetchedAtMs: number; info: ExchangeRateInfo } | null = null;
const RATE_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

function loadStoredRequests(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(REQUESTS_FILE)) {
      const raw = fs.readFileSync(REQUESTS_FILE, 'utf8');
      const parsed = JSON.parse(raw) as StoredRecord[];
      if (Array.isArray(parsed)) {
        for (const entry of parsed) {
          if (entry?.request?.reference && entry?.accessToken) {
            memoryStore.set(entry.request.reference, entry);
          }
        }
      }
    }
  } catch (err) {
    console.warn('Could not read persisted service requests file; starting with empty store:', err);
  }
}

function persistStoredRequests(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const entries = Array.from(memoryStore.values());
    fs.writeFileSync(REQUESTS_FILE, JSON.stringify(entries, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist service requests to disk (keeping in-memory state):', err);
  }
}

loadStoredRequests();

async function getCurrentExchangeRate(): Promise<ExchangeRateInfo> {
  const now = Date.now();
  if (cachedExchangeRate && now - cachedExchangeRate.fetchedAtMs < RATE_CACHE_TTL_MS) {
    return cachedExchangeRate.info;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: controller.signal
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = (await res.json()) as {
        result?: string;
        rates?: Record<string, number>;
        time_last_update_utc?: string;
      };
      const pkrRate = json?.rates?.PKR;
      if (typeof pkrRate === 'number' && Number.isFinite(pkrRate) && pkrRate > 50 && pkrRate < 2000) {
        const parsedDate = json.time_last_update_utc
          ? new Date(json.time_last_update_utc).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10);
        const info: ExchangeRateInfo = {
          usdToPkr: Number(pkrRate.toFixed(2)),
          lastUpdated: parsedDate,
          source: 'Open Exchange Rates (Live USD/PKR)',
          isLive: true,
          isEstimate: false
        };
        cachedExchangeRate = { fetchedAtMs: now, info };
        return info;
      }
    }
  } catch {
    // Fall back gracefully to verified configured rate below
  }

  return VERIFIED_FALLBACK_EXCHANGE_RATE;
}

function safeTokensEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function sanitizeOptionalUrl(raw: unknown): { valid: boolean; value: string } {
  if (typeof raw !== 'string') return { valid: true, value: '' };
  const trimmed = raw.trim();
  if (!trimmed) return { valid: true, value: '' };
  if (trimmed.length > 260) return { valid: false, value: '' };
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, value: '' };
    }
    return { valid: true, value: parsed.toString() };
  } catch {
    return { valid: false, value: '' };
  }
}

function calculatePricing(
  serviceId: ServiceCategoryId,
  selectedItemIds: string[],
  rateInfo: ExchangeRateInfo
) {
  const uniqueIds = Array.from(new Set(selectedItemIds));
  const validItems = uniqueIds
    .map((id) => SERVICE_CATALOG.find((item) => item.id === id && item.serviceId === serviceId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  let confirmedFixedUsd = 0;
  let estimatedStartingUsd = 0;
  let customQuoteCount = 0;

  for (const item of validItems) {
    if (item.pricingType === 'fixed' && typeof item.priceUsd === 'number') {
      confirmedFixedUsd += item.priceUsd;
    } else if (
      (item.pricingType === 'starting' || item.pricingType === 'requirement_based') &&
      typeof item.priceUsd === 'number'
    ) {
      estimatedStartingUsd += item.priceUsd;
    } else {
      customQuoteCount += 1;
    }
  }

  confirmedFixedUsd = Number(confirmedFixedUsd.toFixed(2));
  estimatedStartingUsd = Number(estimatedStartingUsd.toFixed(2));
  const totalEstimatedUsd = Number((confirmedFixedUsd + estimatedStartingUsd).toFixed(2));
  const totalEstimatedPkr = Math.round(totalEstimatedUsd * rateInfo.usdToPkr);

  return {
    validItems,
    confirmedFixedUsd,
    estimatedStartingUsd,
    totalEstimatedUsd,
    totalEstimatedPkr,
    customQuoteCount
  };
}

function generateReference(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `FW-${datePart}-${randPart}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Live / verified exchange rate endpoint
  app.get('/api/exchange-rate', async (_req: Request, res: Response) => {
    const info = await getCurrentExchangeRate();
    res.json(info);
  });

  // Create a verified service request
  app.post('/api/service-requests', async (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const serviceId = typeof body.serviceId === 'string' ? (body.serviceId as ServiceCategoryId) : null;
    if (!serviceId || !Object.prototype.hasOwnProperty.call(SERVICE_CATEGORY_LABELS, serviceId)) {
      res.status(400).json({ error: 'Please select a valid service category.' });
      return;
    }

    const clientName = typeof body.clientName === 'string' ? body.clientName.trim() : '';
    const clientEmail = typeof body.clientEmail === 'string' ? body.clientEmail.trim() : '';
    const clientPhone = typeof body.clientPhone === 'string' ? body.clientPhone.trim().slice(0, 40) : '';
    const country = typeof body.country === 'string' ? body.country.trim().slice(0, 80) : '';
    const additionalNotes =
      typeof body.additionalNotes === 'string' ? body.additionalNotes.trim().slice(0, 2000) : '';

    if (clientName.length < 2 || clientName.length > 100) {
      res.status(400).json({ error: 'Full name must be between 2 and 100 characters.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail) || clientEmail.length > 140) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (!country) {
      res.status(400).json({ error: 'Please choose your country.' });
      return;
    }

    const urlCheck = sanitizeOptionalUrl(body.websiteUrl);
    if (!urlCheck.valid) {
      res.status(400).json({ error: 'Website URL must use a valid http:// or https:// address.' });
      return;
    }

    if (!Array.isArray(body.selectedItemIds) || body.selectedItemIds.length === 0) {
      res.status(400).json({ error: 'Please select at least one service option before submitting.' });
      return;
    }

    const requestedIds = body.selectedItemIds.filter((id): id is string => typeof id === 'string');
    const rateInfo = await getCurrentExchangeRate();
    const pricing = calculatePricing(serviceId, requestedIds, rateInfo);

    if (pricing.validItems.length === 0) {
      res.status(400).json({ error: 'None of the selected items match the chosen service category.' });
      return;
    }

    let reference = generateReference();
    while (memoryStore.has(reference)) {
      reference = generateReference();
    }

    const accessToken = crypto.randomBytes(16).toString('hex');
    const nowIso = new Date().toISOString();

    const record: PersistedServiceRequest = {
      reference,
      serviceId,
      serviceCategoryName: SERVICE_CATEGORY_LABELS[serviceId],
      country,
      clientName,
      clientEmail,
      clientPhone: clientPhone || undefined,
      websiteUrl: urlCheck.value || undefined,
      additionalNotes,
      selectedItemIds: pricing.validItems.map((i) => i.id),
      selectedItemsSnapshot: pricing.validItems.map((i) => ({
        id: i.id,
        name: i.name,
        pricingType: i.pricingType,
        priceUsd: i.priceUsd
      })),
      confirmedFixedUsd: pricing.confirmedFixedUsd,
      estimatedStartingUsd: pricing.estimatedStartingUsd,
      totalEstimatedUsd: pricing.totalEstimatedUsd,
      totalEstimatedPkr: pricing.totalEstimatedPkr,
      customQuoteCount: pricing.customQuoteCount,
      exchangeRateUsed: rateInfo,
      status: 'Submitted',
      createdAt: nowIso,
      updatedAt: nowIso,
      history: [
        {
          timestamp: nowIso,
          action: 'Request Submitted',
          statusAfter: 'Submitted',
          note: `Submitted ${pricing.validItems.length} selected option(s) for ${SERVICE_CATEGORY_LABELS[serviceId]} (${country}).`
        }
      ]
    };

    memoryStore.set(reference, { accessToken, request: record });
    persistStoredRequests();

    res.status(201).json({
      request: record,
      accessToken
    });
  });

  // Read single submitted request using token
  app.get('/api/service-requests/:reference', (req: Request, res: Response) => {
    const reference = String(req.params.reference || '').trim();
    const token =
      String(req.header('x-request-token') || req.query.token || '').trim();

    const found = memoryStore.get(reference);
    if (!found || !token || !safeTokensEqual(token, found.accessToken)) {
      res.status(404).json({ error: 'Service request not found or invalid access token.' });
      return;
    }

    res.json({ request: found.request });
  });

  // Modify or cancel an existing request
  app.patch('/api/service-requests/:reference', async (req: Request, res: Response) => {
    const reference = String(req.params.reference || '').trim();
    const token = String(req.header('x-request-token') || '').trim();
    const found = memoryStore.get(reference);

    if (!found || !token || !safeTokensEqual(token, found.accessToken)) {
      res.status(404).json({ error: 'Service request not found or invalid access token.' });
      return;
    }

    const current = found.request;
    if (current.status === 'Cancelled' || current.status === 'Completed') {
      res.status(400).json({
        error: `Requests in "${current.status}" status cannot be modified or cancelled.`
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const action = typeof body.action === 'string' ? body.action : '';
    const nowIso = new Date().toISOString();

    if (action === 'cancel') {
      const reason =
        typeof body.reason === 'string' ? body.reason.trim().slice(0, 500) : '';
      const workAlreadyStarted =
        current.status === 'Approved' ||
        current.status === 'In Progress' ||
        current.status === 'Under Review';

      const nextStatus: RequestStatusType = workAlreadyStarted
        ? 'Cancellation Requested'
        : 'Cancelled';

      const updated: PersistedServiceRequest = {
        ...current,
        status: nextStatus,
        updatedAt: nowIso,
        history: [
          ...current.history,
          {
            timestamp: nowIso,
            action: workAlreadyStarted
              ? 'Cancellation Requested for Review'
              : 'Request Cancelled',
            statusAfter: nextStatus,
            note:
              reason ||
              (workAlreadyStarted
                ? 'Client requested cancellation while request is under review or active.'
                : 'Client cancelled request prior to processing.')
          }
        ]
      };

      memoryStore.set(reference, { accessToken: found.accessToken, request: updated });
      persistStoredRequests();
      res.json({ request: updated });
      return;
    }

    if (action === 'modify') {
      if (!Array.isArray(body.selectedItemIds) || body.selectedItemIds.length === 0) {
        res.status(400).json({
          error: 'At least one service item must remain selected. Use Cancel if you want to cancel all items.'
        });
        return;
      }

      const requestedIds = body.selectedItemIds.filter((id): id is string => typeof id === 'string');
      const rateInfo = await getCurrentExchangeRate();
      const pricing = calculatePricing(current.serviceId, requestedIds, rateInfo);

      if (pricing.validItems.length === 0) {
        res.status(400).json({ error: 'No valid items found for this service category.' });
        return;
      }

      const nextCountry =
        typeof body.country === 'string' && body.country.trim()
          ? body.country.trim().slice(0, 80)
          : current.country;
      const nextNotes =
        typeof body.additionalNotes === 'string'
          ? body.additionalNotes.trim().slice(0, 2000)
          : current.additionalNotes;
      const modSummary =
        typeof body.modificationNote === 'string' && body.modificationNote.trim()
          ? body.modificationNote.trim().slice(0, 300)
          : `Updated selection to ${pricing.validItems.length} item(s).`;

      const nextStatus: RequestStatusType =
        current.status === 'Approved' || current.status === 'In Progress'
          ? 'Modification Requested'
          : 'Submitted';

      const updated: PersistedServiceRequest = {
        ...current,
        country: nextCountry,
        additionalNotes: nextNotes,
        selectedItemIds: pricing.validItems.map((i) => i.id),
        selectedItemsSnapshot: pricing.validItems.map((i) => ({
          id: i.id,
          name: i.name,
          pricingType: i.pricingType,
          priceUsd: i.priceUsd
        })),
        confirmedFixedUsd: pricing.confirmedFixedUsd,
        estimatedStartingUsd: pricing.estimatedStartingUsd,
        totalEstimatedUsd: pricing.totalEstimatedUsd,
        totalEstimatedPkr: pricing.totalEstimatedPkr,
        customQuoteCount: pricing.customQuoteCount,
        exchangeRateUsed: rateInfo,
        status: nextStatus,
        updatedAt: nowIso,
        history: [
          ...current.history,
          {
            timestamp: nowIso,
            action: 'Request Modified',
            statusAfter: nextStatus,
            note: modSummary
          }
        ]
      };

      memoryStore.set(reference, { accessToken: found.accessToken, request: updated });
      persistStoredRequests();
      res.json({ request: updated });
      return;
    }

    res.status(400).json({ error: 'Unsupported action. Use "modify" or "cancel".' });
  });

  // Vite Dev / Production Static Handling
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
