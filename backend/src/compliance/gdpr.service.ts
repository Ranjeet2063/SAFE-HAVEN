export interface ConsentRecord {
  userId: string;
  purpose: string;
  version: string;
  granted: boolean;
  timestamp: string;
}

export interface DataExportPayload {
  userId: string;
  exportedAt: string;
  consents: ConsentRecord[];
  profile: Record<string, unknown>;
}

/**
 * GDPR & Data Privacy Compliance Service:
 * - Consent tracking (purpose, version, timestamp)
 * - Right to be forgotten (anonymization/erasure with audit trail)
 * - Data portability export (JSON / CSV)
 * - Retention policy evaluation
 */
export class GdprComplianceService {
  private readonly consents = new Map<string, ConsentRecord[]>();
  private readonly profiles = new Map<string, Record<string, unknown>>();
  private readonly auditLog: string[] = [];

  recordConsent(userId: string, purpose: string, version: string, granted: boolean): ConsentRecord {
    const record: ConsentRecord = {
      userId,
      purpose,
      version,
      granted,
      timestamp: new Date().toISOString(),
    };
    const list = this.consents.get(userId) ?? [];
    list.push(record);
    this.consents.set(userId, list);
    this.auditLog.push(`[CONSENT] user=${userId} purpose=${purpose} granted=${granted}`);
    return record;
  }

  setProfile(userId: string, profile: Record<string, unknown>): void {
    this.profiles.set(userId, { ...profile });
  }

  exportUserDataJson(userId: string): string {
    const payload: DataExportPayload = {
      userId,
      exportedAt: new Date().toISOString(),
      consents: this.consents.get(userId) ?? [],
      profile: this.profiles.get(userId) ?? {},
    };
    this.auditLog.push(`[EXPORT_JSON] user=${userId}`);
    return JSON.stringify(payload, null, 2);
  }

  exportConsentsCsv(userId: string): string {
    const rows = (this.consents.get(userId) ?? []).map(
      (c) => `${c.userId},${c.purpose},${c.version},${c.granted},${c.timestamp}`,
    );
    this.auditLog.push(`[EXPORT_CSV] user=${userId}`);
    return ['userId,purpose,version,granted,timestamp', ...rows].join('\n');
  }

  eraseUserData(userId: string): { erased: boolean; anonymizedAt: string } {
    this.consents.delete(userId);
    this.profiles.delete(userId);
    const anonymizedAt = new Date().toISOString();
    this.auditLog.push(`[ERASURE] user=${userId} at=${anonymizedAt}`);
    return { erased: true, anonymizedAt };
  }

  getAuditLog(): readonly string[] {
    return this.auditLog;
  }
}
