# Security Specification: Multi-Platform Campaign Planner

## 1. Data Invariants
- **Authentication**: A user must be logged in using Google sign-in. Non-authenticated calls are completely blocked.
- **Ownership Partitioning**: All social accounts, posts, and real-time alerts are partition-secured by `userId`. A user cannot read or write another user's accounts, posts, or notifications under any circumstance.
- **Schema Validation**: Connected accounts must possess a valid platform type and status, and post draft configurations must include required categories, timestamps, and platform choices.

## 2. Dirty Dozen Security Attack Scenarios (Vulnerabilities Blocked)
1. **Unauthenticated Read / Collection Harvest**: Attempting to read `/accounts` or `/posts` from an unauthenticated browser context. (EXPECTED: DENIED)
2. **Cross-User Hijack (Modify ID)**: Attempting to edit a post that belongs to `user_A` while authenticated as `user_B`. (EXPECTED: DENIED)
3. **Identity Spoofing on Create**: Instantiating a new account document with `userId` of a different user. (EXPECTED: DENIED)
4. **State Shortcutting**: Updating a published post to draft state bypasses logic filters. (EXPECTED: DENIED)
5. **Path ID Poisoning**: Specifying an extremely long string or invalid Unicode symbols in the document ID path parameter. (EXPECTED: DENIED)
6. **Immutable Field Tampering**: Attempting to rewrite `createdAt` or changing the associated `platform` of an established account. (EXPECTED: DENIED)
7. **Recursive Cost Burst (Denial of Wallet)**: Triggering excessive `get()` checks in list queries. (EXPECTED: DENIED)
8. **Malicious Giant Payloads**: Injecting 1MB strings into text inputs or overflow arrays. (EXPECTED: DENIED)
9. **Fake Administrator Claims**: Requesting admin bypass without registering under a verified whitelist. (EXPECTED: DENIED)
10. **Spoofed Email / Fake Verification status**: Authenticating with user email claims while `email_verified` is falsified. (EXPECTED: DENIED)
11. **Orphaned Post Generation**: Creating a post referencing a fictional account ID. (EXPECTED: DENIED)
12. **PII Blanket Leak**: Requesting list profiles containing explicit user configuration details. (EXPECTED: DENIED)
