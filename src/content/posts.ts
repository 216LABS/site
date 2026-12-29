// Writing section. Add a post by appending to `posts`. `body` is an array of
// blocks so posts stay server-rendered with no MDX dependency.
// Posts with draft: true are excluded from the index, sitemap and llms.txt.
// Posts with category: "research" are listed on /research and served at
// /research/<slug> instead of /writing. To add a research piece, append a post
// here with category: "research".

import { paths } from "@/content/site";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; text: string }
  | { type: "link"; href: string; label: string };

export type Post = {
  slug: string;
  title: string;
  summary: string; // answer-first: the post's conclusion in under 50 words
  date: string; // YYYY-MM-DD
  draft?: boolean;
  category?: "research"; // research pieces live under /research, not /writing
  cta?: { text: string; label: string; service?: string; href?: string; hrefLabel?: string };
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "what-ai-workflow-automation-can-and-cannot-do",
    title: "What AI workflow automation can and cannot do for a small business",
    summary:
      "It can take a repeatable step: read the intake, draft the follow-up, put the details in the tool you already use. It cannot know your trade, and it should never invent a price or a policy. A plain check before you turn one on.",
    date: "2026-11-10",
    cta: {
      text: "Want this looked at for your own business?",
      label: "Get in touch",
      service: "custom",
      href: paths.automation,
      hrefLabel: "How an automation project works",
    },
    body: [
      {
        type: "p",
        text: "If you run a small business, you already know the retyping problem. A request comes in by email, phone, or a form. Someone copies it into a spreadsheet, a helpdesk, or the software you actually run the job in. Then someone has to remember the follow-up.",
      },
      {
        type: "p",
        text: "AI workflow automation is software that does one of those repeatable steps and stops where a person should decide. Used well, it takes the routine part and leaves a record. Used badly, it guesses a price, writes a policy you never approved, or hides what it did. This is how to tell the difference.",
      },
      { type: "h2", text: "What it can do" },
      {
        type: "ul",
        items: [
          "Read an intake email, form, or note and pull out the fields you care about.",
          "Put those details into the spreadsheet, helpdesk, or other system you already use.",
          "Draft a follow-up, a status note, or a quote for a person to send.",
          "Book a callback or an appointment on rules you set.",
          "Hand the step to a person when the request is off-limits, unusual, or unclear.",
        ],
      },
      { type: "h2", text: "What it should not do" },
      {
        type: "ul",
        items: [
          "Invent a price, a lead time, or a policy you have not approved.",
          "Pretend to be the person who knows the trade or the customer.",
          "Keep going when the customer is upset or the situation is unsafe. That should go to you.",
          "Run with no transcript, no log, and nobody responsible for it.",
        ],
      },
      { type: "h2", text: "A short test before you turn one on" },
      {
        type: "p",
        text: "Take two real examples from your own shop. One ordinary. One slightly unfair: a request you don't even offer, or a customer who wants a number you would never give on the first call. You want three things. It stays inside what you approved. It hands off cleanly. You can read what it did afterward. If you cannot see what it did, do not put it on a customer workflow.",
      },
      {
        type: "p",
        text: "There are self-serve products, and there is custom work built around one business. Either can be fine. The product is faster to switch on. The custom build is for when your steps, your tools, and your handoff rules don't fit a generic script. In both cases you should see it run, approve what it does, and know who is responsible when it is wrong.",
      },
      {
        type: "p",
        text: "I build this kind of automation at 216LABS, from Lakewood, Ohio, in the Cleveland area. An after-hours phone agent is one way in, when the workflow starts with a missed call. It is not the whole practice. There is a live sample on the site, a fictional painting company, not a client, if you want to hear a phone agent before we talk. Pricing depends on the project, so it is not listed here.",
      },
      { type: "link", href: paths.automation, label: "How an automation project works" },
    ],
  },
  {
    slug: "silent-faults-in-512-bit-risc-v-vector-registers",
    title: "Silent faults in 512-bit RISC-V vector registers",
    summary:
      "Most corrupted vector registers that changed our test outcome produced silent data corruption rather than a crash. An LLVM pass that duplicates selected routines reduced silent corruption from 15/500 to 0/500, at the cost of 79.70% more user-space instructions.",
    date: "2026-12-28",
    draft: false,
    category: "research",
    body: [
      {
        type: "p",
        text: "By Sam Filipiak, 216LABS",
      },
      {
        type: "p",
        text: "Flight software teams already test for crashes and hangs. A flipped bit that changes a navigation output without stopping the program is harder to find. We built RadTrace to measure those silent faults on RISC-V, and to see what it costs to catch them in software.",
      },
      { type: "h2", text: "Why vector faults can go quiet" },
      {
        type: "p",
        text: "Next-generation space processors such as Microchip's PIC64-HPSC include SiFive X280 cores with 512-bit RISC-V Vector (RVV) registers. In our navigation workload, those registers hold numerical data: star centroids, filter covariance, attitude, and control torque. A corrupted pointer often hits bad memory and crashes. A corrupted floating-point value is usually still a valid floating-point value, so the computation carries on and writes a wrong result.",
      },
      {
        type: "p",
        text: "RadTrace runs full system-mode RISC-V machines in QEMU 11.2.0 with deterministic instruction counting (-icount). It starts each run from a snapshot and injects single-bit or double-bit register faults. When a run fails, we can replay the same fault and compare the output against the original run.",
      },
      {
        type: "p",
        text: "For the vector tests, we wrote a synthetic attitude determination and control workload with star-tracker centroiding, an extended Kalman filter, quaternion attitude control, and runtime safety monitors. This is 216LABS code, not NASA flight code.",
      },
      {
        type: "p",
        text: "Across 9,605 injections on that workload, 5,403 hit 512-bit vector registers. Most of those, 5,314 (98.35%), were masked or benign. Of the remaining 89, 88 caused silent data corruption and one caused a crash or hang. That is 88/89, or 98.9%. Scalar integer faults looked different: 705 of 3,302 ended in a crash or hang. Across the whole campaign, 292 runs produced silent corruption (3.04%), and 69 of the 144 critical control corruptions passed every safety monitor we had in place.",
      },
      { type: "h2", text: "Unmodified NASA cFS and F Prime" },
      {
        type: "p",
        text: "We ran the same kind of test on two unmodified NASA binaries. Both were compiled for 64-bit RISC-V, and in these two campaigns we injected faults only into scalar integer and floating-point registers.",
      },
      {
        type: "p",
        text: "On NASA cFS v7.0.2, running its core services with 15 flight apps and libraries across 26 threads, all 300 injections were valid. There were 284 masked runs, 13 crashes, and 3 silent corruptions. Two of the silent corruptions came from faults in CFE_EVS_SendEvent, and one from CFE_ES_CalculateCRC.",
      },
      {
        type: "p",
        text: "In one CFE_EVS_SendEvent run, a single flipped bit changed 7 of the 63 event telemetry lines. All 63 lines were still emitted, all 26 threads were still present, and cFS remained OPERATIONAL. A health check watching only for crashes or lost threads would have missed it. Replaying that fault produced bit-identical output, as did replaying a separate crash triggered in CFE_SB_TransmitMsg.",
      },
      {
        type: "p",
        text: "On NASA F Prime Ref, running 20 threads, all 300 injections were valid. Seven runs crashed, 293 were masked, and none produced silent corruption under our checks. We replayed one of the crashes, caused by a double-bit fault in the time-handling code, and got bit-identical output again.",
      },
      { type: "h2", text: "What hand-written software hardening costs" },
      {
        type: "p",
        text: "On the synthetic navigation workload, we applied software redundancy only to the three main routines: star centroiding, filter propagation, and attitude control. The hardened version duplicates those computations, checks the results and several invariants, and retries or enters a safe state on a mismatch.",
      },
      {
        type: "p",
        text: "In 3,200 injections, overall silent corruption fell from 3.04% to 0.81%, and critical control corruption fell from 1.50% to 0.22%. Critical corruptions that passed the safety monitors fell from 0.72% to 0.16%. None of the 1,800 vector-register injections on the hardened version produced silent corruption. The two campaigns used the same proportions of fault types but different sample sizes and random seeds.",
      },
      {
        type: "p",
        text: "The compute cost is substantial. User-space instructions rose from 860,075 to 1,371,008, an increase of 59.41%. Across the three hardened routines themselves, instructions rose from 490,832 to 971,328, or 97.89%. Star centroiding increased 66.22%, filter propagation 104.96%, and attitude control 373.87%, the last starting from a small baseline of 1,776 instructions.",
      },
      {
        type: "p",
        text: "These are instruction counts, not hardware cycles. Counting the entire virtual machine gives a much smaller increase, 2.59%, because about 99.7% of those instructions are Linux kernel code. That number hides the cost a flight software team would actually have to budget for the protected code.",
      },
      { type: "h2", text: "Testing the checks themselves" },
      {
        type: "p",
        text: "We then ran a separate 200-injection test aimed only at the comparison, voting, and retry instructions of the hardened code. Every injection was confirmed as written.",
      },
      {
        type: "p",
        text: "The hardening caught 9 faults, 21 runs crashed, and 166 were masked or benign. Four runs escaped the hardening and produced silent corruption. Three were small numerical errors, and the baseline safety monitors did not flag those either. The fourth corrupted a pointer during attitude comparison and caused a critical control error; the baseline safety monitors caught that one. So no critical control corruption in this audit escaped both layers, but the checks are not fully self-protecting.",
      },
      { type: "h2", text: "Automatic hardening with an LLVM pass" },
      {
        type: "p",
        text: "We then wrote an LLVM 19 compiler pass, libRadTraceHarden.so, to add redundancy at compile time. We compiled the unmodified C source of our navigation workload by adding a single -fpass-plugin flag to Clang 19 and naming the three routines to protect in an environment variable. The pass runs after optimization and auto-vectorization. It executes each selected routine twice, compares the results, and retries once from the original inputs if they differ. With no injected fault, the hardened binary produced bit-identical telemetry, and all three routines kept their RISC-V vector instructions.",
      },
      {
        type: "p",
        text: "We tested this under Linux with 500 injections on the baseline binary and 500 on the automatically hardened binary, confirming that every injection was written. Silent data corruption dropped from 15/500 (3.00%), including 10 critical control corruptions, to 0/500 (0.00%). The generated dual-execution checks caught 24 faults and recovered transparently through a retry: 10 vector-register faults, 11 floating-point faults, and 3 general-purpose register faults.",
      },
      {
        type: "p",
        text: "The automatic version cost more instructions than the hand-written one. User-space instructions rose from 865,691 to 1,555,651, an increase of 79.70% over the Clang baseline. Across the three hardened routines, instructions rose 104.18%. Functions the pass left alone had no increase.",
      },
      {
        type: "p",
        text: "This result does not mean the pass catches every fault. Crashes and hangs stayed roughly flat, at 8.0% for the baseline and 7.6% for the hardened binary, because duplicating a computation does not prevent bad memory accesses or infinite loops. The generated wrapper allocates two scratch copies on the stack for each writable struct, doubling the stack space used for those structs, which matters for embedded tasks with small stacks. Its comparator is still a single copy, and the hardened test injected faults into the duplicated routines, not into that wrapper. Routines that change global state or perform hardware I/O also need review before it is safe to execute them twice.",
      },
      { type: "h2", text: "Fault injection on RTEMS 6" },
      {
        type: "p",
        text: "To test outside Linux, we built a scalar version of our navigation workload on upstream RTEMS 6.3.0. It used the riscv/rv64imafdc board support package and ran in machine mode on a single emulated core on the virt machine in QEMU 11.2.0 with -icount. The tasks exchanged telemetry through an RTEMS message queue.",
      },
      {
        type: "p",
        text: "We ran 300 injections in 18.93 seconds and confirmed that all 300 were written. The injections were split evenly, 75 each, across the three navigation routines and the kernel function rtems_message_queue_send.",
      },
      {
        type: "ul",
        items: [
          "17 runs (5.67%) produced silent data corruption. Twelve of those were critical control corruptions, and our runtime safety monitors caught none of the 12. Four of the critical corruptions came from faults injected inside rtems_message_queue_send.",
          "47 runs (15.67%) reached the RTEMS fatal extension we installed, which ended each run with SAFE_MODE_RESET. Of those, 43 recorded RISC-V machine-mode exceptions and 4 were other fatal errors handled by the same extension.",
          "3 runs crashed without reaching that extension, 20 hung, and 213 were masked or benign.",
        ],
      },
      {
        type: "p",
        text: "We chose two cases, one caught trap and one critical silent corruption, and replayed each twice. Both cases reproduced bit-exact output.",
      },
      {
        type: "p",
        text: "Upstream RTEMS 6.3 does not yet support saving and restoring RISC-V vector state (mstatus.VS) across context switches, so the RTEMS campaign covers only scalar integer and floating-point registers. Our 512-bit vector tests and the LLVM hardening tests were all run under Linux.",
      },
      { type: "h2", text: "Scope of these results" },
      {
        type: "p",
        text: "All of these results come from register-level fault injection in an emulator, under Linux or RTEMS. They describe how this software responds to injected faults. They are not hardware failure rates or radiation measurements, and we have not yet correlated them with PIC64-HPSC hardware.",
      },
      { type: "h2", text: "Compare notes" },
      {
        type: "p",
        text: "If your team works on flight software with RISC-V, cFS, F Prime, or RTEMS, I'd like to hear how you test for silent data corruption. Email me at sam@216labs.dev.",
      },
    ],
  },
];

export const publishedPosts = () =>
  posts.filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date));

export const postBySlug = (slug: string) => publishedPosts().find((p) => p.slug === slug);

export const publishedWriting = () => publishedPosts().filter((p) => p.category !== "research");

export const publishedResearch = () => publishedPosts().filter((p) => p.category === "research");

// Where a post is served: research pieces under /research, everything else under /writing.
export const postPath = (p: Post) => `/${p.category === "research" ? "research" : "writing"}/${p.slug}`;
