import { Metadata } from 'next'
import { BreadcrumbJsonLd } from '../../../components/JsonLd'
import JsonLd from '../../../components/JsonLd'
import { getStructuredData, generateSEOMetadata } from '../../utils/seo'
import { Barbell, Circle, User, FileText, Users, Buildings } from "@phosphor-icons/react/dist/ssr"

export const metadata: Metadata = generateSEOMetadata({
  title: 'Practice Schedule',
  description: 'Washington Rugby Football Club practices Tuesday and Thursday evenings in Washington, DC. See training times, fields and what a session looks like. New players welcome.',
  path: '/schedule/practice'
})

export default function PracticeSchedulePage() {
  const structuredData = getStructuredData('practice-schedule', {
    '@type': 'WebPage',
    name: 'Practice Schedule - WRFC',
    description: 'Washington Rugby Football Club practice schedule, training philosophy, and session breakdown.'
  });

  return (
    <div className="flex flex-col items-center w-full">
      {/* Structured Data */}
      <BreadcrumbJsonLd 
        items={[
          { name: 'Home', item: '/' },
          { name: 'Schedule', item: '/schedule' },
          { name: 'Practice', item: '/schedule/practice' }
        ]} 
      />
      <JsonLd type="WebPage" data={structuredData} />

      {/* Hero Section */}
      <section className="w-full py-20 bg-gradient-to-b from-wrfc-blue-900 to-black text-white">
        <div className="container mx-auto px-4">
          <h1 className="display-large mb-6 text-center">
            Practice Schedule
          </h1>
          <p className="accent-text text-xl text-center max-w-3xl mx-auto">
            Train Hard, Play Harder
          </p>
        </div>
      </section>

      {/* Coaching Philosophy */}
      <section className="w-full py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300 text-center">
            Our Coaching Philosophy
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div className="bg-wrfc-blue-50 dark:bg-wrfc-blue-900/20 rounded-xl p-8 mb-8">
              <h3 className="text-xl font-bold mb-4 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300">
                Excellence Through Technical Mastery
              </h3>
              <p className="text-gray-700 dark:text-white mb-4 ">
                Our coaching methodology centers on the meticulous development of fundamental rugby skills and tactical nuance. 
                We believe that true rugby excellence emerges from precision in the basics—every pass, every tackle, every decision 
                executed with technical proficiency and situational awareness.
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-8 mb-8">
              <h3 className="text-xl font-bold mb-4 section-title text-green-800 dark:text-green-400">
                Collective Purpose & Unity
              </h3>
              <p className="text-gray-700 dark:text-white mb-4 ">
                Rugby is the ultimate team sport, demanding unwavering commitment to collective success over individual achievement. 
                Our training philosophy emphasizes playing for one another—each player understanding their role within the greater 
                tactical framework while maintaining accountability to their teammates both on and off the field.
              </p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4 section-title text-purple-800 dark:text-purple-400">
                Competitive Integrity & Sportsmanship
              </h3>
              <p className="text-gray-700 dark:text-white ">
                Victory and defeat are both temporary states that test character. We compete with intensity and purpose, 
                but conduct ourselves with dignity and respect regardless of outcome. True champions demonstrate grace 
                in victory and resilience in defeat, embodying the values that make rugby the gentleman&apos;s game.
              </p>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-600 dark:text-gray-100  italic">
                &ldquo;Excellence is not a skill, it&apos;s an attitude cultivated through disciplined practice and collective commitment.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Times */}
      <section className="w-full py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300 text-center">
            Training Times
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Fall/Spring Season */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300">
                Fall & Spring Season
              </h3>
              <div className="space-y-4 ">
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-700 dark:text-white">D1 & D3 Practice</span>
                  <span className="font-semibold text-wrfc-blue-600 dark:text-wrfc-blue-300">8:00 PM - 10:00 PM</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-700 dark:text-white">Days</span>
                  <span className="font-semibold text-wrfc-blue-600 dark:text-wrfc-blue-300">Tuesday & Thursday</span>
                </div>
              </div>
            </div>

            {/* Summer Season */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300">
                Summer 7s Season
              </h3>
              <div className="space-y-4 ">
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-700 dark:text-white">7s Practice</span>
                  <span className="font-semibold text-wrfc-blue-600 dark:text-wrfc-blue-300">7:00 PM - 9:00 PM</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-700 dark:text-white">Days</span>
                  <span className="font-semibold text-wrfc-blue-600 dark:text-wrfc-blue-300">Tuesday & Thursday</span>
                </div>
              </div>
            </div>
          </div>

          {/* Training Locations */}
          <div className="bg-wrfc-blue-50 dark:bg-wrfc-blue-900/20 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300">
              Training Locations
            </h3>
            <div className="grid md:grid-cols-2 gap-6 ">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Primary Field</h4>
                <p className="text-gray-700 dark:text-white">Rosedale Recreation Center</p>
                <a 
                  href="https://maps.google.com/maps?q=Rosedale+Recreation+Center+1701+Gales+St+NE+Washington+DC+20002" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-wrfc-blue-600 dark:text-wrfc-blue-300 hover:underline text-sm"
                >
                  1701 Gales St NE, Washington, DC 20002
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Backup Field</h4>
                <p className="text-gray-700 dark:text-white">Trinidad Community Center</p>
                <a 
                  href="https://maps.google.com/maps?q=Trinidad+Community+Center+1310+Childress+St+NE+Washington+DC+20002" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-wrfc-blue-600 dark:text-wrfc-blue-300 hover:underline text-sm"
                >
                  1310 Childress St NE, Washington, DC 20002
                </a>
              </div>
              <div className="md:col-span-2 mt-4">
                <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Summer 7s Fields</h4>
                <p className="text-gray-700 dark:text-white">
                  <a 
                    href="https://maps.app.goo.gl/YgkGvG25ZMvrzYWk9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-wrfc-blue-600 dark:text-wrfc-blue-300 hover:underline"
                  >
                    Wallenberg Field
                  </a> (Rugby field behind Holocaust Museum) & Rosedale Recreation Center
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Breakdown */}
      <section className="w-full py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 section-title text-wrfc-blue-900 dark:text-wrfc-blue-300 text-center">
            Typical Practice Breakdown
          </h2>
          
          <div className="space-y-6">
            {[
              {
                phase: "Arrival & Warm-up",
                duration: "15 minutes",
                description: "Dynamic stretching, light jogging, and mobility exercises to prepare the body for training.",
                icon: <User size={48} weight="bold" className="text-wrfc-red" />
              },
              {
                phase: "Conditioning",
                duration: "20 minutes",
                description: "Sport-specific fitness work including sprints, agility drills, and rugby-focused cardio.",
                icon: <Barbell size={48} weight="bold" className="text-wrfc-red" />
              },
              {
                phase: "Skill Drills",
                duration: "25 minutes",
                description: "Technical work on passing, catching, kicking, and individual position-specific skills.",
                icon: <Circle size={48} weight="bold" className="text-wrfc-red" />
              },
              {
                phase: "Phase Drills",
                duration: "20 minutes",
                description: "Set piece work including scrums, lineouts, and structured play patterns.",
                icon: <FileText size={48} weight="bold" className="text-wrfc-red" />
              },
              {
                phase: "Unit Work",
                duration: "20 minutes",
                description: "Forwards and backs split for specialized training. New players work on fundamentals with veteran mentors.",
                icon: <Users size={48} weight="bold" className="text-wrfc-red" />
              },
              {
                phase: "Full Field Scrimmage",
                duration: "20 minutes",
                description: "Game simulation to practice tactics and teamwork in match-like conditions.",
                icon: <Buildings size={48} weight="bold" className="text-wrfc-red" />
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 flex items-start space-x-4">
                <div className="flex-shrink-0">{item.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold section-title text-wrfc-blue-900 dark:text-wrfc-blue-300">
                      {item.phase}
                    </h3>
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-100 ">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-white ">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-wrfc-blue-50 dark:bg-wrfc-blue-900/20 rounded-xl">
            <p className="text-center text-gray-700 dark:text-white ">
              <strong>Note:</strong> Practice structure may vary based on upcoming matches, weather conditions, 
              and specific team needs. All players are expected to arrive on time and ready to train.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}