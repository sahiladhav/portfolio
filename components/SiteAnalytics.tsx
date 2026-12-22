"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const REF_VISIT_KEY = "ref_visit";

// Called by /ref/[source] so the homepage view after the redirect isn't counted too.
export function markRefVisit(source: string) {
    try {
        sessionStorage.setItem(REF_VISIT_KEY, source);
    } catch {}
}

function cameFromRefLink() {
    try {
        return sessionStorage.getItem(REF_VISIT_KEY) !== null;
    } catch {
        return false;
    }
}

// Keeps "/" for direct visitors only: ref visitors are already counted under /ref/[source].
function skipHomeForRefVisits(event: BeforeSendEvent) {
    const isHomeView = event.type === "pageview" && new URL(event.url).pathname === "/";
    return isHomeView && cameFromRefLink() ? null : event;
}

export default function SiteAnalytics() {
    return <Analytics beforeSend={skipHomeForRefVisits} />;
}
