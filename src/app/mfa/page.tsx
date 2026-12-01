"use client"

import { withPageAuthRequired } from "@auth0/nextjs-auth0"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import Authenticators from "./Authenticators"
import OTPEnrollment from "./OTPEnrollment"
import PushEnrollment from "./PushEnrollment"
import SMSEnrollment from "./SMSEnrollment"
import MFAErrorFallback from "./MFAErrorFallback"

const createMFAErrorFallback = (componentName: string) => {
  const fallback = (error: Error) => <MFAErrorFallback error={error} componentName={componentName} />
  fallback.displayName = `MFAErrorFallback(${componentName})`
  return fallback
}

export default withPageAuthRequired(() => {
  return (
    <main className="font-['Roboto',sans-serif] bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-gray-800 text-2xl font-bold">MFA API Tester</h2>

      <section className="mt-8 mb-8">
        <a
          href="/api/mfa/ticket"
          target="_blank"
          className="text-primary no-underline py-2 px-3 rounded-sm bg-gray-50 border border-gray-300 transition-all inline-block hover:bg-primary hover:text-white"
        >
          Create MFA Enrollment Ticket
        </a>
      </section>

      <ErrorBoundary fallback={createMFAErrorFallback("Authenticators")}>
        <section className="mb-8">
          <Authenticators />
        </section>
      </ErrorBoundary>

      <ErrorBoundary fallback={createMFAErrorFallback("OTP Enrollment")}>
        <section className="mb-8">
          <OTPEnrollment />
        </section>
      </ErrorBoundary>

      <ErrorBoundary fallback={createMFAErrorFallback("Push Enrollment")}>
        <section className="mb-8">
          <PushEnrollment />
        </section>
      </ErrorBoundary>

      <ErrorBoundary fallback={createMFAErrorFallback("SMS Enrollment")}>
        <section className="mb-8">
          <SMSEnrollment />
        </section>
      </ErrorBoundary>
    </main>
  )
})
