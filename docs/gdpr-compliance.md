# GDPR & Data Privacy Compliance Framework

## 1. Consent Management
- All user consents are recorded with `userId`, `purpose`, `version`, `granted`, and ISO-8601 `timestamp`.

## 2. Right to Be Forgotten (Erasure)
- `eraseUserData(userId)` removes PII profile records and active consent entries while appending an immutable anonymization timestamp to the compliance audit trail.

## 3. Data Portability
- Users can export their data in machine-readable **JSON** (`exportUserDataJson`) or **CSV** (`exportConsentsCsv`).

## 4. Retention Schedule
- Transient operational logs: 90 days
- Consent & erasure audit trail: retained per statutory compliance requirements without raw PII
