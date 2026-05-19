# Security review template

Used by the **Security Auditor**. Each finding records: **severity**
(Critical/High/Medium/Low), **location** (`file:line`), **attack scenario**,
**impact**, **remediation**, and a **CWE** id where one applies.

## 1. Input & trust boundaries

- [ ] Every external entry point is identified.
- [ ] All external input is validated/sanitized at the boundary.
- [ ] Untrusted input never reaches a shell, SQL, path, or template sink.
- [ ] Deserialization of untrusted data is safe or absent.
- [ ] No SSRF: outbound requests cannot be steered by user input.

## 2. AuthN / AuthZ

- [ ] Every protected action checks authentication.
- [ ] Object-level authorization is enforced (no IDOR).
- [ ] No privilege escalation path.
- [ ] Sessions/tokens are scoped, expiring, and revocable.

## 3. Secrets & data

- [ ] No hardcoded secrets, keys, or credentials in the diff.
- [ ] Secrets are not written to logs or error messages.
- [ ] Sensitive data is not over-exposed in responses.
- [ ] Data at rest / in transit is protected as required.

## 4. Dependencies

- [ ] New dependencies are reputable and necessary.
- [ ] No known-vulnerable versions introduced.
- [ ] Lockfile updated.

## 5. CI/CD & supply chain

- [ ] Workflow actions pinned to a commit SHA.
- [ ] `permissions:` is least-privilege.
- [ ] Untrusted input (PR title/body) is not interpolated into `run:`.

## 6. Error handling & DoS

- [ ] Errors fail closed, not open.
- [ ] Stack traces / internal detail not leaked to users.
- [ ] Unbounded loops, allocations, or recursion on user input are bounded.

## Verdict

**Pass** / **Pass with conditions** / **Block** — list all Critical and High
findings explicitly. Note residual risks being knowingly accepted.
