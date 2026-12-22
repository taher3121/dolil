import { Link } from 'react-router-dom'

const documents = [
  ['Sale Deed', 'দলিল', 'Deed number, parties, dates, stamps and signatures.'],
  ['Khatian', 'খতিয়ান', 'Owner names, shares and plot entries across CS, SA, RS and BS/City surveys.'],
  ['Mutation Record', 'নামজারি', 'Whether the transfer of title has been recorded consistently.'],
  ['Mouza Map', 'মৌজা ম্যাপ', 'Dag (plot) number, boundaries and land area.'],
  ['Tax Receipt', 'দাখিলা', 'Land development tax payment details and holding number.'],
  ['National ID', 'এনআইডি', 'Seller identity details against the names in the records.'],
]

const checks = [
  ['Tamper detection', 'Flags signs of edited text, pasted regions and erased or overwritten entries.'],
  ['Seal and signature review', 'Compares stamps and signatures with reference samples, where available.'],
  ['Cross-document matching', 'Finds mismatches in names, dag numbers, khatian numbers and land area.'],
  ['Ownership chain', 'Highlights gaps or conflicts in the sequence of previous transfers.'],
]

const steps = [
  ['Upload', 'Add clear scans or photos of the deed and related records.'],
  ['Extract', 'Bangla and English text is read from each document.'],
  ['Analyse', 'Images and extracted details are checked for inconsistencies.'],
  ['Review', 'Get a risk report listing what to verify and why.'],
]

const sample = [
  ['Dag number matches khatian', 'Pass', 'bg-emerald-100 text-emerald-800'],
  ['Seller name spelling', 'Review', 'bg-amber-100 text-amber-800'],
  ['Land area consistency', 'Mismatch', 'bg-red-100 text-red-800'],
  ['Signs of image editing', 'Review', 'bg-amber-100 text-amber-800'],
]

function Heading({ title, text }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
      <p className="mt-3 text-slate-600">{text}</p>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-emerald-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-semibold text-emerald-800">For land transactions in Bangladesh</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              Spot forged land documents before you pay
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Screen deeds, khatians and mutation records for signs of tampering and conflicting information.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/verify" className="rounded-lg bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-900">Verify a Document</Link>
              <Link to="/how-it-works" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold hover:border-emerald-800">How It Works</Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <p className="font-semibold">Screening report</p>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">Sample data</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {sample.map(([label, status, color]) => (
                <li key={label} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span>{label}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{status}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              Recommendation: verify the original records at the land office before proceeding.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <Heading title="Documents you can check" text="Upload one document, or several together so their details can be compared." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map(([name, bangla, text]) => (
            <article key={name} className="rounded-xl border border-slate-200 p-6 hover:border-emerald-700">
              <p lang="bn" className="text-sm text-emerald-800">{bangla}</p>
              <h3 className="mt-1 text-lg font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Heading title="What the system looks for" text="Each finding is explained, so you know what to confirm and where." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {checks.map(([name, text]) => (
              <article key={name} className="rounded-xl border-l-4 border-emerald-800 bg-white p-6 shadow-sm">
                <h3 className="font-semibold">{name}</h3>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <Heading title="How it works" text="Four steps from scanned papers to a report." />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([name, text], i) => (
            <li key={name}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-800 font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-2xl bg-emerald-900 px-6 py-12 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Check the papers before you sign</h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-100">An early warning can prompt the right questions before money changes hands.</p>
          <Link to="/verify" className="mt-7 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-emerald-900 hover:bg-emerald-50">Start Verification</Link>
        </div>
      </section>
    </>
  )
}
