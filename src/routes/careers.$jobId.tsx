import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Briefcase, Clock, CheckCircle2, Send, Paperclip } from "lucide-react";
import { getJobById } from "../lib/data/careers";
import { sendEmail } from "../lib/emailjs";

export const Route = createFileRoute("/careers/$jobId")({
  loader: ({ params }) => {
    const job = getJobById(params.jobId);
    if (!job) {
      throw new Error("Job not found");
    }
    return job;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} — Careers at Orient Star` },
      { name: "description", content: loaderData.description },
    ],
  }),
  errorComponent: () => (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-display text-4xl text-brand">Position not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This position may have been filled or the link is incorrect.
        </p>
        <Link
          to="/careers"
          className="mt-6 inline-flex items-center h-11 px-6 rounded-full bg-brand text-white text-sm font-semibold hover:bg-brand-deep transition-colors"
        >
          View all open roles
        </Link>
      </div>
    </div>
  ),
  component: JobDetailPage,
});

function JobDetailPage() {
  const job = Route.useLoaderData();
  const router = useRouter();

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    coverLetter: "",
  });
  
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsError(false);
    try {
      await sendEmail("career", {
        job_title: job.title,
        job_department: job.department,
        first_name: formState.firstName,
        last_name: formState.lastName,
        from_email: formState.email,
        from_phone: formState.phone,
        cover_letter: formState.coverLetter,
        subject: `Job Application: ${job.title} — Orient Star Website`,
      });
      setIsSuccess(true);
    } catch {
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      {/* Header section */}
      <section className="pt-32 pb-16 bg-surface border-b hairline">
        <div className="container-x max-w-4xl">
          <button
            onClick={() => router.history.back()}
            className="group flex items-center gap-2 text-sm font-medium text-steel hover:text-ink transition-colors mb-8"
          >
            <span className="grid place-items-center size-8 rounded-full bg-white border hairline group-hover:bg-ink group-hover:text-white transition-colors">
              <ArrowLeft className="size-4" />
            </span>
            Back to careers
          </button>
          
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[10px] tracking-widest uppercase text-brand font-semibold px-2.5 py-1 rounded-md bg-brand/10">
              {job.department}
            </span>
            <span className="text-xs font-medium text-steel flex items-center gap-1.5">
              <Clock className="size-3.5" />
              Posted on {job.postedDate}
            </span>
          </div>

          <h1 className="text-display text-4xl md:text-5xl mb-6">{job.title}</h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-steel">
            <div className="flex items-center gap-2">
              <MapPin className="size-4.5" />
              <span className="text-base">{job.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="size-4.5" />
              <span className="text-base">{job.type}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container-x max-w-4xl grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-20 items-start">
          
          {/* Job Details */}
          <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-ink prose-p:text-steel leading-relaxed">
            <h2 className="text-2xl font-display font-semibold text-ink mb-4 mt-0">About the Role</h2>
            <p className="text-steel mb-8">{job.description}</p>
            
            <h2 className="text-2xl font-display font-semibold text-ink mb-4 mt-10">Requirements</h2>
            <ul className="space-y-3 mb-8">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3 text-steel">
                  <span className="mt-1.5 size-1.5 rounded-full bg-brand shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-display font-semibold text-ink mb-4 mt-10">Benefits & Perks</h2>
            <ul className="space-y-3">
              {job.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-steel">
                  <CheckCircle2 className="size-5 text-brand shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Application Form */}
          <div className="bg-surface rounded-3xl border hairline p-6 sm:p-8 sticky top-28">
            <h3 className="text-xl font-display font-semibold mb-6">Apply for this position</h3>
            
            {isSuccess ? (
              <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="inline-grid place-items-center size-16 rounded-full bg-green-100 text-green-600 mb-4">
                  <CheckCircle2 className="size-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Application Received!</h4>
                <p className="text-sm text-steel">
                  Thank you for applying. Our HR team will review your application and get back to you shortly.
                </p>
                <button
                   onClick={() => router.history.back()}
                   className="mt-6 text-sm font-medium text-brand hover:underline"
                >
                  Return to careers page
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="firstName" className="text-xs font-semibold text-ink">First Name</label>
                    <input 
                      id="firstName"
                      name="firstName"
                      type="text" 
                      required
                      value={formState.firstName}
                      onChange={handleInputChange}
                      className="w-full h-11 px-3 rounded-xl border hairline bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="lastName" className="text-xs font-semibold text-ink">Last Name</label>
                    <input 
                      id="lastName"
                      name="lastName"
                      type="text" 
                      required
                      value={formState.lastName}
                      onChange={handleInputChange}
                      className="w-full h-11 px-3 rounded-xl border hairline bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-ink">Email Address</label>
                  <input 
                    id="email"
                    name="email"
                    type="email" 
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full h-11 px-3 rounded-xl border hairline bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-semibold text-ink">Phone Number</label>
                  <input 
                    id="phone"
                    name="phone"
                    type="tel" 
                    required
                    value={formState.phone}
                    onChange={handleInputChange}
                    className="w-full h-11 px-3 rounded-xl border hairline bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-ink">Resume / CV</label>
                  <div className="flex items-center justify-center w-full h-20 px-4 transition bg-white border hairline border-dashed rounded-xl hover:border-brand/50 hover:bg-brand/5 cursor-pointer">
                    <div className="flex flex-col items-center gap-1 text-center">
                      <Paperclip className="size-4 text-steel" />
                      <span className="text-xs text-steel font-medium">Click to upload (PDF, DOCX)</span>
                    </div>
                    {/* Hidden file input for real implementation */}
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="coverLetter" className="text-xs font-semibold text-ink">Cover Letter (Optional)</label>
                  <textarea 
                    id="coverLetter"
                    name="coverLetter"
                    rows={4}
                    value={formState.coverLetter}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded-xl border hairline bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all resize-y"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-12 mt-2 rounded-full bg-brand text-white font-semibold flex items-center justify-center gap-2 hover:bg-brand-deep transition-colors shadow-[0_10px_30px_-10px_var(--brand)] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Submit Application
                      <Send className="size-4" />
                    </>
                  )}
                </button>
                {isError && (
                  <p className="mt-3 text-sm text-red-500 text-center">
                    Something went wrong. Please try again or email info@orientstar.lk directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
