// src/domain/approval.ts
var SNAPSHOT_FIELDS = ["\u9875\u9762\u8DEF\u5F84", "\u91C7\u6837\u6B21\u6570", "\u4E2D\u4F4D\u8017\u65F6", "\u767B\u8BB0\u7F16\u53F7", "\u751F\u6548\u7248\u672C", "\u8D1F\u8D23\u4EBA", "\u9644\u6CE8"];
function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}
function padNo(value) {
  return String(value).padStart(4, "0");
}
function navigationOf(row2) {
  return {
    pagePath: String(row2["\u9875\u9762\u8DEF\u5F84"] ?? ""),
    registrationNo: String(row2["\u767B\u8BB0\u7F16\u53F7"] ?? ""),
    showVersion: String(row2["\u751F\u6548\u7248\u672C"] ?? ""),
    median: Number(row2["\u4E2D\u4F4D\u8017\u65F6"]) || 0,
    samples: Number(row2["\u91C7\u6837\u6B21\u6570"]) || 0
  };
}
function activeLicenseFor(licenses3, summaryId) {
  return licenses3.find((license) => license.summaryId === summaryId && license.status === "\u6709\u6548") ?? null;
}
function navigationCandidates(summaries2, licenses3, pagePath) {
  const keyword = pagePath?.trim() ?? "";
  return summaries2.filter((row2) => keyword === "" || String(row2["\u9875\u9762\u8DEF\u5F84"] ?? "").includes(keyword)).map((row2) => {
    const nav = navigationOf(row2);
    const activeLicense = activeLicenseFor(licenses3, Number(row2.id));
    return { row: row2, ...nav, activeLicense, claimable: activeLicense !== null };
  });
}
function publicReport(summaries2, licenses3) {
  return navigationCandidates(summaries2, licenses3).filter((candidate) => candidate.claimable);
}
function unapprovedNavigationCount(summaries2, licenses3, pagePath) {
  return navigationCandidates(summaries2, licenses3, pagePath).filter((candidate) => !candidate.claimable).length;
}
function unapprovedNavigations(summaries2, licenses3, pagePath) {
  return navigationCandidates(summaries2, licenses3, pagePath).filter((candidate) => !candidate.claimable);
}
function claimableLicensesForPath(licenses3, pagePath) {
  return licenses3.filter((license) => license.status === "\u6709\u6548" && license.pagePath === pagePath.trim());
}
function approveNavigation(input) {
  const row2 = input.summaries.find((item) => Number(item.id) === input.summaryId);
  if (!row2) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8BE5\u6B21\u5BFC\u822A\u91C7\u6837\uFF0C\u65E0\u6CD5\u6279\u51C6" }, licenses: input.licenses };
  }
  if (activeLicenseFor(input.licenses, input.summaryId)) {
    return {
      result: { ok: false, message: "\u8BE5\u6B21\u5BFC\u822A\u5DF2\u5B58\u5728\u6709\u6548\u6279\u51C6\uFF0C\u4E0D\u80FD\u91CD\u590D\u53D1\u653E\u8BB8\u53EF" },
      licenses: input.licenses
    };
  }
  const nav = navigationOf(row2);
  const id = nextId(input.licenses);
  const license = {
    id,
    licenseNo: `LIC-${padNo(id)}`,
    pagePath: nav.pagePath,
    summaryId: Number(row2.id),
    registrationNo: nav.registrationNo,
    showVersion: nav.showVersion,
    status: "\u6709\u6548",
    approvedAt: input.now,
    approvedBy: input.approvedBy.trim() || "\u5BA1\u6279\u4EBA\u5458",
    revokedAt: "",
    revokedBy: "",
    note: input.note.trim()
  };
  return {
    result: { ok: true, message: `\u5DF2\u6309\u539F\u6B21\u5BFC\u822A ${nav.registrationNo}\uFF08${nav.showVersion}\uFF09\u53D1\u653E\u8BB8\u53EF ${license.licenseNo}` },
    licenses: [...input.licenses, license],
    license
  };
}
function revokeLicense(input) {
  const index = input.licenses.findIndex((item) => item.id === input.licenseId);
  if (index < 0) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u7B14\u53D1\u5E03\u8BB8\u53EF" }, licenses: input.licenses };
  }
  const target = input.licenses[index];
  if (target.status !== "\u6709\u6548") {
    return { result: { ok: false, message: `\u8BB8\u53EF ${target.licenseNo} \u5DF2\u64A4\u56DE\uFF0C\u4E0D\u80FD\u91CD\u590D\u64A4\u56DE` }, licenses: input.licenses };
  }
  const revoked2 = {
    ...target,
    status: "\u5DF2\u64A4\u56DE",
    revokedAt: input.now,
    revokedBy: input.revokedBy.trim() || "\u5BA1\u6279\u4EBA\u5458"
  };
  const next = [...input.licenses];
  next[index] = revoked2;
  return {
    result: { ok: true, message: `\u8BB8\u53EF ${target.licenseNo}\uFF08${target.showVersion}\uFF09\u5DF2\u64A4\u56DE\uFF0C\u540C\u8DEF\u5F84\u5176\u5B83\u6279\u51C6\u4E0D\u53D7\u5F71\u54CD` },
    licenses: next
  };
}
function createClaim(input) {
  const pagePath = input.pagePath.trim();
  if (!pagePath.startsWith("/")) {
    return { result: { ok: false, message: "\u9875\u9762\u8DEF\u5F84\u5FC5\u987B\u4EE5\u300C/\u300D\u5F00\u5934" }, claims: input.claims };
  }
  if (!input.releaseRound.trim()) {
    return { result: { ok: false, message: "\u9700\u8981\u586B\u5199\u672C\u8F6E\u53D1\u5E03\u6807\u8BC6" }, claims: input.claims };
  }
  const id = nextId(input.claims);
  const claim = {
    id,
    claimNo: `CLM-${padNo(id)}`,
    pagePath,
    releaseRound: input.releaseRound.trim(),
    requestedAt: input.now,
    claimant: input.claimant.trim() || "\u53D1\u5E03\u9886\u53D6\u4EBA",
    status: "\u7B49\u5019\u4E2D",
    licenseId: null,
    summaryId: null,
    fulfilledAt: "",
    note: input.note.trim(),
    snapshot: null
  };
  return {
    result: { ok: true, message: `\u7533\u8BF7 ${claim.claimNo} \u5DF2\u767B\u8BB0\uFF0C\u7B49\u5019\u8BE5\u9875\u9762\u7684\u6709\u6548\u6279\u51C6\uFF0C\u7533\u8BF7\u672A\u9884\u9009\u4EFB\u4F55\u5BFC\u822A` },
    claims: [...input.claims, claim],
    claim
  };
}
function fulfillClaim(input) {
  const claim = input.claims.find((item) => item.id === input.claimId);
  if (!claim) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u4EFD\u9886\u53D6\u7533\u8BF7" }, claims: input.claims };
  }
  if (claim.status !== "\u7B49\u5019\u4E2D") {
    return { result: { ok: false, message: `\u7533\u8BF7 ${claim.claimNo} \u5DF2\u9886\u53D6\uFF0C\u4E0D\u80FD\u91CD\u590D\u9886\u53D6` }, claims: input.claims };
  }
  const license = input.licenses.find((item) => item.id === input.licenseId);
  if (!license) {
    return { result: { ok: false, message: "\u6CA1\u6709\u627E\u5230\u6240\u9009\u53D1\u5E03\u8BB8\u53EF" }, claims: input.claims };
  }
  if (license.status !== "\u6709\u6548") {
    return { result: { ok: false, message: `\u8BB8\u53EF ${license.licenseNo} \u5DF2\u64A4\u56DE\uFF0C\u4E0D\u80FD\u51ED\u5B83\u9886\u53D6` }, claims: input.claims };
  }
  if (license.pagePath !== claim.pagePath) {
    return {
      result: { ok: false, message: `\u8BB8\u53EF ${license.licenseNo} \u5C5E\u4E8E ${license.pagePath}\uFF0C\u4E0E\u7533\u8BF7\u8DEF\u5F84 ${claim.pagePath} \u4E0D\u4E00\u81F4` },
      claims: input.claims
    };
  }
  const row2 = input.summaries.find((item) => Number(item.id) === license.summaryId);
  if (!row2) {
    return { result: { ok: false, message: "\u8BB8\u53EF\u6307\u5411\u7684\u539F\u6B21\u5BFC\u822A\u91C7\u6837\u5DF2\u4E0D\u5B58\u5728\uFF0C\u65E0\u6CD5\u9886\u53D6" }, claims: input.claims };
  }
  const snapshot = {
    licenseNo: license.licenseNo,
    licenseId: license.id,
    licenseStatusAtFulfillment: license.status,
    summary: {
      id: Number(row2.id),
      \u9875\u9762\u8DEF\u5F84: String(row2["\u9875\u9762\u8DEF\u5F84"] ?? ""),
      \u91C7\u6837\u6B21\u6570: String(row2["\u91C7\u6837\u6B21\u6570"] ?? ""),
      \u4E2D\u4F4D\u8017\u65F6: String(row2["\u4E2D\u4F4D\u8017\u65F6"] ?? ""),
      \u767B\u8BB0\u7F16\u53F7: String(row2["\u767B\u8BB0\u7F16\u53F7"] ?? ""),
      \u751F\u6548\u7248\u672C: String(row2["\u751F\u6548\u7248\u672C"] ?? ""),
      \u8D1F\u8D23\u4EBA: String(row2["\u8D1F\u8D23\u4EBA"] ?? ""),
      \u9644\u6CE8: String(row2["\u9644\u6CE8"] ?? "")
    }
  };
  const fulfilled = {
    ...claim,
    status: "\u5DF2\u9886\u53D6",
    licenseId: license.id,
    summaryId: license.summaryId,
    fulfilledAt: input.now,
    snapshot
  };
  return {
    result: {
      ok: true,
      message: `\u7533\u8BF7 ${claim.claimNo} \u5DF2\u9886\u53D6 ${license.licenseNo} \u5BF9\u5E94\u7684 ${snapshot.summary.\u767B\u8BB0\u7F16\u53F7}\uFF08${snapshot.summary.\u751F\u6548\u7248\u672C}\uFF09\uFF0C\u56DE\u6267\u4E0E\u539F\u6B21\u91C7\u6837\u5DF2\u7ED1\u5B9A`
    },
    claims: input.claims.map((item) => item.id === claim.id ? fulfilled : item),
    claim: fulfilled
  };
}
function verifyClaimReceipt(claim, licenses3, summaries2) {
  const base = {
    ok: false,
    message: "",
    claimNo: claim.claimNo,
    licenseNo: claim.snapshot?.licenseNo ?? "",
    currentLicenseStatus: "\u672A\u627E\u5230",
    contentMatchesReceipt: false,
    unapprovedNavigationCount: 1,
    historicalApproval: false
  };
  if (claim.status !== "\u5DF2\u9886\u53D6" || !claim.snapshot || claim.licenseId === null || claim.summaryId === null) {
    return { ...base, message: "\u7533\u8BF7\u5C1A\u672A\u9886\u53D6\uFF0C\u6CA1\u6709\u53EF\u6838\u9A8C\u7684\u8BB8\u53EF\u56DE\u6267" };
  }
  const license = licenses3.find((item) => item.id === claim.licenseId);
  const currentStatus = license ? license.status : "\u672A\u627E\u5230";
  const row2 = summaries2.find((item) => Number(item.id) === claim.summaryId);
  const contentMatchesReceipt = !!row2 && SNAPSHOT_FIELDS.every((field) => String(row2[field] ?? "") === claim.snapshot.summary[field]) && Number(row2.id) === claim.snapshot.summary.id;
  const approvedAtFulfillment = claim.snapshot.licenseStatusAtFulfillment === "\u6709\u6548";
  const unapprovedNavigationCount2 = approvedAtFulfillment ? 0 : 1;
  const historicalApproval = approvedAtFulfillment && currentStatus !== "\u6709\u6548";
  const ok = contentMatchesReceipt && approvedAtFulfillment;
  let message;
  if (!contentMatchesReceipt) {
    message = "\u4E0B\u8F7D\u5185\u5BB9\u4E0E\u8BB8\u53EF\u56DE\u6267\u6307\u5411\u7684\u539F\u6B21\u91C7\u6837\u4E0D\u4E00\u81F4\uFF0C\u5DF2\u62E6\u622A";
  } else if (currentStatus === "\u6709\u6548") {
    message = `\u56DE\u6267 ${claim.snapshot.licenseNo} \u5F53\u524D\u4ECD\u6709\u6548\uFF0C\u4E0B\u8F7D\u5185\u5BB9\u4E0E\u539F\u6B21\u91C7\u6837 ${claim.snapshot.summary.\u767B\u8BB0\u7F16\u53F7} \u5BF9\u5F97\u4E0A`;
  } else if (historicalApproval) {
    message = `\u8BB8\u53EF ${claim.snapshot.licenseNo} \u73B0\u5DF2${currentStatus}\uFF0C\u4F46\u9886\u53D6\u5F53\u65F6\u6709\u6548\uFF1B\u5386\u53F2\u6279\u51C6\u4E0E\u539F\u6B21\u91C7\u6837 ${claim.snapshot.summary.\u767B\u8BB0\u7F16\u53F7} \u4ECD\u53EF\u6838\u67E5\uFF0C\u4E0B\u8F7D\u4E0D\u4F1A\u5173\u8054\u5230\u5176\u5B83\u5BFC\u822A`;
  } else {
    message = `\u8BB8\u53EF ${claim.snapshot.licenseNo} \u5728\u9886\u53D6\u65F6\u5373\u975E\u6709\u6548\u72B6\u6001\uFF0C\u8BE5\u56DE\u6267\u4E0D\u80FD\u4F5C\u4E3A\u6279\u51C6\u7ED3\u679C`;
  }
  return {
    ok,
    message,
    claimNo: claim.claimNo,
    licenseNo: claim.snapshot.licenseNo,
    currentLicenseStatus: currentStatus,
    contentMatchesReceipt,
    unapprovedNavigationCount: unapprovedNavigationCount2,
    historicalApproval
  };
}
function buildClaimDownload(claim, licenses3, summaries2, now) {
  const verification = verifyClaimReceipt(claim, licenses3, summaries2);
  if (!verification.ok) {
    return { result: { ok: false, message: verification.message } };
  }
  const payload = {
    artifact: "\u9875\u9762\u6027\u80FD\u6458\u8981\u53D1\u5E03\u4E0B\u8F7D",
    downloadedAt: now,
    receipt: {
      claimNo: claim.claimNo,
      licenseNo: verification.licenseNo,
      licenseId: claim.licenseId,
      summaryId: claim.summaryId,
      releaseRound: claim.releaseRound,
      claimant: claim.claimant,
      requestedAt: claim.requestedAt,
      fulfilledAt: claim.fulfilledAt,
      licenseStatusAtFulfillment: claim.snapshot.licenseStatusAtFulfillment,
      currentLicenseStatus: verification.currentLicenseStatus,
      historicalApproval: verification.historicalApproval
    },
    content: claim.snapshot.summary,
    verification: {
      ok: verification.ok,
      message: verification.message,
      contentMatchesReceipt: verification.contentMatchesReceipt,
      currentLicenseStatus: verification.currentLicenseStatus,
      unapprovedNavigationCount: verification.unapprovedNavigationCount
    }
  };
  return {
    result: { ok: true, message: verification.message },
    download: {
      filename: `performance-summary-${claim.claimNo}-${claim.snapshot.summary.\u767B\u8BB0\u7F16\u53F7}.json`,
      content: `${JSON.stringify(payload, null, 2)}
`,
      verification
    }
  };
}

