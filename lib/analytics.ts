import posthog from "posthog-js";

// PostHog Analytics Wrapper
// Configure with your PostHog project key via NEXT_PUBLIC_POSTHOG_KEY env variable
let isInitialized = false;

export function initAnalytics() {
  if (typeof window === "undefined" || isInitialized) return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (key) {
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
    });
    isInitialized = true;
  }
}

// Core tracking function used across all pages
export function track(eventName: string, properties?: Record<string, any>) {
  if (typeof window === "undefined") return;

  // Always log to console in dev mode for debugging
  if (process.env.NODE_ENV === "development") {
    console.log(`[TrueAcre Analytics] ${eventName}`, properties || {});
  }

  // Forward to PostHog if initialized
  if (isInitialized) {
    posthog.capture(eventName, properties);
  }
}

// Pre-defined event names for type safety
export const EVENTS = {
  // Auth
  LOGIN_GOOGLE_CLICKED: "login_google_clicked",
  LOGIN_OTP_SUBMITTED: "login_otp_submitted",
  SIGNUP_COMPLETED: "signup_completed",

  // Search & Discovery
  SEARCH_QUERY: "search_query",
  FILTER_APPLIED: "filter_applied",
  MAP_PIN_CLICKED: "map_pin_clicked",
  MAP_ZOOMED: "map_zoomed",
  MAP_POLYGON_DRAWN: "map_polygon_drawn",

  // Property
  PROPERTY_VIEWED: "property_viewed",
  PROPERTY_SAVED: "property_saved",
  PROPERTY_SHARED: "property_shared",
  ROI_CALCULATOR_USED: "roi_calculator_used",
  CONTACT_AGENT_CLICKED: "contact_agent_clicked",
  CALLBACK_REQUESTED: "callback_requested",

  // Seller
  LISTING_CREATED: "listing_created",
  LISTING_EDITED: "listing_edited",

  // Navigation
  PAGE_VIEW: "page_view",
  NAV_ITEM_CLICKED: "nav_item_clicked",
} as const;
