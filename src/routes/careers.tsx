import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Briefcase, Clock, ChevronRight, Filter } from "lucide-react";
import { CAREER_JOBS, JobDepartment, JobType, getJobsByFilters } from "../lib/data/careers";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Orient Star International" },
      { name: "description", content: "Join our team of industrial experts. Explore current job openings at Orient Star International." },
      { property: "og:title", content: "Careers — Orient Star International" },
      { property: "og:description", content: "Power your career with Sri Lanka's leading industrial machinery distributor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareersPage,
});

const DEPARTMENTS: (JobDepartment | "All")[] = ["All", "Engineering", "Sales", "Support", "Operations", "Marketing"];
const TYPES: (JobType | "All")[] = ["All", "Full-time", "Part-time", "Contract"];

function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<JobDepartment | "All">("All");
  const [selectedType, setSelectedType] = useState<JobType | "All">("All");

  const filteredJobs = useMemo(() => {
    return getJobsByFilters(selectedDept, selectedType);
  }, [selectedDept, selectedType]);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-ink text-white relative overflow-hidden">
        {/* Abstract background element */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 opacity-50" />
        
        <div className="container-x relative z-10">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Join the Team</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-4xl">
            Power your career. <br />
            <span className="text-brand">Build the future.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
            We're looking for driven individuals to join Sri Lanka's leading distributor of industrial machinery and power tools. Help us equip the nation's builders, makers, and innovators.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-surface min-h-screen">
        <div className="container-x grid lg:grid-cols-[280px_1fr] gap-10">
          
          {/* Filters Sidebar */}
          <aside className="space-y-10">
            <div>
              <div className="flex items-center gap-2 text-lg font-display font-semibold mb-6 text-ink">
                <Filter className="size-5" />
                Filters
              </div>
              
              {/* Department Filter */}
              <div className="mb-8">
                <h3 className="text-[11px] tracking-widest uppercase text-steel font-semibold mb-4">Department</h3>
                <div className="flex flex-col gap-2">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedDept === dept
                          ? "bg-brand text-white shadow-sm"
                          : "text-steel hover:bg-white hover:text-ink"
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              {/* Job Type Filter */}
              <div>
                <h3 className="text-[11px] tracking-widest uppercase text-steel font-semibold mb-4">Job Type</h3>
                <div className="flex flex-col gap-2">
                  {TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedType === type
                          ? "bg-ink text-white shadow-sm"
                          : "text-steel hover:bg-white hover:text-ink"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Job Listings */}
          <div>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-display text-3xl">Open Positions</h2>
              <div className="text-sm font-medium text-steel bg-white px-3 py-1 rounded-full border hairline shadow-sm">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'role' : 'roles'} found
              </div>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border hairline shadow-sm">
                <Briefcase className="size-12 text-steel/30 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">No roles match your criteria</h3>
                <p className="mt-2 text-steel">Try adjusting your filters to see more open positions.</p>
                <button 
                  onClick={() => { setSelectedDept("All"); setSelectedType("All"); }}
                  className="mt-6 text-brand font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredJobs.map((job, i) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      to={`/careers/$jobId`}
                      params={{ jobId: job.id }}
                      className="group block bg-white rounded-2xl border hairline p-6 sm:p-8 hover:shadow-elevated hover:border-brand/30 transition-all focus:outline-none focus:ring-2 focus:ring-brand/50 focus:ring-offset-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span className="text-[10px] tracking-widest uppercase text-brand font-semibold px-2.5 py-1 rounded-md bg-brand/10">
                              {job.department}
                            </span>
                            <span className="text-xs font-medium text-steel flex items-center gap-1.5">
                              <Clock className="size-3.5" />
                              {job.postedDate}
                            </span>
                          </div>
                          
                          <h3 className="text-display text-2xl group-hover:text-brand transition-colors mb-4">
                            {job.title}
                          </h3>
                          
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-steel">
                            <div className="flex items-center gap-2">
                              <MapPin className="size-4" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-2">
                              <Briefcase className="size-4" />
                              {job.type}
                            </div>
                          </div>
                        </div>
                        
                        <div className="shrink-0 flex items-center justify-center size-12 rounded-full bg-surface group-hover:bg-brand group-hover:text-white transition-colors">
                          <ChevronRight className="size-5" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
