import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="text-orange-500 hover:text-orange-400 mb-4">
              <ChevronLeft className="mr-2 size-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-gray-400">Last updated: January 2025</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-300">
              By participating in Grizzly Hacks, you agree to be bound by these Terms of Service and all applicable laws
              and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">2. Eligibility</h2>
            <p className="text-gray-300 mb-4">To participate in Grizzly Hacks, you must:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Be a current high school student</li>
              <li>Complete registration on DevPost</li>
              <li>Submit the required Google form</li>
              <li>Agree to follow our Code of Conduct</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">3. Event Rules</h2>
            <p className="text-gray-300 mb-4">Participants must:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Work in teams of up to 4 people</li>
              <li>Start projects during the hackathon period</li>
              <li>Submit projects by the specified deadline</li>
              <li>Present their projects to judges</li>
              <li>Respect all participants, organizers, and sponsors</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">4. Intellectual Property</h2>
            <p className="text-gray-300">
              Participants retain ownership of their projects and code. By participating, you grant Grizzly Hacks
              permission to showcase your project for promotional purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">5. Code of Conduct</h2>
            <p className="text-gray-300 mb-4">
              We are committed to providing a safe and inclusive environment. Prohibited behavior includes:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Harassment or discrimination of any kind</li>
              <li>Inappropriate or offensive content</li>
              <li>Cheating or plagiarism</li>
              <li>Disruptive behavior</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">6. Liability</h2>
            <p className="text-gray-300">
              Grizzly Hacks and its organizers are not liable for any damages or losses that may occur during the event.
              Participants attend at their own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">7. Changes to Terms</h2>
            <p className="text-gray-300">
              We reserve the right to modify these terms at any time. Continued participation constitutes acceptance of
              any changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">8. Contact Information</h2>
            <p className="text-gray-300">
              For questions about these Terms of Service, contact us at{" "}
              <a href="mailto:team@grizzlyhacks.com" className="text-orange-500 hover:text-orange-400">
                team@grizzlyhacks.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
