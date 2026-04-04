declare module "posthog-js" {
  interface PostHog {
    init(token: string, options?: Record<string, unknown>): void;
    capture(event: string, properties?: Record<string, unknown>): void;
    identify(distinctId: string, properties?: Record<string, unknown>): void;
    reset(): void;
    opt_out_capturing(): void;
    opt_in_capturing(): void;
  }
  const posthog: PostHog;
  export default posthog;
}
