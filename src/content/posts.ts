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
      "Across 359,467 validated fault injections, most of them on a small onboard neural network, we measured silent corruption on RISC-V. Software duplication cut it sharply but costs 59.41% to 107.11% more instructions, can raise crashes, and misses persistent memory faults.",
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
        text: "Flight software teams already test for crashes and hangs. A flipped bit that changes a navigation output without stopping the program is harder to find. 216LABS built RadTrace to measure those silent faults on RISC-V, and to see what it costs to catch them in software.",
      },
      {
        type: "p",
        text: "This is a status report on work that is still going. So far RadTrace has run 359,467 validated deterministic injections across register, memory, control-flow and control-register fault models. Of those, 20,467 ran in full system mode on a synthetic navigation workload, unmodified NASA cFS and F Prime binaries, and upstream RTEMS 6.3.0, and 339,000 ran in user mode on a small neural network for satellite imagery, described under Onboard AI. The supporting evidence bundle meets 17 of 17 internal checks, and all five test suites pass. Every number below comes from those recorded campaign results.",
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
        text: "These are instruction counts, not hardware cycles. Counting the entire virtual machine gives a much smaller increase, 2.59%, because about 99.7% of those instructions are Linux kernel code. That number hides the cost a flight software team would actually have to budget for the protected code. The honest figure for the flight code is 59.41%.",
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
        text: "This result does not mean the pass catches every fault. Counted per run, crashes and hangs stayed roughly level, at 8.0% for the baseline and 7.6% for the hardened binary, because duplicating a computation does not prevent bad memory accesses or infinite loops. Counted per unit of work, crashes get worse, because the hardened code runs about twice as long. We cover that below. The generated wrapper allocates two scratch copies on the stack for each writable struct, about 8.3 KB of stack for the filter state, which matters for embedded tasks with small stacks. Its comparator is still a single copy, and this test injected faults into the duplicated routines, not into that wrapper.",
      },
      { type: "h2", text: "The LLVM pass on unmodified NASA cFS" },
      {
        type: "p",
        text: "We then pointed the same pass at unmodified NASA cFS v7.0.2 source. We built it twice with Clang 19 for 64-bit RISC-V, once as a baseline and once with the pass protecting six pure functions: CFE_ES_CalculateCRC and five cFE time routines (CFE_TIME_Add, CFE_TIME_Subtract, CFE_TIME_Compare, CFE_TIME_Sub2MicroSecs and CFE_TIME_Micro2SubSecs). Both builds booted to OPERATIONAL with 26 threads, and their 63 startup event messages were functionally identical apart from cFE's own startup checksum of its code.",
      },
      {
        type: "p",
        text: "We injected 300 scalar register faults into CFE_ES_CalculateCRC on each build, and all 600 were confirmed as written. Observable silent corruption fell from 5/300 (1.67%) to 0/300. The generated checks recovered 34 faults transparently through a retry. That is more than the 5 observable corruptions in the baseline, because only 1 of the 43 CRC calls during startup prints its result to telemetry. The other 42 write internal table and storage checksums into memory, where a wrong value can sit unnoticed until a later table dump or reload. The wrapper compares the returned checksum on every call, so it caught those latent corruptions too.",
      },
      {
        type: "p",
        text: "User-space instructions across the cFS core rose 55.29%, from 7,419,480 to 11,521,783, and the CRC call tree rose 99.96%. The CRC routine accounts for 54.87% of user-space instructions during startup, so duplicating it drives nearly all of that cost. A baseline corruption and a hardened recovery both replayed bit for bit.",
      },
      {
        type: "p",
        text: "The limit is which functions can be duplicated. Function-level duplication only suits pure routines. Routines that send messages or change shared state, such as CFE_EVS_SendEvent, CFE_SB_TransmitMsg, CFE_SB_ReceiveBuffer and CFE_TBL_Manage, would emit duplicate telemetry or corrupt queue state if they ran twice. Protecting those needs selective instruction-level redundancy, or moving the pure parts out of the I/O path. Crashes fell from 60/300 to 39/300 in this campaign, but duplication is not a crash defense; crashes still need operating system or hardware trap recovery.",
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
      { type: "h2", text: "Faults in memory, not just registers" },
      {
        type: "p",
        text: "Register faults are only part of the picture. We added a second QEMU plugin that flips bits directly in guest memory: persistent flight state in the workload's data section, and live stack frames. On the baseline navigation workload we ran 300 memory injections, 60 in each of five regions, and confirmed all 300 were written.",
      },
      {
        type: "ul",
        items: [
          "69 runs (23.00%) produced silent data corruption, far above the 3.04% from register faults on the same workload.",
          "22 were critical control corruptions, and 17 of those passed every safety monitor.",
          "No run crashed or hung. A corrupted value in memory rarely looks like a bad pointer.",
          "Three replays of one critical corruption matched bit for bit.",
        ],
      },
      {
        type: "p",
        text: "Persistent attitude state was the weakest spot. It produced 29/60 silent corruptions, including 16 critical ones, and all 16 critical ones escaped the monitors. The reason is instructive: flipping a quaternion component changes the pointing direction, and the next step normalizes the quaternion back to unit length, so the monitor that checks the quaternion norm never trips. The sampled stack slots produced 0/60 silent corruptions, mostly because they landed in scratch space or padding rather than live return addresses.",
      },
      {
        type: "p",
        text: "We then injected 60 persistent memory faults, in the filter covariance and the attitude state, into the LLVM-hardened workload. 20/60 (33.33%) produced silent corruption, 8 of them critical corruptions that escaped the monitors, and the duplication never triggered a single retry. Both copies read the same corrupted state and agree on the same wrong answer. Compute duplication cannot fix memory that is already wrong. That needs hardware ECC, memory scrubbing, or a software state checksum or shadow copy. This comparison used a different mix of memory regions from the baseline memory campaign, so the two rates are not a before and after.",
      },
      { type: "h2", text: "Control-flow and control-register faults" },
      {
        type: "p",
        text: "Not every fault lands in a data register. We added a third plugin for four other fault types: skipped instructions, conditional branches forced the wrong way, flips in the floating-point rounding mode register (frm), and flips in the vector start register (vstart). We ran 300 injections on the baseline workload and 300 on the version hardened by the guarded LLVM pass, spread evenly across the three routines, and confirmed all 600 were written.",
      },
      {
        type: "ul",
        items: [
          "Silent corruption fell from 110/300 to 3/300, and critical corruption from 43 to 0.",
          "The hardened version recovered 112 faults through a retry and detected 17 more.",
          "Crashes went from 40 to 42.",
          "All 7 replays matched bit for bit.",
        ],
      },
      {
        type: "p",
        text: "The rounding mode is the exception. A skipped instruction or a flipped branch is a one-time event, but a flipped rounding mode stays flipped. In the hardened runs, 56 retries ran after an frm fault and none recovered: the retry runs both copies under the same wrong rounding mode, so they agree. Both frm corruptions on the hardened side were tiny, just above our scoring threshold. The baseline had 0/75 frm corruptions against 2/75 hardened, which is within noise, so this does not show that duplication makes frm worse. It does show that retry cannot fix a persistent mode error. Checking or resetting frm before each attempt would.",
      },
      {
        type: "p",
        text: "QEMU 11.2.0 exposes the vector length and vector type registers as read-only, so direct faults in those registers are not covered. Skipped instructions and inverted branches are abstract stand-ins for transient pulses in logic, and their rates should not be pooled with register fault rates.",
      },
      { type: "h2", text: "Hardening the wrapper itself" },
      {
        type: "p",
        text: "The first audit of the LLVM wrapper, aimed at its own instructions, found 16/200 escaped silent corruptions, 4 of them critical corruptions that passed every monitor. Most leaks were in the code that copies inputs and commits outputs, not in the comparison itself. Several traced back to one register that held the caller's output pointer for both copies, so a check that read back through that same register could agree on the wrong address.",
      },
      {
        type: "p",
        text: "Version 0.2 of the pass adds guards that are on by default. Each argument is saved twice, in two independent stack slots, and the two copies are compared before every attempt and just before the commit. The two input copies are compared before execution. After the commit, the caller's memory is read back and compared with the second copy. A mismatch is reported as a detected error.",
      },
      {
        type: "p",
        text: "The old audit picked its injection points by hand, and those points do not survive recompilation. So we compared v0.1 and v0.2 with the same mechanical sampler, 200 injections each, all confirmed as written. Escaped silent corruption fell from 32/200 to 4/200, an 87.5% reduction (Fisher exact p = 6.8e-7). In the commit phase it fell from 14/39 to 0/46. Detected errors rose from 6 to 50, so part of the gain trades silent failures for reported ones. User-space instructions rose from 865,691 to 1,646,595, or 90.21% over the baseline, compared with 79.70% for v0.1.",
      },
      {
        type: "p",
        text: "All four remaining silent corruptions were critical. Two hit an argument just before it was saved to its two slots, so both copies were already wrong. One corrupted the caller's frame pointer, and one restored from the wrong stack offset. Closing the entry window would require the caller to pass a duplicated or checked argument. A detected error currently only prints a marker and returns, so a flight build would need a real fault-recovery hook. The 500 versus 500 register campaign and the cFS campaign were run with v0.1 and have not been rerun with v0.2.",
      },
      { type: "h2", text: "Accounting for the extra execution time" },
      {
        type: "p",
        text: "Hardened code runs longer, and longer code is exposed to more faults. Mean Work To Failure (MWTF), from Reis and colleagues at ISCA 2005, divides the reliability gain by the extra execution time. A value above 1 is a net gain. We measure exposure over the sampled routines, using instruction counts as the measure of time.",
      },
      {
        type: "ul",
        items: [
          "Hand-written hardening on the navigation workload: the sampled routines run 1.979 times as long, and the net gain against silent corruption is 1.89x (95% CI 1.26 to 2.94).",
          "LLVM pass on the navigation workload: exposure 2.042 times, net gain at least 2.46x (95% CI 1.76 and up). The lower bound is used because the hardened side had zero events.",
          "Crashes: the net figure is 0.54x for hand-written hardening and 0.52x for the LLVM pass, so crashes per unit of work roughly double.",
          "LLVM pass on the cFS CRC routine: exposure 2.000 times, net gain at least 0.84x, which is inconclusive.",
        ],
      },
      {
        type: "p",
        text: "So the fair summary is a modest, statistically supported gain against silent corruption for the hand-written hardening, a supported gain for the LLVM pass on the navigation workload under the sampled mix, and roughly twice as many crashes per unit of hardened work. For critical corruptions that escape the monitors, the hand-written result (2.32x, 95% CI 0.95 to 7.38) is inconclusive at 95%.",
      },
      { type: "h2", text: "Onboard AI" },
      {
        type: "p",
        text: "Satellites increasingly run neural networks on board. To test that case we trained a small int8 convolutional network (24,234 parameters) to classify Sentinel-2 land cover tiles from the public EuroSAT dataset. It reaches 79.63% accuracy on held-out tiles and runs in a C kernel written with vector instructions. We injected 339,000 faults while it computed, into vector and scalar registers, weight and activation memory, the vstart control register, and control flow. These runs used QEMU user mode, and faults were spread uniformly over the whole inference, including the wrapper code. A critical error is one that silently changes the predicted class.",
      },
      {
        type: "p",
        text: "Faults in the classifier head were the most dangerous one at a time: skipping a single instruction there changed the class 28.0% of the time. But the head and the final decision step together run only 0.31% of the instructions. After weighting by how much each layer runs, about 97% of the risk sits in the three convolutions, and 52.99% in the last one alone. In memory, 488 bytes of biases, 2.0% of the stored parameters, caused 47 of 109 critical errors from flipped weight or bias bits.",
      },
      {
        type: "p",
        text: "We compared three software protections on tiles held apart from the ones used to rank layers. The primary test flips one bit anywhere in the combined vector and scalar register file, 20,000 times per build. Reductions and MWTF below account for the extra execution time.",
      },
      {
        type: "ul",
        items: [
          "No protection: 94/20,000 critical errors (0.47%, 95% CI 0.38% to 0.57%).",
          "Full duplication with the LLVM pass: 0/20,000, at +107.11% instructions. MWTF is at least 15.15x. Crashes and other unrecoverable errors per inference roughly double (MWTF 0.47x).",
          "Duplicating only the three layers with the best benefit per cost: 69/20,000 (0.34%, 95% CI 0.27% to 0.44%), at +19.33% instructions. That is a 12.4% reduction, and an MWTF of 1.14x (95% CI 0.83 to 1.58) is inconclusive.",
          "Checksum guards that tolerate small numerical errors: 50/20,000 (0.25%, 95% CI 0.19% to 0.33%), at +1.52% instructions or +4.87% vector instructions. That is a 46.0% reduction, MWTF 1.85x (95% CI 1.30 to 2.67), with no measurable rise in unrecoverable errors.",
        ],
      },
      {
        type: "p",
        text: "So the hope that protecting a few hot layers would buy most of the benefit cheaply did not hold for this network. The checksum guards give the best value per instruction of the three, though only about half the protection of full duplication against register faults. They were also the only scheme that helped against a corrupted weight or bias: critical errors fell from 109/10,000 to 12/10,000 (an 88.5% reduction after counting the extra checksum storage), by flagging the fault rather than repairing it. They showed no statistically supported reduction in critical errors from vstart faults or from faults in stored activations.",
      },
      {
        type: "p",
        text: "This is a first result on one very small int8 network, with one fault at a time and 40 evaluation tiles. The duplication was inserted by the compiler and the checksum guards were written by hand. Our baseline kernel spends about three quarters of its instructions on scalar code, which makes the guards look cheaper than they may be on tuned code or real hardware.",
      },
      {
        type: "p",
        text: "Others are working on this problem from several sides. The space-ml-sim project, Projection Healing from UC Berkeley, and BCH coding of weights by Zhang and colleagues (IEEE Satellite 2025) study or repair corrupted model weights and activations, and ZEDAC (SmallSat 2026) protects stored model data with a companion error-correction module. relSpatz (arXiv 2612.23366) and the HARV-SoC vector unit (VTS 2026) build protection into RISC-V hardware, and the HARV-SoC work includes proton beam data. Abed and colleagues (IOLTS 2026) have already shown software checksum protection for matrix multiplication on a RISC-V vector processor. We are not claiming to be first. Our narrower focus is software-only protection for quantized inference on an unmodified RISC-V vector instruction set, measured with instruction-level faults during computation and in the same tooling we use for flight software.",
      },
      {
        type: "link",
        href: "https://arxiv.org/abs/2612.23366",
        label: "relSpatz: fault-tolerant RISC-V vector cluster (arXiv)",
      },
      {
        type: "link",
        href: "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
        label: "Projection Healing at UC Berkeley",
      },
      { type: "h2", text: "Limitations and next steps" },
      {
        type: "ul",
        items: [
          "Emulator to hardware gap. QEMU models the instruction set, not the pipeline, caches or ECC. Architecture-level injection can differ a lot from faults injected at the hardware level. On PIC64-HPSC, ECC on caches and DDR would catch most single-bit memory faults of the kind we inject, and lockstep hardware is a direct alternative to software duplication. Correlating these results with real hardware is still open.",
          "Common-mode faults. Persistent memory faults, a persistent rounding-mode fault, and an argument corrupted before it is saved twice all defeat duplication, because both copies see the same error.",
          "Zero results are underpowered. Observing 0/500 is still compatible with a true rate of about 0.60% (one-sided 95%). The cFS result of 5/300 versus 0/300 does not establish a net gain once exposure is counted.",
          "Exposure window. Raw reductions in silent corruption do not account for the roughly doubled runtime of hardened routines. The MWTF figures above do.",
          "Sampling bias in older campaigns. In the earlier register campaigns, faults landed near routine entry, attitude control received 28.4% of samples while executing 0.36% of the three routines' instructions, and only part of the register file was sampled. Reweighting by routine moves the baseline silent corruption rate from 3.04% to about 1.98%. The LLVM comparison also left the wrapper code unfaulted. The newer control-flow campaign and wrapper audit sample uniformly in time within each group.",
          "Partial scoring. Our output checker scores 5 of the 16 control cycles and ignores some telemetry fields, so absolute silent corruption counts are lower bounds for a given sample. No control-flow signature checking is implemented yet.",
        ],
      },
      {
        type: "p",
        text: "Next, we plan to correlate the emulator results with hardware, and to bring 512-bit vector testing to RTEMS, including multicore RTEMS with vector state preserved across context switches, and NASA cFS running on RTEMS. Work on all of this is ongoing, and we will update this page as new campaigns land.",
      },
      { type: "h2", text: "Scope of these results" },
      {
        type: "p",
        text: "All of these results come from instruction-level fault injection in an emulator, under Linux or RTEMS. They describe how this software responds to injected faults. They are not hardware failure rates or radiation measurements, and we have not yet correlated them with PIC64-HPSC hardware. The evidence bundle supports verification work aligned with NASA NPR 7150.2; it is not a certification.",
      },
      { type: "h2", text: "Compare notes" },
      {
        type: "p",
        text: "If your team works on flight software with RISC-V, cFS, F Prime, or RTEMS, I'd like to hear how you test for silent data corruption. Email me at sam@216labs.dev.",
      },
    ],
  },
  {
    slug: "detecting-river-shoals-from-vessel-traffic",
    title: "Can vessel traffic reveal river shoals early?",
    summary:
      "Across 1,693 held out measurements on the Lower Mississippi, adding vessel traffic to a model built on river stage, season and past surveys changed its AUC score by +0.003. The signals did not lead barge freight rates either.",
    date: "2026-12-29",
    draft: false,
    category: "research",
    body: [
      {
        type: "p",
        text: "By Sam Filipiak, 216LABS",
      },
      {
        type: "p",
        text: "Sand settles in dredged shipping channels, and the usual way to find it is to send out a survey boat. 216LABS built ShoalTrace to test a cheaper idea: that ships and towboats steer around a growing shoal, bunch together or slow down, and that those changes show up in public vessel tracking data before the next survey.",
      },
      {
        type: "p",
        text: "On the reach we tested, they did not show up in a useful way. Our headline test was fixed before we looked at any results, and it failed. This is a status report on ongoing work, and we are publishing the negative result because the measurement is the useful part.",
      },
      { type: "h2", text: "Why try this" },
      {
        type: "p",
        text: "The U.S. Army Corps of Engineers spends more than $1.3 billion a year on dredging. Surveys are snapshots. Automatic Identification System (AIS) positions arrive continuously and the public archive is free, so even a modest early warning signal would be worth having.",
      },
      {
        type: "p",
        text: "An August 2026 NASA Ames technical memorandum, written with the Corps by David Iverson and Lilly Spirkovska, looked at 2 Mississippi sites and inferred dredging from vessel tracks. In one case traffic appeared to shift about 2.5 months before dredging. The authors called for a historical record of real shoaling events to train and test on. That record is what we set out to build.",
      },
      { type: "h2", text: "The study reach" },
      {
        type: "p",
        text: "We studied the 12 deep draft crossings of the Lower Mississippi between Baton Rouge and New Orleans, river miles 111 to 233. A crossing is the shallower stretch where the deep part of the river swings from one bank to the other. Here they are maintained as a fixed channel 500 feet wide.",
      },
      {
        type: "p",
        text: "We chose this reach for its ground truth. Between 2021 and 2025 the New Orleans district published 12,403 surveys in the Corps eHydro archive. The Memphis district, on the shallower river upstream, published 264. Without frequent surveys there is nothing reliable to score against.",
      },
      {
        type: "ul",
        items: [
          "1,238 depth surveys with 1.6 million soundings. A typical crossing had a median gap between surveys of 15 days.",
          "Every day of AIS from January 2022 through June 2026, 1,640 days in all, with 594.7 million positions in the study area.",
          "About 1.1 million towboat passages and 107,982 deep draft ship passages through individual crossings, by 8,504 vessels.",
          "Daily river stage from the USGS gauge at Baton Rouge.",
        ],
      },
      { type: "h2", text: "How we scored it" },
      {
        type: "p",
        text: "We cut the channel into 70 segments of roughly 600 meters and compared surveys about a month apart. A segment counted as shoaling when at least 10% of its area lost 2 feet or more of depth and the bed there ended up shallower than a level 3 feet beneath the maintained depth. Depths for this label are measured from the Corps' low water reference. That gave 4,990 labeled intervals, 1,158 of them shoaling.",
      },
      {
        type: "p",
        text: "High water moves sand and also changes how vessels behave. Upbound towboats lost 0.9 knots over ground for every 20 feet of rise in stage. So for each location, vessel type and direction, we first removed the expected effect of stage and season. The detector then compared the latest 14 days with the 45 days before them, measuring sideways shift, how tightly paths clustered, speed, traffic counts and patches of river that vessels had started to avoid.",
      },
      {
        type: "p",
        text: "Models were trained on 2022 through 2024 and tested once on 1,693 intervals from 2025 and 2026, of which 469 (28%) were shoaling. Each prediction could use only traffic, gauge readings and surveys available before that day.",
      },
      { type: "h2", text: "What we found" },
      {
        type: "p",
        text: "AUC measures ranking: 0.5 is a coin flip and a perfect model scores 1.0. Alarm thresholds were set on training data. The history model uses the river stage, the season, the latest published survey and how often that segment has shoaled before.",
      },
      {
        type: "code",
        text: "Model                 AUC     Precision   Recall\nRandom                0.517   0.28        0.22\nSeason only           0.713   0.51        0.32\nStage only            0.792   0.60        0.49\nSimple persistence    0.894   0.77        0.74\nFixed traffic rule    0.590   0.36        0.26\nTraffic model         0.746   0.57        0.45\nHistory, no traffic   0.940   0.88        0.74\nHistory plus traffic  0.942   0.88        0.74",
      },
      {
        type: "p",
        text: "Adding traffic to the history model moved AUC by +0.003, with a 95% confidence interval of -0.002 to 0.009. Our rule for success required that interval to sit above zero. Predicting 21 days ahead, or at the shorter leads in between, did not pass either. The largest gain at any lead was +0.005.",
      },
      {
        type: "p",
        text: "On its own the traffic model reached 0.746 (0.70 to 0.77). That beats chance. Stage alone scored 0.792 (0.70 to 0.85) and simply assuming recent shoaling would continue scored 0.894 (0.83 to 0.93).",
      },
      { type: "h2", text: "Apparent early warning" },
      {
        type: "p",
        text: "We also ran the detector continuously. The traffic model's first alarm came a median of 25 days before the survey that confirmed shoaling. Read alone, that looks like weeks of warning. But the same model alarmed a median of 22 days early on intervals where nothing happened, and every other model landed in a similar range. The figure mostly reflects how far apart the surveys are, so we do not claim it as lead time.",
      },
      {
        type: "p",
        text: "In that continuous view, 46% of the traffic model's scorable new alarms were followed by confirmed shoaling (interval 32% to 58%), against 26% for alarms raised at random and 84% for the history model. The traffic model produced 15.2 false alarms per crossing per year (12.1 to 18.5). History alone produced 2.5 (1.4 to 3.9).",
      },
      { type: "h2", text: "Checking our own work" },
      {
        type: "p",
        text: "One result looked encouraging at first. Adding traffic to a model that knew only stage and season raised AUC by 0.065 (0.04 to 0.10). After seeing it, we tested whether the timing of the traffic mattered at all.",
      },
      {
        type: "ul",
        items: [
          "We shuffled each segment's traffic across dates, which erases timing but keeps the character of the place. The gain was still 0.064.",
          "Once the baseline was told how often each segment usually shoals, the gain dropped to +0.003 (-0.001 to 0.011).",
          "Fed traffic from a year away, the traffic model still scored 0.698. Trained on scrambled labels it averaged 0.486.",
          "Across 28 variations, covering dropped feature groups, removed dredging periods, other definitions of shoaling and other time windows, the gain over the history model stayed between -0.021 and +0.004.",
        ],
      },
      {
        type: "p",
        text: "So most of what the traffic model learned was where and in what season shoaling tends to happen. Individual behaviors were weak too. Where one side of the channel filled in faster, ships shifted toward the other side in 50% of shoaling cases (44% to 54%).",
      },
      {
        type: "p",
        text: "Dredges were easier to see than shoals. A fixed rule that flags shifting, narrowing and slowing traffic went off in 52% of cases with a dredge recently present, and 15% otherwise.",
      },
      { type: "h2", text: "Why vessels may ignore these shoals" },
      {
        type: "p",
        text: "Research by The Water Institute of the Gulf describes sand building up in these crossings mainly at high flow, when the extra water above the bed offsets it, and describes a channel that dredging keeps reliably clear. Our data agree. 89% of the test events came when the river was at or above its median stage. Before each shoaling event was confirmed, estimated water over the shallow part of that segment typically ran 66 feet deep. For comparison, the 90th percentile of reported ship draft in the training years was 44 feet, a rough figure given how patchy draft reports are.",
      },
      {
        type: "p",
        text: "The shoals and the ships were also in different places. 83% of events occurred in the crossings above Smoke Bend, where only 1.3 to 4.1 deep draft ships passed per day. Towboats were plentiful, but with a typical reported draft near 3 meters they have little reason to react to a change far below them.",
      },
      { type: "h2", text: "Does any of this lead freight rates?" },
      {
        type: "p",
        text: "We asked whether these measurements would have value as an information feed about grain transport. Using 225 weeks of USDA data, we tested 6 signals against barge freight rates from Cairo-Memphis and St. Louis and against grain inspected for export on the Mississippi River. Each test accounted for river stage, season and the recent path of the target.",
      },
      {
        type: "p",
        text: "None of the 18 tests held up after correcting for the number of tests run. In rolling forecasts on unseen weeks, every signal built from vessel traffic made barge rate forecasts worse. USDA's closest quoted barge origin is well upstream of this reach, which limits what the check can say.",
      },
      { type: "h2", text: "Related work" },
      {
        type: "p",
        text: "Others have combined vessel tracks with depth data or forecast shoaling from physical drivers. Scully and Young measured underkeel clearance in Southwest Pass from AIS and surveys. Sederlin and Flötteröd used ship movements to estimate coastal depths. The Corps' CSAT tool projects shoaling forward from past surveys, and recent work forecasts shoaling at the mouth of the Mississippi with machine learning. BMT offers ADAPT, a commercial system that combines monitoring, vessel traffic and environmental data to forecast sedimentation. We found no public benchmark comparing an AIS detector with simple baselines across many measured events, and that comparison is what this project adds.",
      },
      {
        type: "link",
        href: "https://ntrs.nasa.gov/citations/20260006244",
        label: "Iverson and Spirkovska (2026): AIS data for shoaling detection",
      },
      {
        type: "link",
        href: "https://water-institute.files.svdcdn.com/production/Reports/LMRMP_Synthesis-and-Analysis-of-LMR-Deep-Draft-Navigation-Dredging-Activities.pdf",
        label: "The Water Institute of the Gulf (2021): Lower Mississippi deep draft dredging",
      },
      {
        type: "link",
        href: "https://doi.org/10.1061/(ASCE)WW.1943-5460.0000655",
        label: "Scully and Young (2021): underkeel clearance in Southwest Pass",
      },
      {
        type: "link",
        href: "https://doi.org/10.1007/s13437-024-00338-5",
        label: "Sederlin and Flötteröd (2024): bathymetry from AIS ship movements",
      },
      {
        type: "link",
        href: "https://doi.org/10.21079/11681/49716",
        label: "Corps Shoaling Analysis Tool user guide (2025)",
      },
      {
        type: "link",
        href: "https://doi.org/10.9753/icce.v38.management.248",
        label: "Asborno and colleagues (2025): machine learning shoal forecasts",
      },
      {
        type: "link",
        href: "https://doi.org/10.1016/j.mlwa.2026.100968",
        label: "Zeng and colleagues (2026): recursive shoaling forecasts at Southwest Pass",
      },
      {
        type: "link",
        href: "https://www.bmt.org/innovations/bmt-adapt/",
        label: "BMT ADAPT",
      },
      { type: "h2", text: "Limitations and next steps" },
      {
        type: "ul",
        items: [
          "One kind of river. This is a deep, heavily managed channel. It says little directly about the shallower barge river upstream, where shoals constrain towboats and public surveys are often sparse. The reach with the best labels may be among the least likely to show a response.",
          "A short test. The test covers 18 months, and 79% of its events fell in 2025. Neighboring labels overlap in time.",
          "Frequent surveys favor history. In 70% of test cases a newer survey from inside the interval was already published. In the remaining cases, with only 48 events, traffic added 0.023 (-0.008 to 0.042). We looked at that slice after the fact and treat it only as a question to retest.",
          "Tracking limits. Public positions on a sample day were typically 70 seconds apart. Drafts are typed in by crews, and reported ship drafts shifted when NOAA changed its processing in 2024. The archive also runs about 90 to 120 days behind.",
          "Our features and labels are choices. Depths were interpolated between survey lines, dredge activity was mostly identified from AIS, and a differently designed detector could pick up something this one missed.",
        ],
      },
      {
        type: "p",
        text: "The next useful experiment is on water where clearance actually runs short, tested against fresh data with the location controls we added here. We also want to try comparing each passage with the surveyed depth directly beneath it. The work is ongoing, and we will update this page if new tests change the picture.",
      },
      { type: "h2", text: "Scope of these results" },
      {
        type: "p",
        text: "These results describe one detector on one reach of the Mississippi, using public historical data. They are not navigation guidance and not investment advice. This work is independent and is not affiliated with or endorsed by the Army Corps of Engineers, NASA or NOAA.",
      },
      { type: "h2", text: "Compare notes" },
      {
        type: "p",
        text: "If you work on channel surveys, dredging or river navigation and have data from shallower reaches, I'd like to hear from you. Email me at sam@216labs.dev.",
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