// scripts/verify-approval.ts
var failures = 0;
function check(name, condition, detail = "") {
  if (condition) {
    console.log(`PASS  ${name}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${name}${detail ? ` \u2014 ${detail}` : ""}`);
  }
}
function row(id, version, reg, median, status) {
  return {
    id,
    status,
    pending: status !== "\u5DF2\u786E\u8BA4",
    abnormal: false,
    \u9875\u9762\u8DEF\u5F84: "/campaign/launch",
    \u91C7\u6837\u6B21\u6570: "120",
    \u4E2D\u4F4D\u8017\u65F6: String(median),
    \u767B\u8BB0\u7F16\u53F7: reg,
    \u8D1F\u8D23\u4EBA: "\u738B\u9E4F",
    \u751F\u6548\u7248\u672C: version,
    \u9644\u6CE8: `${version} \u91C7\u6837`
  };
}
var summaryA = row(1, "show-A", "SUMM-0005", 3400, "\u5DF2\u786E\u8BA4");
var summaryB = row(2, "show-B", "SUMM-0006", 2600, "\u5F85\u786E\u8BA4");
var summaries = [summaryA, summaryB];
console.log("\n[\u573A\u666F\u4E00] \u4E24\u7B14\u6279\u51C6\u540C\u65F6\u53EF\u7528\uFF0C\u7533\u8BF7\u4E0D\u9884\u9009\u5BFC\u822A\uFF0C\u9886\u53D6\u65F6\u4EFB\u9009\uFF0C\u4E0B\u8F7D\u4E0E\u56DE\u6267\u5BF9\u4E0A");
var licenses = [];
var claims = [];
var approveA = approveNavigation({
  summaries,
  licenses,
  summaryId: 1,
  approvedBy: "\u5468\u5C9A",
  note: "\u6279\u51C6 show-A",
  now: "2026-12-08T10:00:00.000Z"
});
check("show-A \u6279\u51C6\u6210\u529F", approveA.result.ok, approveA.result.message);
licenses = approveA.licenses;
var duplicate = approveNavigation({
  summaries,
  licenses,
  summaryId: 1,
  approvedBy: "\u5468\u5C9A",
  note: "\u91CD\u590D\u6279\u51C6",
  now: "2026-12-08T11:00:00.000Z"
});
check("\u540C\u4E00\u5BFC\u822A\u4E0D\u80FD\u91CD\u590D\u53D1\u653E\u6709\u6548\u8BB8\u53EF", !duplicate.result.ok && duplicate.licenses.length === 1, duplicate.result.message);
var claimOutcome = createClaim({
  claims,
  pagePath: "/campaign/launch",
  releaseRound: "2026\u5E7412\u6708\u53D1\u5E03",
  claimant: "\u53D1\u5E03\u4EBA\u9648\u660A",
  note: "\u4E0D\u9884\u9009\u5BFC\u822A",
  now: "2026-12-10T09:00:00.000Z"
});
check("\u9886\u53D6\u7533\u8BF7\u767B\u8BB0\u6210\u529F\u4E14\u672A\u9884\u9009\u5BFC\u822A", claimOutcome.result.ok && claimOutcome.claim.summaryId === null && claimOutcome.claim.licenseId === null);
claims = claimOutcome.claims;
var waitingClaim = claimOutcome.claim;
var approveB = approveNavigation({
  summaries,
  licenses,
  summaryId: 2,
  approvedBy: "\u5BA1\u6279\u4EBA\u5458\u6797\u60A6",
  note: "\u53E6\u4E00\u7A97\u53E3\u72EC\u7ACB\u6279\u51C6 show-B",
  now: "2026-12-10T10:30:00.000Z"
});
check("show-B \u72EC\u7ACB\u6279\u51C6\u6210\u529F\u4E14\u4E0D\u8986\u76D6 show-A", approveB.result.ok && approveB.licenses.length === 2);
licenses = approveB.licenses;
check("show-A \u8BB8\u53EF\u5728 show-B \u6279\u51C6\u540E\u4ECD\u7136\u6709\u6548", licenses[0].status === "\u6709\u6548" && licenses[1].status === "\u6709\u6548");
check("\u7533\u8BF7\u5728\u7B49\u5019\u671F\u95F4\u59CB\u7EC8\u4E0D\u7ED1\u5B9A\u5177\u4F53\u5BFC\u822A", waitingClaim.summaryId === null && waitingClaim.status === "\u7B49\u5019\u4E2D");
var available = claimableLicensesForPath(licenses, "/campaign/launch");
check("\u540C\u8DEF\u5F84\u4E24\u7B14\u8BB8\u53EF\u540C\u65F6\u53EF\u9886\u53D6", available.length === 2);
var fulfillA = fulfillClaim({
  claims,
  licenses,
  summaries,
  claimId: waitingClaim.id,
  licenseId: licenses[0].id,
  now: "2026-12-10T14:00:00.000Z"
});
check("\u51ED show-A \u8BB8\u53EF\u9886\u53D6\u6210\u529F", fulfillA.result.ok, fulfillA.result.message);
claims = fulfillA.claims;
var claimA = fulfillA.claim;
var licenseBStillThere = licenses.find((l) => l.id === 2);
check("\u672A\u9009\u7528\u7684 show-B \u8BB8\u53EF\u4ECD\u4FDD\u7559\u4E14\u6709\u6548\u53EF\u56DE\u67E5", !!licenseBStillThere && licenseBStillThere.status === "\u6709\u6548");
var verifyA = verifyClaimReceipt(claimA, licenses, summaries);
check("\u56DE\u6267\u6838\u9A8C\u901A\u8FC7\u3001\u5185\u5BB9\u4E0E\u539F\u6B21\u91C7\u6837\u4E00\u81F4", verifyA.ok && verifyA.contentMatchesReceipt, verifyA.message);
check("\u6B63\u5F0F\u4E0B\u8F7D\u4E2D\u672A\u6279\u51C6\u5BFC\u822A\u6570\u4E3A\u96F6", verifyA.unapprovedNavigationCount === 0);
var downloadA = buildClaimDownload(claimA, licenses, summaries, "2026-12-10T15:00:00.000Z");
check("show-A \u4E0B\u8F7D\u6210\u529F", downloadA.result.ok && !!downloadA.download, downloadA.result.message);
var payloadA = JSON.parse(downloadA.download.content);
check(
  "\u4E0B\u8F7D\u5185\u5BB9\u5C31\u662F\u56DE\u6267\u9489\u4F4F\u7684 show-A \u539F\u6B21\u91C7\u6837",
  payloadA.content.\u767B\u8BB0\u7F16\u53F7 === "SUMM-0005" && payloadA.content.\u751F\u6548\u7248\u672C === "show-A" && payloadA.receipt.licenseNo === "LIC-0001" && payloadA.verification.unapprovedNavigationCount === 0
);
check("\u4E0B\u8F7D\u6587\u4EF6\u540D\u5E26\u7533\u8BF7\u53F7\u4E0E\u91C7\u6837\u7F16\u53F7", downloadA.download.filename === "performance-summary-CLM-0001-SUMM-0005.json");
var claim2 = createClaim({
  claims,
  pagePath: "/campaign/launch",
  releaseRound: "2026\u5E7412\u6708\u53D1\u5E03",
  claimant: "\u53D1\u5E03\u4EBA\u9648\u660A",
  note: "",
  now: "2026-12-10T16:00:00.000Z"
});
claims = claim2.claims;
var fulfillB = fulfillClaim({
  claims,
  licenses,
  summaries,
  claimId: claim2.claim.id,
  licenseId: 2,
  now: "2026-12-10T16:30:00.000Z"
});
check("\u53EF\u6539\u9886\u540E\u6765\u72EC\u7ACB\u6279\u51C6\u7684 show-B", fulfillB.result.ok, fulfillB.result.message);
claims = fulfillB.claims;
var payloadB = JSON.parse(buildClaimDownload(fulfillB.claim, licenses, summaries, "2026-12-10T17:00:00.000Z").download.content);
check(
  "show-B \u4E0B\u8F7D\u5185\u5BB9\u4E0E\u8BB8\u53EF\u56DE\u6267\u5BF9\u4E0A",
  payloadB.content.\u767B\u8BB0\u7F16\u53F7 === "SUMM-0006" && payloadB.content.\u751F\u6548\u7248\u672C === "show-B" && payloadB.receipt.licenseNo === "LIC-0002"
);
var report = publicReport(summaries, licenses);
check(
  "\u516C\u5F00\u62A5\u544A\u540C\u65F6\u6536\u5F55\u4E24\u6B21\u5BFC\u822A\u4E14\u5404\u81EA\u6302\u81EA\u5DF1\u7684\u8BB8\u53EF",
  report.length === 2 && report.every((c) => c.claimable) && report.find((c) => c.showVersion === "show-A").activeLicense.licenseNo === "LIC-0001" && report.find((c) => c.showVersion === "show-B").activeLicense.licenseNo === "LIC-0002"
);
var revoked = revokeLicense({ licenses, licenseId: 1, revokedBy: "\u5468\u5C9A", now: "2026-12-11T09:00:00.000Z" });
check("\u64A4\u56DE show-A \u8BB8\u53EF\u6210\u529F", revoked.result.ok && revoked.licenses[0].status === "\u5DF2\u64A4\u56DE");
check("\u64A4\u56DE show-A \u4E0D\u6CE2\u53CA show-B \u8BB8\u53EF", revoked.licenses[1].status === "\u6709\u6548");
console.log("\n[\u573A\u666F\u4E8C] \u552F\u4E00\u8BB8\u53EF\u64A4\u56DE\u540E\uFF0Cshow-B \u4E0D\u5F97\u4F5C\u4E3A\u5DF2\u6279\u51C6\u7ED3\u679C\uFF1B\u5386\u53F2\u5408\u6CD5\u9886\u53D6\u4ECD\u53EF\u6838\u67E5");
var licenses2 = [];
var claims2 = [];
var a2 = approveNavigation({
  summaries,
  licenses: licenses2,
  summaryId: 1,
  approvedBy: "\u5468\u5C9A",
  note: "",
  now: "2026-12-01T09:00:00.000Z"
});
licenses2 = a2.licenses;
var historicalClaimOutcome = createClaim({
  claims: claims2,
  pagePath: "/campaign/launch",
  releaseRound: "2026\u5E7411\u6708\u53D1\u5E03",
  claimant: "\u53D1\u5E03\u4EBA\u9648\u660A",
  note: "",
  now: "2026-12-02T11:00:00.000Z"
});
claims2 = historicalClaimOutcome.claims;
var historicalFulfill = fulfillClaim({
  claims: claims2,
  licenses: licenses2,
  summaries,
  claimId: historicalClaimOutcome.claim.id,
  licenseId: licenses2[0].id,
  now: "2026-12-02T15:30:00.000Z"
});
check("\u64A4\u56DE\u524D show-A \u5386\u53F2\u9886\u53D6\u5408\u6CD5", historicalFulfill.result.ok, historicalFulfill.result.message);
claims2 = historicalFulfill.claims;
var historical = historicalFulfill.claim;
var revokeA = revokeLicense({ licenses: licenses2, licenseId: 1, revokedBy: "\u5468\u5C9A", now: "2026-12-05T16:40:00.000Z" });
licenses2 = revokeA.licenses;
check("show-A \u8BB8\u53EF\u5DF2\u64A4\u56DE", revokeA.result.ok && licenses2[0].status === "\u5DF2\u64A4\u56DE");
var publicAfterRevoke = publicReport(summaries, licenses2);
check("\u64A4\u56DE\u540E\u516C\u5F00\u62A5\u544A\u4E0D\u6536\u5F55\u4EFB\u4F55\u5BFC\u822A\uFF08show-B \u672A\u83B7\u6279\uFF09", publicAfterRevoke.length === 0);
var unapproved = unapprovedNavigations(summaries, licenses2);
check(
  "\u672A\u6279\u51C6\u6E05\u5355\u540C\u65F6\u5305\u542B\u88AB\u64A4\u56DE\u7684 A \u4E0E\u4ECE\u672A\u83B7\u6279\u7684 B",
  unapproved.length === 2 && unapproved.some((c) => c.showVersion === "show-B" && !c.claimable)
);
check("\u672A\u6279\u51C6\u5BFC\u822A\u8BA1\u6570\u4E3A 2", unapprovedNavigationCount(summaries, licenses2, "/campaign/launch") === 2);
var candidateB = navigationCandidates(summaries, licenses2).find((c) => c.showVersion === "show-B");
check("show-B \u660E\u786E\u6807\u8BB0\u4E3A\u4E0D\u53EF\u9886\u53D6", candidateB.claimable === false && candidateB.activeLicense === null);
var waitingOutcome = createClaim({
  claims: claims2,
  pagePath: "/campaign/launch",
  releaseRound: "2026\u5E7412\u6708\u53D1\u5E03",
  claimant: "\u53D1\u5E03\u4EBA\u9648\u660A",
  note: "",
  now: "2026-12-06T09:00:00.000Z"
});
claims2 = waitingOutcome.claims;
var noCandidates = claimableLicensesForPath(licenses2, "/campaign/launch");
check("\u64A4\u56DE\u540E\u540C\u8DEF\u5F84\u6CA1\u6709\u4EFB\u4F55\u53EF\u9886\u53D6\u8BB8\u53EF", noCandidates.length === 0);
var fulfillAfterRevoke = fulfillClaim({
  claims: claims2,
  licenses: licenses2,
  summaries,
  claimId: waitingOutcome.claim.id,
  licenseId: 1,
  now: "2026-12-06T10:00:00.000Z"
});
check("\u4E0D\u80FD\u51ED\u5DF2\u64A4\u56DE\u7684\u8BB8\u53EF\u9886\u53D6 show-B", !fulfillAfterRevoke.result.ok, fulfillAfterRevoke.result.message);
var waitingDownload = buildClaimDownload(waitingOutcome.claim, licenses2, summaries, "2026-12-06T10:01:00.000Z");
check("\u7B49\u5019\u4E2D\u7684\u7533\u8BF7\u6CA1\u6709\u56DE\u6267\uFF0C\u4E0B\u8F7D\u88AB\u62E6\u622A", !waitingDownload.result.ok && !waitingDownload.download);
var verifyHistorical = verifyClaimReceipt(historical, licenses2, summaries);
check(
  "\u5386\u53F2\u56DE\u6267\u6838\u9A8C\u901A\u8FC7\u4E14\u6807\u8BB0\u4E3A\u5386\u53F2\u6279\u51C6",
  verifyHistorical.ok && verifyHistorical.historicalApproval && verifyHistorical.currentLicenseStatus === "\u5DF2\u64A4\u56DE" && verifyHistorical.contentMatchesReceipt,
  verifyHistorical.message
);
var historicalDownload = buildClaimDownload(historical, licenses2, summaries, "2026-12-11T08:00:00.000Z");
check("\u8BB8\u53EF\u64A4\u56DE\u540E\u91CD\u65B0\u6253\u5F00\u7684\u5386\u53F2\u4E0B\u8F7D\u4ECD\u653E\u884C", historicalDownload.result.ok, historicalDownload.result.message);
var historicalPayload = JSON.parse(historicalDownload.download.content);
check(
  "\u5386\u53F2\u4E0B\u8F7D\u4E0D\u4F1A\u5173\u8054\u9519\u6765\u6E90\uFF1A\u5185\u5BB9\u4ECD\u662F show-A \u800C\u975E show-B",
  historicalPayload.content.\u767B\u8BB0\u7F16\u53F7 === "SUMM-0005" && historicalPayload.content.\u751F\u6548\u7248\u672C === "show-A" && historicalPayload.receipt.licenseNo === "LIC-0001" && historicalPayload.receipt.currentLicenseStatus === "\u5DF2\u64A4\u56DE" && historicalPayload.receipt.historicalApproval === true && historicalPayload.verification.unapprovedNavigationCount === 0
);
var otherPathClaim = createClaim({
  claims: [],
  pagePath: "/other",
  releaseRound: "\u672C\u8F6E",
  claimant: "x",
  note: "",
  now: "2026-12-11T08:00:00.000Z"
});
var crossPath = fulfillClaim({
  claims: otherPathClaim.claims,
  licenses,
  summaries,
  claimId: otherPathClaim.claim.id,
  licenseId: 2,
  now: "2026-12-11T08:05:00.000Z"
});
check("\u8BB8\u53EF\u8DEF\u5F84\u4E0E\u7533\u8BF7\u8DEF\u5F84\u4E0D\u4E00\u81F4\u65F6\u62D2\u7EDD\u9886\u53D6", !crossPath.result.ok, crossPath.result.message);
var tampered = summaries.map(
  (item) => item.id === 1 ? { ...item, \u4E2D\u4F4D\u8017\u65F6: "9999" } : item
);
var tamperVerify = verifyClaimReceipt(historical, licenses2, tampered);
check(
  "\u91C7\u6837\u5185\u5BB9\u4E0E\u56DE\u6267\u4E0D\u4E00\u81F4\u65F6\u6838\u9A8C\u5931\u8D25\u5E76\u62E6\u622A\u4E0B\u8F7D",
  !tamperVerify.ok && !tamperVerify.contentMatchesReceipt,
  tamperVerify.message
);
var tamperDownload = buildClaimDownload(historical, licenses2, tampered, "2026-12-11T09:00:00.000Z");
check("\u7BE1\u6539\u540E\u6B63\u5F0F\u4E0B\u8F7D\u88AB\u62E6\u622A", !tamperDownload.result.ok && !tamperDownload.download);
console.log(`
${failures === 0 ? "\u5168\u90E8\u6838\u9A8C\u901A\u8FC7" : `\u6709 ${failures} \u9879\u5931\u8D25`}`);
if (failures > 0) process.exitCode = 1;
