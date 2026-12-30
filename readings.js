// Academic readings and independent hypotheticals from the public course (abb2966).
const readings = {
  "resources": {
    "stanford": [
      "Video lectures",
      "Stanford CS336: Language Modeling from Scratch (2025)",
      "https://cs336.stanford.edu/spring2025/"
    ],
    "acquired": [
      "Podcast",
      "Acquired: NVIDIA Part I, The GPU Company",
      "https://podcasts.apple.com/us/podcast/nvidia-part-i-the-gpu-company-1993-2006/id1050462261?i=1000606224351"
    ],
    "acquired3": [
      "Podcast / audio",
      "Acquired: NVIDIA Part III, The Dawn of the AI Era",
      "https://www.youtube.com/watch?v=nFB-AILkamw"
    ],
    "dcd": [
      "Video library",
      "DCD Broadcasts",
      "https://www.datacenterdynamics.com/en/dcd-broadcasts/"
    ],
    "zero": [
      "Podcast library",
      "DCD Zero Downtime",
      "https://www.datacenterdynamics.com/en/podcasts/zero-downtime/"
    ],
    "dialogues": [
      "Podcast library",
      "DCD Data Center Dialogues",
      "https://www.datacenterdynamics.com/en/podcasts/data-center-dialogues-podcast/"
    ],
    "cool": [
      "Video library",
      "DCD Data Center Cooling",
      "https://www.datacenterdynamics.com/en/broadcasts/dcd-data-center-cooling/2026/"
    ],
    "nvidia": [
      "Video library",
      "NVIDIA On-Demand",
      "https://www.nvidia.com/en-us/on-demand/"
    ],
    "gpu": [
      "Video / technical library",
      "GPU MODE lectures",
      "https://github.com/gpu-mode/lectures"
    ],
    "core": [
      "Public filing",
      "CoreWeave 2025 Form 10-K and exhibit index",
      "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm"
    ],
    "ucc": [
      "Legal reference",
      "Uniform Commercial Code (Cornell LII; check state enactment)",
      "https://www.law.cornell.edu/ucc"
    ],
    "ucc9": [
      "Legal reference",
      "UCC Article 9 (Cornell LII; check state enactment)",
      "https://www.law.cornell.edu/ucc/9"
    ],
    "bank": [
      "Statute",
      "11 U.S.C. Chapter 3 (Cornell LII)",
      "https://www.law.cornell.edu/uscode/text/11/chapter-3"
    ],
    "ferc": [
      "Regulatory reference",
      "Federal Energy Regulatory Commission",
      "https://www.ferc.gov/"
    ],
    "aia": [
      "Industry reference",
      "AIA Contract Documents",
      "https://aiacontracts.com/"
    ],
    "ocp": [
      "Engineering reference",
      "Open Compute Project",
      "https://www.opencompute.org/"
    ],
    "nccl": [
      "Engineering reference",
      "NVIDIA NCCL tests",
      "https://github.com/NVIDIA/nccl-tests"
    ],
    "dcgm": [
      "Engineering reference",
      "NVIDIA DCGM Diagnostics",
      "https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html"
    ],
    "nistmedia": [
      "Technical standards",
      "NIST publications: search media sanitization / SP 800-88",
      "https://csrc.nist.gov/publications"
    ],
    "kube": [
      "Interactive / documentation",
      "Kubernetes documentation and tutorials",
      "https://kubernetes.io/docs/"
    ],
    "copyright": [
      "Legal reference",
      "U.S. Copyright Office: Artificial Intelligence",
      "https://www.copyright.gov/ai/"
    ],
    "vllm": [
      "Engineering reference",
      "vLLM documentation",
      "https://docs.vllm.ai/"
    ],
    "nistai": [
      "Framework",
      "NIST AI Risk Management Framework",
      "https://www.nist.gov/itl/ai-risk-management-framework"
    ],
    "bis": [
      "Regulatory reference",
      "Bureau of Industry and Security",
      "https://www.bis.gov/"
    ],
    "mlcommons": [
      "Benchmark reference",
      "MLCommons benchmarks",
      "https://mlcommons.org/benchmarks/"
    ],
    "slurm": [
      "Engineering reference",
      "Slurm documentation",
      "https://slurm.schedmd.com/"
    ],
    "gdpr": [
      "Regulation",
      "GDPR official text",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    ],
    "euai": [
      "Regulation",
      "EU AI Act official text",
      "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
    ],
    "ear": [
      "Regulation",
      "Electronic Code of Federal Regulations: EAR",
      "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C"
    ],
    "court": [
      "Case research",
      "CourtListener case search",
      "https://www.courtlistener.com/"
    ],
    "sec": [
      "Public filings",
      "SEC EDGAR search",
      "https://www.sec.gov/edgar/search/"
    ],
    "bank5": [
      "Statute",
      "11 U.S.C. Chapter 5 (including § 541)",
      "https://www.law.cornell.edu/uscode/text/11/chapter-5"
    ],
    "cisg": [
      "Treaty",
      "UNCITRAL CISG",
      "https://uncitral.un.org/en/texts/salegoods/conventions/sale_of_goods/cisg"
    ],
    "colo_public": [
      "Public agreement (SEC exhibit)",
      "Super Micro / 4701 Santa Fe: Master Colocation Services Agreement (2024)",
      "https://www.sec.gov/Archives/edgar/data/1375365/000137536524000026/prime-supermicroxmcsaxco.htm"
    ],
    "colo_switch": [
      "Public agreement (SEC exhibit)",
      "Switch: Colocation Facilities Agreement (2017)",
      "https://www.sec.gov/Archives/edgar/data/1372612/000156459019021912/box-ex101_95.htm"
    ],
    "colo_power": [
      "Public agreement (SEC exhibit)",
      "Mawson: Master Colocation Agreement (2025; non-AI hosting comparator)",
      "https://www.sec.gov/Archives/edgar/data/1218683/000101376225002419/ea023566301ex10-1_mawson.htm"
    ],
    "ashrae": [
      "Engineering handbook",
      "ASHRAE Handbook: Data Centers and Telecommunication Facilities",
      "https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch20/a23_ch20_si.aspx"
    ],
    "metal3": [
      "Engineering documentation",
      "Metal3: Bare Metal Operator lifecycle",
      "https://book.metal3.io/bmo/introduction.html"
    ],
    "redfish": [
      "Technical standard",
      "DMTF Redfish standards",
      "https://www.dmtf.org/standards/redfish"
    ],
    "uccl": [
      "Statute research",
      "UCC Article 2A: Leases (verify state enactment)",
      "https://www.law.cornell.edu/ucc/2A"
    ],
    "ofac": [
      "Regulatory reference",
      "OFAC sanctions programs and country information",
      "https://ofac.treasury.gov/sanctions-programs-and-country-information"
    ],
    "inferencelecture": [
      "Video lecture",
      "Stanford CS336 (2025), Lecture 10: Inference",
      "https://www.youtube.com/watch?v=fcgPYo3OtV0"
    ],
    "ptuconcept": [
      "Technical documentation",
      "Microsoft Foundry: provisioned throughput",
      "https://learn.microsoft.com/azure/ai-services/openai/concepts/provisioned-throughput"
    ],
    "ptusizing": [
      "Technical documentation",
      "Microsoft Foundry: PTU sizing",
      "https://learn.microsoft.com/en-au/azure/foundry/openai/how-to/provisioned-throughput-sizing"
    ],
    "ptubilling": [
      "Technical documentation",
      "Microsoft Foundry: provisioned throughput billing",
      "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/provisioned-throughput-onboarding"
    ],
    "vllmbench": [
      "Technical documentation",
      "vLLM benchmark CLI: latency metrics",
      "https://docs.vllm.ai/en/stable/benchmarking/cli/"
    ],
    "vllmgoodput": [
      "Technical documentation",
      "vLLM serving benchmark: goodput",
      "https://docs.vllm.ai/en/latest/cli/bench/serve/"
    ],
    "v4aws": [
      "Technical reference",
      "AWS global infrastructure",
      "https://aws.amazon.com/about-aws/global-infrastructure/"
    ],
    "v4nist": [
      "Security reference",
      "NIST SP 800-207: Zero Trust Architecture",
      "https://csrc.nist.gov/pubs/sp/800/207/final"
    ],
    "v4gdpr": [
      "Primary law",
      "GDPR — Articles 4, 28, 32 and 44–49",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    ],
    "v4peft": [
      "Technical reference",
      "Hugging Face PEFT checkpoint format",
      "https://huggingface.co/docs/peft/developer_guides/checkpoint"
    ],
    "v4awscontract": [
      "Public contract",
      "AWS Customer Agreement",
      "https://aws.amazon.com/agreement/"
    ],
    "v4switch": [
      "Primary law",
      "EU Data Act — Chapter VI, switching between data processing services",
      "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"
    ],
    "v4s3": [
      "Technical reference",
      "Amazon S3 documentation",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
    ],
    "v4sub": [
      "Public disclosure",
      "OpenAI subprocessor list",
      "https://openai.com/policies/sub-processor-list/"
    ]
  },
  "exams": [
    {
      "title": "Semester I · Midterm",
      "range": "Weeks 1–6",
      "time": "120 minutes",
      "facts": "A 20 MW site at assumed PUE 1.25 is marketed as 20 MW of IT capacity. A utility may curtail 25% of facility power. The developer promises 4 phased halls, but a common cooling loop is not commissioned. A customer reserves 1,024 GPUs at $3/hour, 100% minimum; the colo cooling limit is 50 kW per rack but servers require 70 kW. The network is link-up but achieves 60% of agreed all-reduce throughput.",
      "tasks": [
        "Calculate normal and curtailed IT capacity, and monthly minimum at 720 hours.",
        "Identify six upstream/downstream mismatches; explain what evidence is missing.",
        "Draft a readiness and power/cooling clause and a network acceptance clause.",
        "Represent the developer: propose a commercially workable fallback and defend it."
      ],
      "key": "Normal IT load 16 MW; curtailed 12 MW at unchanged PUE. Monthly minimum $2,211,840 before adjustments. Separate firm power from energy, shared plant readiness from phase completion, thermal performance from power uptime, link state from throughput, acceptance from billing, and customer demand from unavailable capacity. Draft objective boundaries, evidence, cure, partial acceptance, longstop and reasonable causal relief."
    },
    {
      "title": "Semester I · Final",
      "range": "Weeks 1–12",
      "time": "180 minutes",
      "facts": "A provider buys 2,048 GPUs on credit and installs them in a third-party colo. Lender claims a perfected lien. Hardware vendor delivers 95% and substitutes different memory. Colo claims a lien and limits access. Individual diagnostics pass, but a multi-node benchmark fails. Billing begins on delivery. The provider guarantees 99.9% aggregate GPU uptime, credits exclusive. One of 256 nodes fails for 24 hours in a 720-hour month. Provider files Chapter 11.",
      "tasks": [
        "Analyze sale/lease/service characterization, procurement remedies and acceptance.",
        "Calculate aggregate and full-cluster availability assuming every node is required.",
        "Analyze lender/colo rights, automatic stay, rejection and customer prepayment risk.",
        "Draft a prioritized five-provision protection package and explain limitations."
      ],
      "key": "Aggregate 99.9870%; full cluster 96.6667%. Determine Article 2 applicability, tender, cure, agreed substitutions and remedy limitations. Distinguish access from title, perfection from priority, and contractual rights from third-party consent. Analyze stay, sale, assumption/rejection and prepayments. Prioritize objective acceptance, usable capacity, direct agreements, portability and targeted remedies; identify governing law and missing collateral facts."
    },
    {
      "title": "Semester II · Midterm",
      "range": "Weeks 13–18",
      "time": "120 minutes",
      "facts": "A neocloud order reserves 2,048 GPUs at $3/hour, 100% minimum. Customer uses 65%; provider loses 5% capacity. An online policy allows unilateral suspension and overrides negotiated terms. A scheduler failure destroys a training job; 12 hours of compute are lost. Provider claims all fine-tuned weights and telemetry. Liability is capped at one month, consequential damages excluded.",
      "tasks": [
        "Calculate baseline monthly minimum, unused cost at 65%, and raw lost compute.",
        "Analyze precedence, unavailable capacity, scheduler responsibility and remedy limitations.",
        "Draft IP/data, billing adjustment and first-party damages provisions.",
        "Negotiate a balanced package from both sides."
      ],
      "key": "Baseline $4,423,680; unused $1,548,288 before outage adjustment; 12 × 2,048 × $3 = $73,728 raw compute. Distinguish provider-controlled scheduler from customer code, contractual damages categories from cap/exclusions, and model license rights from contractual allocation. Address online policy hierarchy, no training, limited telemetry, causation and no double recovery."
    },
    {
      "title": "Semester II · Final / capstone",
      "range": "Weeks 13–24; cumulative",
      "time": "240 minutes",
      "facts": "Use Week 24 capstone facts. Additionally, 100m input tokens at $2/million and 20m output tokens at $10/million are billed monthly; p95 TTFT is 3 seconds versus 1 second. A downstream agent acts without required approval. An upstream provider announces model retirement in 30 days. A customer alleges confidential weights were exposed, but no personal data is confirmed.",
      "tasks": [
        "Prepare a complete issue-spotting memorandum and vertical obligation matrix.",
        "Calculate token charges and identify evidence for latency and billing disputes.",
        "Draft acceptance, SLA, security/IP, model migration, liability and lender terms.",
        "Deliver a board-level recommendation: close, condition, reprice or walk away, with quantified assumptions and five fallbacks."
      ],
      "key": "Token charges $400 before adjustments. Analyze workload envelope and percentile evidence, authorization controls, upstream model retirement, nonpersonal confidential assets, cap/exclusion interplay, power/acceptance and lender rights. Identify gaps requiring direct agreements, operational controls or current regulatory research. Explain residual exposure and avoid claiming a single correct outcome."
    }
  ],
  "masterclasses": [
    {
      "week": 5,
      "title": "Colocation I — transaction architecture and site diligence",
      "lecture": "Identify the product before reading the form. Retail colo typically offers racks or cages; wholesale may offer a dedicated hall and contracted megawatts; a powered shell may leave electrical and mechanical fit-out to the occupier. Managed hosting adds operational services. A customer may own the hardware, lease it from a financier, or operate equipment belonging to an affiliate. Map the property owner, operator, utility, carrier, equipment owner and end customer; they may be different legal entities. A service order should identify the premises, permitted use, access and committed delivery phases, not merely the commercial label.",
      "tech": "Build a demarcation diagram from utility meter through switchgear, UPS, PDU, rack feeds, servers and coolant loop. Separate facility MW from critical IT MW and rack kW. Ask for single-line electrical diagrams, cooling design, capacity reservations, utility commitment, fiber routes, commissioning reports and actual title/lease evidence. N+1 means an extra capacity component; 2N means two full capacity systems, but neither label proves independent failure domains.",
      "law": "Analyze lease, license, bailment and service characterization under the governing jurisdiction; avoid treating the label as dispositive. Confirm the operator can grant access and use rights for the entire term; identify superior lease restrictions, liens, fixture issues, insurance, assignment and change of control. A site certification is evidence of topology, not a substitute for an enforceable service obligation.",
      "exercise": "Create a one-page diligence request and draft a site rights representation. Assume the operator leases the premises, the customer finances the servers and a third party controls the utility interconnection. Identify who must sign each protection.",
      "answer": "Request lease/landlord consent, title or service-right evidence, utility and capacity commitments, commissioning results, access rules and lien information. Draft a continuing representation of sufficient site and service rights plus notice of threats to those rights. Seek direct agreements where third-party consent or priority is needed; a bilateral promise alone cannot bind a landlord or lender.",
      "reading": [
        [
          "colo_public",
          "Read the service scope, space/access and service order structure. Identify what would need an AI-specific addendum."
        ],
        [
          "colo_switch",
          "Compare the definitions of space, carrier services and customer equipment."
        ]
      ],
      "mins": 45
    },
    {
      "week": 5,
      "title": "Colocation II — power economics and metering",
      "lecture": "Power can be priced as reserved kW/month, metered kWh, a bundled rate or pass-through of utility charges. Demand charges may depend on peak demand rather than energy consumed. Capacity charges can remain due even if the tenant uses less than its reservation; unavailable capacity is a separate issue. A PUE allocation can transfer cooling overhead and efficiency risk. Require a clear meter boundary, interval, billing formula, reconciliation, audit and dispute process. Distinguish firm supply from interruptible power and define who receives curtailment benefits or bears the loss.",
      "tech": "PUE = total facility energy / IT energy over a consistent boundary and period. At an assumed constant PUE of 1.25, 8 MW facility power supports 6.4 MW IT load. A 100 kW rack drawing 75 kW for 720 hours consumes 54,000 kWh at the IT boundary; at $0.08/kWh and PUE 1.25, illustrative energy charge is $5,400 before demand, tax and other fees. Avoid double counting PUE when metering already includes overhead.",
      "law": "Draft minimum usable IT capacity at the agreed delivery point, redundancy, permitted curtailment, cost pass-through categories, caps or exit rights, proof of actual cost and no markup unless negotiated. State whether unused reserved power is billable and whether fees abate during provider-caused unavailability. Distinguish force majeure relief from payment relief and longstop termination.",
      "exercise": "Negotiate a power schedule for 6 MW of usable IT load. The operator quotes 7 MW at the utility meter and PUE 1.25. Calculate the shortfall and draft a correction to the order, including metering and reconciliation.",
      "answer": "7 / 1.25 = 5.6 MW IT; shortfall 0.4 MW. At the assumed PUE, 7.5 MW facility input is needed for 6 MW IT. Require the IT delivery obligation, not a fixed input promise alone. Allocate PUE variation, meter access, peak demand, tax, reconciliation, curtailment and fee abatement; verify engineering assumptions.",
      "reading": [
        [
          "ashrae",
          "Read facility electrical and cooling systems; map each measurement boundary."
        ],
        [
          "colo_power",
          "Compare the public agreement’s metering and power-cost concepts; do not treat non-AI hosting economics as AI market norms."
        ]
      ],
      "mins": 45
    },
    {
      "week": 5,
      "title": "Colocation III — cooling, readiness and environmental SLA",
      "lecture": "AI racks create high and uneven heat loads. A facility can deliver electrical power while failing to remove heat; GPUs may throttle, reset or become unsafe. Treat power and thermal capacity as joint prerequisites for acceptance. Specify operating envelopes, not merely a room-average temperature. Commissioning must test shared systems at concurrent load and validate failover, not just energize a single rack. Define who supplies and maintains each component of the cooling loop.",
      "tech": "Direct-to-chip cooling transfers heat from cold plates to a coolant loop, often through a CDU. Define the facility/IT handoff, supply and return temperature, flow, differential pressure, water chemistry, leak detection and alarm thresholds with engineers. Air-cooled residual loads still need airflow. Thermal soak is sustained operation at representative load; a cold start or idle test is insufficient. A/B power feeds can share upstream failure points.",
      "law": "Incorporate engineer-approved specifications, test protocol, sensors, evidence, acceptance/retest and defect cure. Set a readiness longstop and payment commencement only for accepted usable phases. Define environmental excursion and degraded performance as SLA events when attributable to the facility. Address maintenance windows, concurrent maintenance, emergency rights and remedies independent of ordinary credits.",
      "exercise": "Draft a readiness certificate and an environmental SLA for a high-density hall. The operator says that 100% electrical uptime satisfies all obligations even when thermal throttling occurs. Draft the counterproposal and a reasonable provider fallback.",
      "answer": "Use separate but coordinated power, cooling and connectivity criteria; require sustained load and failover tests with measured handoff parameters. Permit reasonable emergency action with notice and restoration evidence. Credit or abate fees for attributable loss of usable capacity; chronic or material failure triggers termination. Do not promise specific thermal thresholds without engineering approval.",
      "reading": [
        [
          "ashrae",
          "Read the interdependency of space, power, cooling and networking."
        ],
        [
          "ocp",
          "Find rack and liquid-cooling design references; identify the handoff boundary."
        ]
      ],
      "mins": 45
    },
    {
      "week": 5,
      "title": "Colocation IV — property, liens, access and exit",
      "lecture": "The most valuable assets in a hall may belong to a tenant or its equipment lender, not the operator. If the operator loses its lease or a customer defaults, access and removal may be contested. A contractual right to remove equipment is only as useful as the ability to exercise it physically and legally. Identify lien claimants, title holders, insurance interests and practical deinstallation requirements before closing.",
      "tech": "Create an asset register with serial numbers, rack positions and ownership, plus an approved access roster. Define remote hands authority, change tickets, escort rules, emergency entry, chain of custody and removal logistics. Deinstallation may require safe shutdown, coolant draining, cable removal and qualified personnel; avoid treating it as instant.",
      "law": "Research UCC Articles 2A and 9 where applicable, state landlord lien law, fixtures and real property law, and bankruptcy stay/estate issues. Negotiate no consensual lien, waiver of statutory liens to the extent lawful, lender access and cure, non-disturbance from relevant property interests, insurance and post-termination retrieval. Check enforceability of self-help, lockout, disposal and abandonment provisions; do not promise automatic priority.",
      "exercise": "Draft a three-party collateral access term sheet. The operator wants to block entry for unpaid hosting fees; the lender wants 90 days to cure and remove servers. Allocate access, safety, payment, notice and sale/removal rights.",
      "answer": "Propose advance default notice, limited cure, reasonable access for inspection/removal, ongoing fees for occupancy during the removal period, no duty to assume historic debt, safe removal procedures and a direct signed waiver/non-disturbance where feasible. Reserve statutory and bankruptcy constraints; confirm superior landlord and mortgagee rights separately.",
      "reading": [
        [
          "ucc9",
          "Research priority and enforcement under applicable state law."
        ],
        [
          "uccl",
          "Distinguish true leases from security interests; locate state-specific rules."
        ],
        [
          "colo_public",
          "Compare the public contract’s site access and equipment provisions."
        ]
      ],
      "mins": 45
    },
    {
      "week": 10,
      "title": "Bare metal I — scope, ownership and the control matrix",
      "lecture": "Bare metal is an access model, not necessarily an asset sale or lease. A dedicated physical server may be provider-owned, leased or operated by a subcontractor. The customer may install its own OS while the provider retains BMC, firmware, physical and network control. Compare unmanaged bare metal, managed GPU infrastructure, virtual instances and hosted endpoints. A label such as dedicated or private does not specify tenancy at the storage, management or network layers.",
      "tech": "Follow the stack: chassis, GPU, CPU, memory, NIC/DPU, storage, BIOS, BMC, firmware, host OS, driver, CUDA or equivalent, collective library, container runtime, scheduler and workload. For each identify who installs, patches, monitors, changes, restores and supplies evidence. BMC can reset or reimage a host independently of OS root access. Dedicated compute does not necessarily imply dedicated switches or control plane.",
      "law": "Write a responsibility schedule with accountable party, handoff, supported versions and exceptions. Define permitted high utilization, access rights, change approval, physical intervention, provider-controlled dependencies and customer misuse by causation. Specify whether the provider must maintain a named configuration or may substitute equivalent capacity. Do not let generic customer-software exclusions swallow infrastructure obligations.",
      "exercise": "Produce a responsibility matrix for a 24-node dedicated cluster. Customer manages OS and containers; provider manages hardware, BMC, firmware and fabric. Assign drivers, patches, credentials, storage backup, incident response and restoration explicitly.",
      "answer": "Assign hardware, physical environment, BMC and fabric to provider; OS, applications and workload data backup to customer unless purchased. Allocate driver/firmware compatibility jointly with a named accountable party and change approval. Require incident cooperation, evidence and causation-based exclusions. Specify backup boundaries and what is lost on node replacement.",
      "reading": [
        [
          "metal3",
          "Trace inspection, provisioning, cleaning and management operations."
        ],
        [
          "redfish",
          "Identify management interfaces and access privileges."
        ]
      ],
      "mins": 45
    },
    {
      "week": 10,
      "title": "Bare metal II — provisioning, acceptance and hardware equivalence",
      "lecture": "Provisioned means credentials or access exist; accepted means the contracted service meets agreed criteria. A GPU count is not a guarantee of usable cluster topology. Separate delivery, test access, acceptance, billing and the start of the committed term. Partial acceptance may be sensible for independent inference nodes but commercially destructive for tightly coupled training jobs.",
      "tech": "Inspect inventory, memory, PCIe link health, GPU diagnostics, firmware and driver compatibility, local and cross-node collective bandwidth, storage performance and sustained thermal behavior. DCGM is a GPU management and diagnostic toolkit; NCCL tests exercise collective communication. Define topology, participating devices, workload profile, test duration, units, versions and repeatability. Benchmark hardware equivalence at the workload-relevant level; peak FLOPS alone is not sufficient.",
      "law": "Attach a test plan signed off by engineering, define acceptance unit and dependencies, test clock starting only when evidence and access are available, rejection/cure/retest, independent expert determination and longstop. Exclude test use from deemed production acceptance. Define latent defects and post-repair revalidation. A replacement must satisfy agreed specifications, location, topology and performance with migration costs allocated.",
      "exercise": "Draft acceptance and substitution language for 40 nodes delivered in four lots. The customer needs 30 interconnected nodes for its initial job. Provider proposes automatic billing on delivery of each node. Design a workable partial-acceptance rule.",
      "answer": "Identify a minimum operational block of 30 nodes and common fabric/storage dependencies; allow independent billing for later blocks only when independently usable or expressly accepted. Require objective tests, evidence, access, cure, retest and no fees before the relevant acceptance event. Provide outside date and refund; avoid treating a successful single-node diagnostic as a full-cluster test.",
      "reading": [
        [
          "dcgm",
          "Read diagnostic levels and limitations."
        ],
        [
          "nccl",
          "Inspect all-reduce test parameters and bandwidth reporting."
        ],
        [
          "mlcommons",
          "Compare benchmark scope and workload relevance."
        ]
      ],
      "mins": 45
    },
    {
      "week": 10,
      "title": "Bare metal III — operations, maintenance and security",
      "lecture": "Infrastructure reliability depends on change management, spare parts and the ability to detect degraded components before a job fails. Distinguish acknowledgement, engagement, workaround, repair and validated restoration. A provider may reasonably retain emergency patch rights but should not have unlimited discretion to interrupt committed workloads. An OEM warranty is not a provider restoration SLA.",
      "tech": "XID events are GPU driver error reports; ECC counters relate to memory error correction; thermal throttling reduces performance; BMC and switch telemetry provide independent evidence. A node may be reachable yet unsuitable for training. Use quarantine, repair or replacement, retest and return to service. Sanitize storage and other residual data according to media type and risk; a reboot is not evidence of secure deletion.",
      "law": "Negotiate planned maintenance caps and notice, emergency necessity and causation, escalation, spare capacity or repair targets, root-cause reporting, access to logs and validation evidence. Define data security obligations for BMC, privileged accounts, physical access, replacements and disposal. Distinguish no-training from deletion and incident reporting. Address backup responsibilities and data export before shutdown.",
      "exercise": "Provider schedules a firmware upgrade that causes fabric instability. Draft a change-control clause and a severity schedule, then define what evidence is needed before the SLA clock stops.",
      "answer": "Use supported-version baseline, prior notice, customer coordination, rollback and emergency exceptions; require prompt incident notice, continuous work for critical incidents, status updates and root-cause analysis. Restoration requires the affected node/fabric to pass agreed revalidation and be available to the customer. Avoid counting an acknowledgement or link-up alone as restoration.",
      "reading": [
        [
          "metal3",
          "Review host cleaning and firmware operations."
        ],
        [
          "nistmedia",
          "Locate current media sanitization guidance and identify verification evidence."
        ]
      ],
      "mins": 45
    },
    {
      "week": 10,
      "title": "Bare metal IV — contract anatomy and negotiated economics",
      "lecture": "Build the document stack: MSA, order, hardware schedule, acceptance plan, SLA, operating envelope, DPA, support schedule and any lender consent. The order defines what is purchased; the SLA defines how failure is measured; the operating envelope distinguishes intended use from misuse. Ensure precedence resolves actual conflicts, not merely document names. The provider must have rights to deliver capacity for the full term even if it relies on upstream equipment.",
      "tech": "Calculate GPU-hour charges from actual contracted quantity, billing hours and rate. A 24-node cluster with 8 GPUs/node at $2.80/GPU-hour for 720 hours costs $387,072 before storage/network. If 4 nodes fail for 72 hours, the raw unavailable capacity is 2,304 GPU-hours, worth $6,451.20 at that rate; a contractual credit may differ. Workload loss may be far larger than unavailable-unit value.",
      "law": "Negotiate prepayment security, acceptance-conditioned billing, repair and replacement, chronic failure exit, refunds, downstream use and resale, liability caps and damages exclusions. Distinguish fee abatement, service credits, refunds and damages; prevent exclusive remedies from unintentionally eliminating remedies for non-delivery, data breach or other independent obligations. Consider financing, insurance and insolvency before treating a refund promise as cash-equivalent.",
      "exercise": "Prepare a two-page issues list for a provider-owned cluster contract with an upfront deposit, monthly reserved fees, sole-remedy credits and a broad supplier-failure exclusion. Rank the top five issues and propose opening and fallback positions.",
      "answer": "Prioritize actual usable capacity/acceptance, deposit recovery and credit support, supplier accountability, meaningful chronic-failure and exit rights, and liability/continuity. Quantify exposure and propose staged deposits, objective test gates, proportionate exclusions, refund/abatement and alternative capacity. A reasonable provider may need durable commitments once accepted and causation-based customer exclusions.",
      "reading": [
        [
          "ucc",
          "Research whether the actual arrangement is a service, lease, sale or mixed transaction."
        ],
        [
          "colo_public",
          "Compare site access and infrastructure obligations with bare-metal control."
        ]
      ],
      "mins": 45
    },
    {
      "week": 8,
      "title": "Financing clinic — bankability and recoverability",
      "lecture": "GPU infrastructure may be financed by secured loans, equipment leases, project financing or receivables assignments. The borrower’s lender wants durable revenue, collateral and enforceable payment commitments. The compute buyer wants continued access, refunds and the ability to migrate. A contractual refund right may be an unsecured claim if the provider becomes insolvent. Identify the party holding cash, title and collateral.",
      "tech": "Map equipment serials, site, operator, financing entity, cash flow, receivables and upstream dependencies. Ask whether replacement capacity can be delivered without lender consent and whether a default would interrupt access.",
      "law": "Research UCC priority, assignment of receivables, true lease versus secured financing, bankruptcy stay, executory contract treatment and ipso facto limitations. Consider direct non-disturbance, notice/cure, lender step-in, collateral access, escrow, letters of credit and guarantees. Do not assume a provider can bind a lender.",
      "exercise": "Create a financing diligence matrix and draft a direct-agreement term sheet covering default notice, continued performance, cure, assignment and equipment removal.",
      "answer": "Identify each required signatory and what it controls; distinguish credit support from service continuity. Avoid automatic foreclosure or bankruptcy remedies that may be unenforceable; obtain local counsel and lender confirmation.",
      "reading": [
        [
          "ucc9",
          "Research priority and assignment of receivables."
        ],
        [
          "bank",
          "Read automatic stay and executory contract provisions."
        ]
      ],
      "mins": 45
    },
    {
      "week": 19,
      "title": "Inference clinic — performance, quality and advisory obligations",
      "lecture": "An inference platform sells generated tokens, endpoint access or dedicated throughput. An optimization consultant sells engineering effort unless expressly promising results. Separate availability, responsiveness, throughput, quality and cost; improvements to one can harm another. An advisory proof of concept should have defined deliverables and evaluation, not an accidental long-term commitment.",
      "tech": "TTFT measures time to first token; inter-token latency measures gaps during generation; throughput measures tokens per time; goodput counts work meeting a stated service target. Batching can improve throughput but increase waiting; quantization can reduce memory and affect quality; caching and speculative decoding depend on workload and model. Measure percentile, input/output length, concurrency, model version and warm/cold conditions.",
      "law": "Draft workload-specific metrics and quality guardrails; specify measurement and change control, support hours, response versus resolution, ownership of configurations and scripts, background IP and open-source contributions. Do not guarantee model quality through an infrastructure SLA alone.",
      "exercise": "Write a POC SOW for an inference engineering consultant, with baseline, success criteria, deliverables, access dependencies, IP and an express opt-in for production.",
      "answer": "Use representative workload and quality evaluation; require reproducible benchmark evidence, no automatic conversion, clear advisory vs outcome obligations, no-training/data controls and agreed IP boundaries.",
      "reading": [
        [
          "vllm",
          "Review serving concepts and performance documentation."
        ],
        [
          "mlcommons",
          "Identify appropriate inference benchmarks and limits."
        ]
      ],
      "mins": 45
    },
    {
      "week": 22,
      "title": "Data architecture clinic — ZDR, telemetry and fourth parties",
      "lecture": "No training, zero retention, confidentiality, data ownership and privacy compliance are different promises. A system can process data transiently, store customer-directed artifacts, retain operational metrics and use a fourth-party model. A blanket ZDR promise may conflict with debugging, customer storage or legal obligations. Map data categories and purposes before drafting.",
      "tech": "Distinguish payload, prompts, outputs, embeddings, weights, checkpoints, traces, evaluation scores, credentials, logs and content-free metrics. Draw data-plane and control-plane flows including memory, local disk, object storage, backups and external APIs. Identify whether metadata contains customer identifiers or payload-derived information.",
      "law": "Use category-specific retention, storage location, encryption, permitted purpose, deletion triggers, exceptions, subprocessors and evidence. Require endpoint/configuration eligibility for any promised ZDR and verify flow-down. Address incident notice, security, data return and contractual remedy interaction; check HIPAA or GDPR applicability separately.",
      "exercise": "Draft a data handling schedule for a training platform using customer-owned storage, temporary GPU staging and an external debugging model. Define what may persist and for how long.",
      "answer": "Use a data inventory with owner, location, purpose, retention and deletion verification; prohibit content in operational logs; permit only agreed temporary processing and customer-directed persistence; verify third-party settings and no-training terms. Avoid unsupported absolute claims.",
      "reading": [
        [
          "gdpr",
          "Research processor and subprocessor obligations where applicable."
        ],
        [
          "nistai",
          "Use the risk framework to identify governance and monitoring controls."
        ]
      ],
      "mins": 45
    },
    {
      "week": 19,
      "title": "Compute commercialization I — product architecture and the unit of sale",
      "mins": 55,
      "lecture": "An infrastructure company can sell dedicated physical servers, virtual GPU instances, reserved GPU-hours, on-demand compute, managed training, dedicated model endpoints, pooled serverless tokens or provisioned throughput. A unified credit is a billing denomination, not necessarily a capacity reservation. Distinguish allocation (assigned resource), provisioning (configured access), readiness (tested service), reservation (enforceable future capacity) and consumption (metered use). Managed training combines resource access with professional services: an engineer-led engagement is not necessarily a promise of model quality. A provider may pay for idle hardware while a serverless customer pays only for successful billable usage.",
      "tech": "Training uses forward and backward passes, optimizer state and checkpoints; reinforcement learning may add rollout generation, reward/evaluation models, CPU sandboxes and external API calls. Dedicated inference keeps replicas provisioned even when idle; serverless pools capacity and schedules requests. Prefill processes context, decode generates tokens, and KV cache can reduce repeated computation. Dedicated endpoint, dedicated physical GPU and single-tenant processing are distinct concepts. Ask which layers are shared, who controls the scheduler, and what happens when capacity is exhausted.",
      "law": "Build a SKU schedule with distinct deliverables, billing units, commencement events, reservation guarantees, dependencies, performance obligations and data rules. For managed work separate statement-of-work milestones and acceptance from compute metering. Specify whether failed jobs, retries, idle replicas, evaluation calls and third-party charges are billable. A committed spend is not a supply promise unless the contract creates one. A label such as dedicated does not establish physical isolation or zero retention.",
      "reading": [
        [
          "inferencelecture",
          "Watch the lecture; distinguish prefill from decode and explain why serving capacity is workload dependent."
        ],
        [
          "ptuconcept",
          "Compare standard, batch and provisioned deployment categories; note that vendor units are not universal."
        ]
      ],
      "exercise": "Draft a one-page SKU schedule for four fictional products: self-service training, managed training, dedicated inference and serverless inference. For each state the billing trigger, capacity promise, evidence, exclusions, data handling and exit. Then explain whether credits purchased for one SKU may be spent on another.",
      "answer": "A strong answer separates resource hours from professional services and token consumption. A dedicated endpoint needs an explicit reservation/start event, no unauthorized reclamation and agreed restoration. Serverless needs rate-limit and capacity rules. Managed training requires scope, acceptance, customer dependencies, rights in artifacts and approved third-party costs. A unified credit must have a conversion table and explicit transfer, expiration and refund rules."
    },
    {
      "week": 19,
      "title": "Compute commercialization II — provisioned throughput, normalization and performance",
      "mins": 65,
      "lecture": "A provisioned unit buys defined processing capacity rather than a universal number of GPUs or tokens. It can be sold by hour or reservation term. A quota or maximum rate limit is not automatically guaranteed throughput. A provider may have minimum deployment sizes and region/model constraints. A unit that remains the same price but delivers less capacity is effectively more expensive.",
      "tech": "For an illustrative model define normalized TPM = uncached input TPM + cached input TPM × cache weight + output TPM × output weight. At 90,000 uncached, 30,000 cached and 20,000 output TPM with weights 0.2 and 3, demand is 156,000 normalized TPM. At 12,000 normalized TPM/unit, raw demand is 13 units; with a minimum of 8 and increments of 4, buy 16. This is a simplified model, not a vendor sizing rule. Distinguish admission estimates from realized use, burst limits from sustained throughput, and token/sec from TPM. For speed a lower-tail percentile (e.g., p5 tokens/sec) measures slow responses; for time a high-tail percentile (e.g., p95 TTFT) measures slow responses. Goodput counts requests meeting defined service objectives; failed requests and throttling must not disappear from the denominator.",
      "law": "Freeze the capacity schedule, not just price: model/version, region, normalization weights, per-unit throughput, minimums, increments, request shape, cache accounting, concurrency, latency percentile and measurement method. Define eligible traffic, handling of 429s, timeouts, partial responses and retries; distinguish service credits from payment abatement and chronic breach remedies. Allow objectively equivalent changes with testing, notice and exit; avoid requiring consent for immaterial implementation changes.",
      "reading": [
        [
          "ptusizing",
          "Read sizing methodology; compare its model-specific rules with the fictional normalized formula."
        ],
        [
          "vllmbench",
          "Compare TTFT, ITL and TPOT measurement points."
        ],
        [
          "vllmgoodput",
          "Identify how goodput objectives are specified; design an agreed workload envelope."
        ]
      ],
      "exercise": "Use the new throughput-sizing laboratory. Draft a technical exhibit that promises 16 units at the stated workload profile, with p95 TTFT, p5 decode speed, error-rate and sustained throughput tests. Propose an independent evidence process and a fallback for model retirement.",
      "answer": "Define successful requests, observation window, sample size, traffic profile and boundaries; do not use p99 speed as a lower-tail guarantee. Capacity shortfall should not be excused solely because endpoint uptime passes. A replacement must meet agreed throughput, latency, compatibility, privacy and quality criteria; if not, offer equivalent capacity, fee reduction or termination/refund."
    },
    {
      "week": 20,
      "title": "Compute commercialization III — unit economics and the GPU-hour-to-token bridge",
      "mins": 60,
      "lecture": "An inference business may buy GPU-hours under take-or-pay and sell tokens on demand. Fixed monthly GPU cost = GPUs × reserved hours × rate; adding fixed storage/network/operations gives a cost floor. Revenue = sum of billable token classes × price per million plus separately contracted fees. Contribution after those modeled costs is not net profit. Idle capacity, demand mix, cache hit rate, output length, discounts, failed requests and service credits all change margin. An apparent gross list value is not the same as a binding minimum spend, cash received or accounting revenue.",
      "tech": "At 64 GPUs × 720 hours × $2.50, infrastructure costs $115,200 before other costs. If billable input is 40 billion tokens at $1.20/million, cached input 20 billion at $0.30/million and output 12 billion at $5/million, revenue is $114,000, leaving a $1,200 deficit before other costs. This is a fictional arithmetic example, not a throughput forecast. A GPU-hour cannot be converted to tokens without measured workload-specific performance, utilization, replication, batching, context lengths and service objectives. Cached input is a separate category; never count it twice.",
      "law": "Align upstream capacity obligations with downstream minimum spend, reservation term, billing commencement, remedies and termination. Negotiate ramp schedules, alternative capacity, transferable reservations, minimum spend adjustments for provider failures, and permitted resale. A provider needs demand commitments or sufficient margin to carry idle resources; a buyer needs actual capacity to consume a commitment. Compare contractual cash flow separately from accounting recognition. Quantify credits on the actual affected fee base and whether they reduce true-up.",
      "reading": [
        [
          "ptubilling",
          "Compare hourly provisioned charges with reservation pricing and identify idle-capacity risk."
        ],
        [
          "ptuconcept",
          "Contrast pay-per-token and provisioned economics."
        ],
        [
          "inferencelecture",
          "Revisit throughput/latency tradeoffs; explain why peak throughput is not guaranteed billable goodput."
        ]
      ],
      "exercise": "Use the margin laboratory to stress test demand, input/output mix and upstream costs. Prepare a CFO memo identifying break-even assumptions, sensitivity to demand, three contractual mitigations and one risk that cannot be drafted away.",
      "answer": "The base revenue is $114,000 and GPU cost $115,200; add operating costs before interpreting margin. Break-even depends on token mix, not a universal token count. Seek downstream reservation fees, flexible upstream ramp or resale, and protection from upstream outages. Do not guarantee a margin or assume demand will materialize."
    },
    {
      "week": 20,
      "title": "Compute commercialization IV — order forms, credits and negotiated commitments",
      "mins": 70,
      "lecture": "A minimum spend is a floor, not automatically an advance payment. A deposit, prepaid credit, periodic installment and end-of-term shortfall are different cash-flow structures. A unified currency lets buyers shift among SKUs but introduces conversion-rate risk. Separate qualifying usage from pass-through costs, taxes, service credits, overages and refunds. Discounts may be contingent on volume or term; clawbacks can create hidden exposure. A reservation can outlast the master order unless expressly aligned.",
      "tech": "A fictional annual commitment is $240,000. A $60,000 installment is credited against qualifying usage, not added to it. With $150,000 qualifying usage and $20,000 separately invoiced pass-through charges, a $90,000 true-up is due absent other adjustments. If $15,000 SLA credit counts toward the floor without duplicating its application to invoices, the net cash due for qualifying charges is $225,000 overall, and pass-through costs remain separate. If the provider prevents $40,000 of otherwise feasible consumption, a negotiated floor reduction may change the result. Define the ledger, timing, credit application, carryforward and expiry; avoid counting a credit twice.",
      "law": "Negotiate an order form and hierarchy covering fixed unit conversion schedules, approved pass-through costs, invoice evidence, billing disputes, capacity guarantees, no double counting, shortfall relief, overage approval, model deprecation, rate-limit changes, credit treatment, refund rights, and exit. Tie customer-owned models and artifacts to export rights and underlying license restrictions; distinguish inference retention from persistent training state. Analyze whether the spend obligation is a primary payment covenant or a breach-triggered remedy under governing law. Use UCC or common-law rules only after characterization.",
      "reading": [
        [
          "ptubilling",
          "Compare billing events, reservations and deployment lifecycle."
        ],
        [
          "court",
          "Research enforceability of minimum commitments and liquidated damages under a chosen U.S. jurisdiction; record controlling authority and distinguish payment covenants."
        ]
      ],
      "exercise": "Draft a consolidated order form and billing exhibit for a fictional multi-product customer, including a commitment ledger, price and capacity change controls, no unauthorized pass-through, rate-limit protection, credit treatment, termination/refund and model export. Exchange redlines with a partner representing the provider.",
      "answer": "A workable compromise protects provider revenue when capacity is available and customer chooses not to consume, while reducing obligations when provider prevents qualifying consumption. Define what is paid versus earned, how credits reduce cash and satisfy the floor, and what happens at expiry or termination. Preserve security, confidentiality and model portability remedies independently of ordinary service credits."
    },
    {
      "week": 13,
      "title": "Anatomy of the AI ecosystem II — cloud, neocloud and service dependencies",
      "lecture": "A cloud reseller may buy capacity from another cloud or use multiple suppliers. Fixed upstream obligations can coexist with variable downstream revenue. Ancillary vendors may be essential even when they never process prompts. The same vendor may perform multiple roles under different products.",
      "tech": "Separate the request path from supporting paths: identity receives authentication metadata; a gateway routes traffic; model serving receives prompts and returns outputs; observability receives selected logs; backup systems retain copies; billing receives metering. TLS termination and configuration determine visibility.",
      "law": "Distinguish vendor, subcontractor, subprocessor and independent controller. Test supplier substitution, availability, confidentiality, geographical restrictions and incident notice against actual upstream rights. A public subprocessor list identifies potential vendors, not a particular request route.",
      "exercise": "Draw a dependency graph for a fictional AWS-hosted application calling an external model API. Identify the contracts and back-to-back promises needed for each arrow.",
      "answer": "Ask whether the application, external model API, cloud, storage and monitoring provider each receive personal data; map roles by actual processing. Demand evidence and remedies proportionate to control rather than promising unsupported guarantees.",
      "reading": [
        [
          "v4aws",
          "Identify service boundaries."
        ],
        [
          "v4sub",
          "Compare a public vendor list with a hypothetical actual data flow."
        ]
      ],
      "mins": 60,
      "requiredV4": true
    },
    {
      "week": 16,
      "title": "Follow the data I — control plane, data plane and supporting services",
      "lecture": "A data inventory is more useful than a single definition of Customer Data. Identify content, weights, identifiers, secrets, logs, billing events, traces, backups and derived artifacts. Distinguish primary processing, transient memory, storage, administrative access and onward transfers.",
      "tech": "The control plane provisions resources, manages identity and schedules workloads; the data plane carries workload traffic and performs computation. API gateways may terminate TLS; object stores hold files; GPU HBM holds working tensors; logs may contain prompts if configured poorly. A security scan may read metadata or content depending on its scope.",
      "law": "Map confidentiality, access, retention and incident obligations to each data class. A no-training promise is not zero retention, and zero retention for inference does not imply deletion of operational metadata or training checkpoints. Require explicit exception categories and purpose restrictions.",
      "exercise": "Create a data inventory and arrow-by-arrow flow diagram for an AI voice application and a managed training run. Identify where encryption terminates and where copies may persist.",
      "answer": "Include authentication, request content, model response, storage, monitoring, support and backups. Mark unknowns for diligence rather than assuming all paths are active.",
      "reading": [
        [
          "v4nist",
          "Identify access control boundaries."
        ],
        [
          "v4s3",
          "Describe storage access and lifecycle controls."
        ]
      ],
      "mins": 60,
      "requiredV4": true
    },
    {
      "week": 22,
      "title": "Follow the data II — residency, subprocessors and security",
      "lecture": "Residency is not one promise: storage, processing, remote access, support, backup and disaster recovery may be geographically distinct. A processor's suppliers can introduce privacy and IP exposure even if they receive only identifiers. A hardware supplier is not automatically a subprocessor.",
      "tech": "Build a table with data class, purpose, provider, location, access role, retention, encryption, onward transfer and deletion. Consider key management, least privilege, tenant isolation, audit logs, network controls, vulnerability management and incident escalation. Verify whether telemetry contains content.",
      "law": "GDPR Article 28 requires appropriate processor terms and authorization for subprocessors, with equivalent obligations and processor responsibility; Chapter V addresses international transfers. Apply only where relevant and separately protect nonpersonal confidential data. Negotiate notice, meaningful objection, resolution, transfer safeguards, audit evidence and proportionate termination. Security incident clocks must be supportable upstream.",
      "exercise": "Draft a residency and subprocessor rider with separate storage, processing and access rules; classify security vendors and propose incident notification and objection procedures.",
      "answer": "Require a maintained inventory and contractual flow-down, identify exceptions explicitly, avoid unsupported absolute guarantees, and distinguish applicable transfer law from a contractual US-only location restriction.",
      "reading": [
        [
          "v4gdpr",
          "Read Articles 4, 28, 32 and Chapter V."
        ],
        [
          "v4nist",
          "Identify security controls and evidence."
        ]
      ],
      "mins": 90,
      "requiredV4": true
    },
    {
      "week": 18,
      "title": "The right to leave I — model assets, ownership and portability",
      "lecture": "Ownership of inputs and outputs does not establish rights to weights, optimizer state, checkpoints, adapters, training configurations, tokenizer, code or deployment. A customer needs ownership or adequate license, actual retrieval, and legal permission to run or commercialize assets elsewhere. Base model licenses can restrict the latter.",
      "tech": "A checkpoint may include model parameters, optimizer state and scheduler state; resuming training may require compatible architecture, software versions and configuration. An adapter usually depends on a base model. Export formats, manifests, checksums, dependency versions and a successful restore test matter more than a generic download promise.",
      "law": "Define customer-created artifacts and background IP separately. Secure export rights and license continuity, disclose third-party restrictions, require reasonable assistance, verify restoration, and prohibit use of artifacts outside agreed purposes. Do not promise statutory copyright ownership of every AI output.",
      "exercise": "Draft an asset schedule for a managed training engagement, including export format, license dependencies, verification and post-termination deletion.",
      "answer": "Separate transfer of files from rights to use them; require documented dependencies and a test import. Address retained backups, exceptions required by law and deletion evidence.",
      "reading": [
        [
          "v4peft",
          "Explain why an adapter alone may not be usable."
        ]
      ],
      "mins": 60,
      "requiredV4": true
    },
    {
      "week": 9,
      "title": "The right to leave II — exit under distress and insolvency",
      "lecture": "A termination right is ineffective when access, power, storage or financing disappears before the customer can retrieve assets. Plan a technical, legal, economic and operational exit before signing. Independent backups and tested restoration reduce reliance on the insolvent counterparty.",
      "tech": "Identify storage control, independent credentials, export tooling, offsite copies and recovery objectives. Distinguish storage availability from ongoing GPU service. Plan a cutover, verify checksums and restoration, and keep alternate infrastructure ready where justified.",
      "law": "In US bankruptcy, the automatic stay and treatment of executory contracts may limit remedies; a contractual insolvency termination clause is not necessarily enforceable. Analyze 11 USC 362 and 365 with counsel. Direct lender/site agreements and independent backups may reduce exposure but do not override bankruptcy law.",
      "exercise": "Prepare an emergency exit playbook and draft an access/transition provision addressing provider default, suspension and insolvency.",
      "answer": "Specify who controls copies and credentials, continuation and transition duties, payment of undisputed charges, and lawful limits. Do not assume self-help against collateral is permissible.",
      "reading": [
        [
          "bank5",
          "Review relevant bankruptcy provisions."
        ],
        [
          "v4awscontract",
          "Compare public post-termination retrieval conditions."
        ]
      ],
      "mins": 60,
      "requiredV4": true
    },
    {
      "week": 20,
      "title": "The right to leave III — migration economics and contractual return windows",
      "lecture": "Outbound transfer may be billed per GB; storage retrieval, temporary duplication, support, replacement compute and overlap can add costs. A return window must reflect anticipated data volumes and effective transfer speed. Free egress may be conditional; verify actual terms rather than assuming it.",
      "tech": "Decimal PB = 1,000,000 GB. Transfer days = PB × 8×10^15 / (Gbps × 10^9 × efficiency × 86,400). At 10 Gbps and 70% efficiency, 5 PB takes about 66.1 days and at $0.05/GB costs $250,000 for egress alone. Add verification and cutover time.",
      "law": "Negotiate defined export rates/caps, no or reduced egress following provider breach, minimum effective throughput or equivalent transfer capacity, extensions for provider-caused delays, access despite good-faith disputes, storage-only transition, and verified deletion. EU Data Act switching rules may apply to qualifying services; check scope, timing and exceptions.",
      "exercise": "Use the migration calculator, choose a return window with contingency, and draft a transition exhibit with measurable obligations and a cost allocation.",
      "answer": "Require a verified inventory and migration plan, distinguish fees from remedies, specify access and bandwidth, and avoid automatic deletion before confirmed retrieval subject to lawful retention.",
      "reading": [
        [
          "v4awscontract",
          "Compare retrieval conditions."
        ],
        [
          "v4switch",
          "Analyze applicability of Chapter VI to the hypothetical."
        ]
      ],
      "mins": 90,
      "requiredV4": true
    },
    {
      "week": 23,
      "title": "Integrated exit and supplier-risk negotiation",
      "lecture": "A downstream promise is only as operationally credible as the upstream rights supporting it. A customer may have a valid breach claim while being unable to migrate, or a privacy promise that conflicts with third-party logging. Model the complete failure chain.",
      "tech": "Create a dependency matrix with data classes, supplier, region, control, service commitment, evidence, recovery and alternative capacity. Model simultaneous failure and migration bottlenecks.",
      "law": "Align order form, MSA, SLA, DPA, security and transition schedules; preserve remedies and precedence. Negotiate from both sides: control-based exclusions, reasonable costs, evidence and escalation. Identify legal duties that cannot simply be contracted away.",
      "exercise": "Produce a cross-contract matrix and negotiate a complete exit and security rider. Present remaining risks to a fictional board.",
      "answer": "Check upstream scope, credits, incident notices, data rights, portability, capacity, payment and termination. Distinguish contractual rights from technical feasibility and actual recoverability.",
      "reading": [
        [
          "v4gdpr",
          "Check applicable processor and transfer obligations."
        ],
        [
          "v4switch",
          "Consider switching duties where applicable."
        ]
      ],
      "mins": 60,
      "requiredV4": true
    }
  ],
  "cases": [
    {
      "id": "colo-thermal",
      "week": 5,
      "title": "The energized hall that cannot run its racks",
      "facts": "A fictional operator commits 9 MW at the facility meter. The tenant needs 7.5 MW of IT load at assumed PUE 1.3. It has 60 racks requiring 100 kW each plus 1.5 MW of other IT load. The hall passes an idle test, but coolant temperature rises during simultaneous operation. The order starts fees at energization; the SLA measures only loss of electrical supply.",
      "tasks": [
        "Calculate usable IT load and shortfall.",
        "Identify missing commissioning and environmental criteria.",
        "Redraft acceptance, SLA and payment provisions.",
        "Negotiate an operator fallback for emergency maintenance."
      ],
      "guide": "9/1.3 = 6.923 MW IT; shortfall about 0.577 MW. Rack load is 6 MW plus 1.5 MW other IT. Require concurrent-load commissioning and measured thermal envelope; energization is not acceptance. Define attribution, fee abatement, restoration, chronic failure and longstop. Operator can have limited emergency rights with notice and mitigation.",
      "clause": "Illustrative clause: Fees for a phase commence only after the parties complete the agreed concurrent-load acceptance tests and the phase can continuously deliver the contracted usable IT capacity within the environmental envelope in Schedule A. An electrical supply event or attributable thermal excursion that materially reduces usable capacity constitutes an availability event under Schedule B. Test parameters and remedies must be agreed before execution.",
      "role": "Tenant: protect usable capacity and downstream launch. Operator: avoid responsibility for tenant equipment outside the approved operating envelope; seek evidence-based causation.",
      "points": [
        "Power math (20)",
        "Technical boundary and commissioning (25)",
        "Drafting and remedies (35)",
        "Negotiation (20)"
      ]
    },
    {
      "id": "colo-lender",
      "week": 5,
      "title": "Locked out of the data hall",
      "facts": "A fictional tenant owns some servers and leases others. Its operator leases the building from a landlord; the tenant misses a hosting invoice. The operator claims a lien on all equipment and blocks access. A secured lender threatens enforcement. A downstream compute customer needs uninterrupted service.",
      "tasks": [
        "Draw the ownership and contractual chain.",
        "Identify applicable lien, priority, lease and bankruptcy questions.",
        "Draft a collateral access/non-disturbance term sheet.",
        "Explain which promises need direct signatures."
      ],
      "guide": "Distinguish title, contractual lien, statutory lien, security interest and physical control. Verify jurisdiction, perfection, superior property rights and any stay. Seek direct waiver/access and notice/cure with operator, relevant landlord and lender; negotiate payment for ongoing occupancy, safe removal, and continued service or migration. No assumed automatic priority.",
      "clause": "Illustrative clause: Subject to applicable law, Operator will not assert a consensual lien over identified third-party-owned equipment and will provide the equipment owner and its secured party advance written notice of any proposed access restriction. The parties will execute a separate collateral access agreement specifying cure, continued occupancy fees and safe removal procedures. This provision does not purport to bind non-signatories.",
      "role": "Operator: protect unpaid fees and safety. Lender: preserve collateral. Tenant: preserve continuity and access.",
      "points": [
        "Party map (20)",
        "Legal research (30)",
        "Direct agreement (30)",
        "Commercial tradeoffs (20)"
      ]
    },
    {
      "id": "metal-control",
      "week": 10,
      "title": "Root access is not hardware control",
      "facts": "A fictional provider supplies 32 dedicated eight-GPU servers. Customer controls OS and containers. Provider retains BMC and fabric. A firmware update causes resets; customer driver logs show errors. Provider invokes a broad software exclusion and refuses credits. Several failed nodes contain local data.",
      "tasks": [
        "Build a responsibility matrix.",
        "Identify causal evidence and incident timeline.",
        "Draft maintenance, restoration and sanitization obligations.",
        "Explain the difference between dedicated access and ownership."
      ],
      "guide": "Investigate change history, firmware/driver compatibility, BMC and fabric telemetry, affected jobs and test results. Root access does not shift provider-controlled firmware risk. Require causation-based exclusion, repair/replacement, revalidation, data handling and reporting. Clarify backup and local disk loss.",
      "clause": "Illustrative clause: Each party is responsible for components assigned to it in the Responsibility Schedule. An exclusion applies only to the extent the claimed failure was caused by the other party’s act or omission. Following provider-controlled changes or repairs, Provider shall validate affected infrastructure against the agreed restoration criteria before declaring service restored.",
      "role": "Provider: retain emergency change rights. Customer: require predictable change windows, evidence and rollback.",
      "points": [
        "Control matrix (25)",
        "Causation (25)",
        "Drafting (30)",
        "Negotiation (20)"
      ]
    },
    {
      "id": "acceptance",
      "week": 11,
      "title": "Thirty healthy nodes, no usable training cluster",
      "facts": "A fictional buyer orders 48 nodes in three 16-node lots for a workload requiring 32 nodes on one fabric. The first two lots pass single-node diagnostics but fail cross-lot collective testing. Provider certifies delivery and invoices both lots. The third lot is late.",
      "tasks": [
        "Distinguish node health from cluster acceptance.",
        "Specify test scope, evidence and clock.",
        "Draft a partial-acceptance and billing rule.",
        "Identify remedies for delayed or failed lots."
      ],
      "guide": "The first 32 nodes are not operationally accepted for the stated workload absent cross-lot fabric validation. Use an agreed minimum block, topology and all-participant test, test access and results, cure/retest, no deemed acceptance by testing, and outside date/refund. Later independent blocks may be separately accepted if usable.",
      "clause": "Illustrative clause: Acceptance of the initial operational block requires all nodes and common fabric/storage components specified in the Test Plan to satisfy the agreed criteria concurrently. Individual node diagnostics do not constitute block acceptance. Test access is not production acceptance. Fees for a block accrue only upon its acceptance under this section.",
      "role": "Buyer: insist on workload-relevant block. Provider: avoid delay in billing independent capacity that the buyer actually accepts.",
      "points": [
        "Test design (30)",
        "Acceptance mechanics (30)",
        "Remedies (25)",
        "Negotiation (15)"
      ]
    },
    {
      "id": "availability",
      "week": 12,
      "title": "A perfect-looking SLA with a broken job",
      "facts": "A fictional 80-node cluster loses two nodes for 36 hours in a 720-hour month. A tightly coupled workload cannot run during that interval. SLA A averages node-hours; SLA B measures time the required full block is usable. Monthly fees are $900,000; assume no exclusions and a 99.5% target.",
      "tasks": [
        "Calculate both availability results.",
        "Explain whether each meets the target.",
        "Draft a dual metric with evidence and restoration.",
        "Explain how credits differ from wasted job costs."
      ],
      "guide": "Aggregate availability = 1 - 72/(80×720) = 99.875%; full-block = 1 - 36/720 = 95%. SLA A meets target, B fails. Define operational block, measurement period, exclusions, overlapping incidents, telemetry, revalidation, fee abatement and chronic failure. Credits are not necessarily full damages or a refund.",
      "clause": "Illustrative clause: Provider shall report both aggregate node-hour availability and availability of each agreed operational block. A block is available only when the minimum required nodes and common dependencies meet the Working Infrastructure Standard. Overlapping downtime is counted once for each affected metric. The credit schedule specifies how overlapping remedies interact.",
      "role": "Provider: avoid duplicative recovery and customer-workload guarantees. Buyer: require meaningful block-level availability.",
      "points": [
        "Math (25)",
        "Metric design (30)",
        "Remedy design (30)",
        "Negotiation (15)"
      ]
    },
    {
      "id": "deposit",
      "week": 14,
      "title": "The deposit that becomes an unsecured claim",
      "facts": "A fictional purchaser prepays $12 million for capacity due in nine months. Provider may extend delivery for supplier issues, pass through cost increases and keep deposits committed to vendors. A customer of the purchaser expects a fixed launch date. Provider offers credits only against future invoices.",
      "tasks": [
        "Calculate cash exposure before delivery.",
        "Identify gaps among delay, non-delivery, refund and insolvency.",
        "Draft milestone funding, bridge capacity and refund protections.",
        "Propose a financeable fallback."
      ],
      "guide": "Initial gross cash exposure is $12m before recoveries. A future invoice credit is not cash and a refund right may be unsecured. Use objective milestones, escrow/guarantee/LC where feasible, bounded extensions, independent outside date, bridge or cover mechanism, refund without vendor recovery condition, price change evidence and exit. Preserve lender and insolvency analysis.",
      "clause": "Illustrative clause: Each deposit installment is payable only upon receipt of the evidence specified for that milestone. If the applicable outside date passes without acceptance, Customer may terminate the affected capacity and receive the unearned deposit attributable to it within the agreed refund period, without conditioning payment on recovery from suppliers. Credit support and exceptions are specified separately.",
      "role": "Provider: needs cash for procurement and predictable revenue. Buyer: needs recoverability and launch protection.",
      "points": [
        "Cash exposure (20)",
        "Risk interactions (30)",
        "Drafting (30)",
        "Fallback (20)"
      ]
    },
    {
      "id": "resale",
      "week": 20,
      "title": "The reseller with a stranded commitment",
      "facts": "A fictional inference reseller buys dedicated endpoint capacity for 18 months, but upstream terms allow only internal use unless a partner addendum is signed. Downstream demand is variable. Upstream can suspend all accounts for one end-user violation and change list pricing. The reseller has promised fixed prices and continuous service.",
      "tasks": [
        "Map upstream/downstream rights and obligations.",
        "Distinguish resale permission from direct end-user access.",
        "Draft pricing, suspension and deal-registration protections.",
        "Identify screening and end-use flow-downs."
      ],
      "guide": "Secure express permitted resale and access before commitment, define approval and registration, protect nonpublic opportunities without overbroad exclusivity, align price changes and downstream commitments, scope suspension to affected users, screen and document required trade compliance, allocate nonpayment and unused capacity. No assumption of legal permission from contract alone.",
      "clause": "Illustrative clause: Provider authorizes Reseller to make the contracted services available to its approved end customers through Reseller’s platform, subject to the agreed screening and use restrictions. Any suspension shall be limited to affected accounts or workloads where reasonably practicable and lawful. Changes to committed wholesale rates require a signed amendment.",
      "role": "Reseller: prevent stranded capacity and circumvention. Supplier: preserve compliance, credit and operational controls.",
      "points": [
        "Rights map (25)",
        "Economics (20)",
        "Drafting (35)",
        "Compliance (20)"
      ]
    },
    {
      "id": "inference",
      "week": 19,
      "title": "Faster tokens, worse answers",
      "facts": "A fictional consultant promises optimization advice for a managed inference endpoint. A new configuration doubles aggregate throughput but increases p95 time to first token and reduces accuracy on a customer evaluation set. The proposed POC converts automatically into a year-long retainer.",
      "tasks": [
        "Define baseline, workload and quality measures.",
        "Distinguish advisory effort from guaranteed outcomes.",
        "Draft POC deliverables, acceptance and conversion.",
        "Allocate work product, background IP and open-source rights."
      ],
      "guide": "Measure TTFT, inter-token latency, throughput and goodput with model, token lengths, concurrency, warm/cold and quality constraints. Require reproducible results, written deliverables and opt-in to production. Allocate customer-specific scripts/configurations and necessary background license; protect confidential information in open-source contributions.",
      "clause": "Illustrative clause: Consultant shall deliver a reproducible benchmark report comparing the agreed baseline and proposed configuration using the workload and quality criteria in Exhibit A. No performance outcome is guaranteed except as expressly stated. The POC expires unless the parties execute a separate production SOW.",
      "role": "Customer: measurable value and control of work product. Consultant: reasonable effort, access dependencies and retained general know-how.",
      "points": [
        "Metrics (30)",
        "SOW and conversion (30)",
        "IP/data (25)",
        "Negotiation (15)"
      ]
    },
    {
      "id": "zdr",
      "week": 22,
      "title": "The zero-retention promise with persistent traces",
      "facts": "A fictional training platform uses customer-owned object storage, temporary local staging, control-plane metrics and a third-party debugging model. Its sales deck promises zero retention of all customer data. Debug traces contain source code; cluster labels include customer names. The vendor’s DPA permits product improvement using derived data.",
      "tasks": [
        "Draw a data-flow and retention inventory.",
        "Distinguish customer-directed storage, transient processing, telemetry and content.",
        "Draft no-training and retention obligations with exceptions.",
        "Identify evidence and remedies."
      ],
      "guide": "Map each category and fourth-party path, verify ZDR-eligible endpoints/settings, prohibit content in logs, distinguish content-derived data from content-free operational metrics, define temporary retention and deletion, protect customer-identifying labels, flow down restrictions, verify backups and incident obligations. Avoid an unsupported absolute claim.",
      "clause": "Illustrative clause: Provider may process Customer Content solely to perform the services and shall not use it or content-derived data for model training or unrelated improvement. Customer-directed storage and temporary processing copies are governed by the category-specific retention schedule. Operational telemetry must exclude content except as expressly authorized. Provider shall verify agreed third-party retention settings and deletion controls.",
      "role": "Customer: no unapproved retention or training. Provider: preserve narrowly scoped operational telemetry and necessary processing.",
      "points": [
        "Data flow (30)",
        "Technical feasibility (20)",
        "Drafting (35)",
        "Remedies (15)"
      ]
    },
    {
      "id": "agent",
      "week": 21,
      "title": "The agent that booked without confirmation",
      "facts": "A fictional agent integrates a travel API. It is permitted to search and book, but the user sees a different total price from the final API request. The agent submits the booking without renewed confirmation, then uses browser automation when the API fails. The supplier denies responsibility.",
      "tasks": [
        "Identify authority, consumer and contractual issues.",
        "Design confirmation and audit controls.",
        "Draft API failure and permitted-method rules.",
        "Allocate errors, refunds and downstream responsibility."
      ],
      "guide": "Define user authorization, price and material terms display, confirmation record, idempotency and error handling, API-only restrictions and fallback permission. Distinguish agent operator, supplier and user responsibility; consider applicable consumer and agency law. Require escalation and reconciliation, not blind retry.",
      "clause": "Illustrative clause: Before submitting a transaction, Partner shall obtain affirmative user confirmation of the final material terms, including total price and cancellation conditions. A material change requires renewed confirmation. Partner shall retain an appropriate audit record and use only authorized integration methods; failed or uncertain transactions must be reconciled before retry.",
      "role": "Agent operator: preserve flexibility and avoid supplier-caused liability. API supplier: prevent unauthorized bookings and nonapproved access.",
      "points": [
        "Authority (25)",
        "Technical controls (30)",
        "Drafting (30)",
        "Allocation (15)"
      ]
    },
    {
      "id": "vertical",
      "week": 23,
      "title": "The upstream contract does not cover the downstream promise",
      "facts": "A fictional aggregator buys reserved GPU capacity from two suppliers. Supplier A allows relocation and excludes upstream outages; Supplier B prohibits resale. The aggregator sells a fixed-region service with a stringent block SLA and no-training promise. One supplier is financed and its lender may enforce collateral.",
      "tasks": [
        "Construct a vertical risk matrix across parties.",
        "Identify five unbacked downstream promises.",
        "Draft upstream and downstream fixes.",
        "Prepare a client escalation memo with quantified assumptions."
      ],
      "guide": "Align resale, region, operational block, availability exclusions, data use and financing continuity. A pass-through remedy may be smaller than downstream exposure. Obtain direct lender protections where possible, qualify downstream promises or secure alternative capacity, and document residual risk. Do not imply a supplier is bound by a downstream contract.",
      "clause": "Illustrative clause: Provider shall maintain sufficient contractual rights and arrangements to deliver the services throughout the committed term and shall notify Customer of material threats to those rights. Substitution is permitted only within the agreed region and performance envelope. Provider remains responsible for its obligations notwithstanding use of subcontractors, subject to expressly agreed causation-based exclusions.",
      "role": "Aggregator: retain fleet flexibility and bankability. End customer: enforce usable service and continuity.",
      "points": [
        "Risk map (30)",
        "Gap analysis (25)",
        "Drafting (30)",
        "Escalation (15)"
      ]
    },
    {
      "week": 19,
      "id": "commercial-ptu",
      "title": "The throughput unit that shrank",
      "facts": "Fictional provider sells 20 capacity units at 10,000 normalized TPM each. Midterm it changes the mapping to 7,500 without changing the unit price. Customer has 175,000 normalized TPM of eligible demand and must buy in increments of 5. Uptime remains 100%.",
      "tasks": [
        "Calculate old/new capacity, percentage degradation and units required for demand.",
        "Identify whether fixed price alone prevents the change.",
        "Draft a capacity schedule, measurement exhibit and adverse-change remedy."
      ],
      "role": "Provider needs to migrate to a new serving engine; customer needs stable throughput and latency.",
      "guide": "Capacity drops from 200,000 to 150,000 TPM (25%); demand requires ceil(175,000/7,500/5) × 5 = 25 units. A fixed price does not alone fix capacity. Check incorporated terms and precedence. Preserve objective equivalence, evidence, migration and fee/exit rights.",
      "clause": "Provider may change implementation without consent only if the contracted workload envelope, normalized throughput, latency, security and compatibility are not materially degraded. If an adverse change is not cured within the agreed period, Customer may elect equivalent capacity at no added charge or terminate the affected reservation with a refund of unearned fees.",
      "points": [
        "Technical and numerical analysis — 25",
        "Legal issue spotting and governing terms — 25",
        "Drafting precision and remedy design — 25",
        "Commercial judgment and negotiation fallback — 25"
      ]
    },
    {
      "week": 20,
      "id": "commercial-margin",
      "title": "Buying GPU-hours, selling tokens",
      "facts": "A fictional inference company reserves 64 GPUs for 720 hours at $2.50/hour. It spends $12,000 on other fixed monthly costs. It sells 40 billion uncached input tokens at $1.20/million, 20 billion cached input at $0.30/million and 12 billion output at $5/million. Demand may fall 30% across all categories.",
      "tasks": [
        "Calculate base and downside contribution.",
        "Identify assumptions needed to convert capacity into billable goodput.",
        "Negotiate upstream flexibility and downstream demand commitments without promising unsupported performance."
      ],
      "role": "CFO wants predictable revenue; customer wants pay-as-you-go. Infrastructure supplier requires capital recovery.",
      "guide": "Base revenue $114,000, cost $127,200, deficit $13,200. At 70% demand revenue $79,800, deficit $47,400. No throughput feasibility is assumed. Negotiate phased reservations, resale, availability-linked abatement and downstream committed capacity or minimum spend.",
      "clause": "Minimum charges accrue only for contracted capacity made available in accordance with the agreed readiness and service requirements. Parties may agree a phased ramp and a documented resale credit for released capacity, without double recovery.",
      "points": [
        "Technical and numerical analysis — 25",
        "Legal issue spotting and governing terms — 25",
        "Drafting precision and remedy design — 25",
        "Commercial judgment and negotiation fallback — 25"
      ]
    },
    {
      "week": 20,
      "id": "commercial-shortfall",
      "title": "The customer who cannot consume its commitment",
      "facts": "A fictional buyer commits $240,000 for a year across training and inference. Qualifying usage is $150,000, including $60,000 covered by an installment. Separately approved pass-through fees are $20,000. Provider imposes new rate limits that prevent $40,000 of otherwise demonstrable qualifying consumption. The contract is silent on relief.",
      "tasks": [
        "Compute shortfall and total cash obligation before relief.",
        "Assess whether provider-caused constraints support breach or relief under the actual agreement and governing law.",
        "Draft a revised commitment and evidence ledger."
      ],
      "role": "Provider needs bankable spend; customer refuses to pay for inaccessible services.",
      "guide": "Without relief, shortfall is $90,000 and total $260,000 including pass-through. With a $40,000 floor reduction, shortfall is $50,000 and total $220,000. Do not add the $60,000 installment again. Existing entitlement to relief depends on contract and law; negotiate explicit causation and evidence.",
      "clause": "The minimum commitment shall be reduced by qualifying consumption demonstrably prevented by Provider’s failure to make contracted capacity available, without duplication of other adjustments. Approved pass-through charges do not satisfy the minimum. Each invoice shall reconcile usage, installments, credits and remaining commitment.",
      "points": [
        "Technical and numerical analysis — 25",
        "Legal issue spotting and governing terms — 25",
        "Drafting precision and remedy design — 25",
        "Commercial judgment and negotiation fallback — 25"
      ]
    },
    {
      "week": 20,
      "id": "commercial-exit",
      "title": "The model that cannot leave",
      "facts": "A fictional enterprise trains adapters and checkpoints on a managed platform using a licensed third-party base model. Its annual spend term ends while a reserved inference deployment has three months remaining. The provider offers an API export but no weights, and plans to delete training artifacts in seven days.",
      "tasks": [
        "Distinguish ownership, license, possession and export rights.",
        "Identify conflicting reservation and order terms and remaining fees.",
        "Draft a transition schedule and deletion verification, including third-party license limitations."
      ],
      "role": "Provider must protect its own technology and third-party licenses; customer needs deployable artifacts.",
      "guide": "Ownership language alone does not provide practical portability. Identify artifacts, formats, dependencies, base license, credentials, storage and transfer costs. Align reservation end dates and transition billing; define retention exceptions and deletion certification.",
      "clause": "Subject to disclosed third-party license restrictions, Provider shall make Customer-owned weights, adapters, checkpoints and associated configuration available in agreed interoperable formats during the term and a defined transition period, provide reasonable migration support, and delete remaining copies on the agreed schedule, subject to documented legal retention obligations.",
      "points": [
        "Technical and numerical analysis — 25",
        "Legal issue spotting and governing terms — 25",
        "Drafting precision and remedy design — 25",
        "Commercial judgment and negotiation fallback — 25"
      ]
    },
    {
      "week": 13,
      "id": "v4-aws-deps",
      "title": "The company that runs on AWS",
      "facts": "A fictional app runs its API on a hyperscaler, calls a separate model API, stores files in object storage and sends traces to a monitoring vendor.",
      "tasks": [
        "Map request and support paths",
        "classify contracts",
        "identify data exposure."
      ],
      "guide": "Hosting does not establish the model path. Trace each service and verify configurations.",
      "clause": "Provider shall disclose material service dependencies and processing activities relevant to agreed obligations.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 22,
      "id": "v4-fourth-party",
      "title": "The invisible fourth party",
      "facts": "A processor's model supplier engages another hosting service without telling the customer; the customer requires regional processing.",
      "tasks": [
        "Identify roles and missing diligence",
        "draft notice and flow-down",
        "negotiate objection."
      ],
      "guide": "Verify actual processing, applicable transfer law, authorization and remedies. A list alone does not prove routing.",
      "clause": "Provider shall maintain a current inventory of authorized subprocessors and impose applicable equivalent data protection obligations.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 16,
      "id": "v4-prompt-logs",
      "title": "Your prompts are in the logs",
      "facts": "A fictional API promises no retention of prompts, but an error handler writes request bodies into a debugging service.",
      "tasks": [
        "Trace logs",
        "distinguish ZDR from no-training",
        "propose remediation and evidence."
      ],
      "guide": "Minimize logged fields, disable content capture, investigate access and retention, reconcile exceptions and incident duties.",
      "clause": "Operational telemetry shall exclude request content except for expressly approved, documented exceptions with defined retention.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 22,
      "id": "v4-remote-access",
      "title": "Stored in America, accessed abroad",
      "facts": "Files are stored in the US but a foreign support team can view them remotely and backups replicate elsewhere.",
      "tasks": [
        "Identify storage, access and processing restrictions",
        "assess transfers",
        "draft a regional schedule."
      ],
      "guide": "Specify each activity, verify transfer rules and exceptions, and require authorization for material changes.",
      "clause": "The location schedule shall separately specify storage, processing, backup and authorized remote-access locations.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 18,
      "id": "v4-model-exit",
      "title": "The model that cannot leave",
      "facts": "A fictional customer receives adapters but not the base model license, optimizer state or tokenizer after managed training.",
      "tasks": [
        "Inventory assets",
        "identify license dependencies",
        "draft export and restore test."
      ],
      "guide": "Ownership alone is insufficient. Require necessary rights or disclosed limitations, documented artifacts and successful import.",
      "clause": "Provider shall deliver agreed customer artifacts with dependency manifest and documented export formats, subject to disclosed license terms.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 20,
      "id": "v4-exit-fee",
      "title": "The million-dollar exit fee",
      "facts": "A fictional provider charges $0.08/GB for 12 PB; the customer terminates for breach.",
      "tasks": [
        "Calculate $960,000 egress",
        "identify additional costs",
        "negotiate cap and breach waiver."
      ],
      "guide": "Separate egress, retrieval, overlap and support; negotiate fee allocation and ensure adequate transfer throughput.",
      "clause": "For termination due to uncured provider breach, agreed export fees shall be waived, subject to specified reasonable transition scope.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 20,
      "id": "v4-deleted-transfer",
      "title": "Deleted before the transfer finished",
      "facts": "A customer has 3 PB, 5 Gbps at 60% effective utilization and a 30-day retrieval window.",
      "tasks": [
        "Calculate required time",
        "draft extension, storage-only access and deletion verification."
      ],
      "guide": "Approximately 92.6 days before verification; require longer window or more capacity and contingency.",
      "clause": "Provider shall extend the retrieval period for delays attributable to provider and shall not delete agreed export assets before completion of the agreed verification process, subject to law.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    },
    {
      "week": 9,
      "id": "v4-failed-overnight",
      "title": "The provider that failed overnight",
      "facts": "A fictional GPU provider loses site access after a financing dispute; the customer has no independent checkpoints.",
      "tasks": [
        "Identify parties, bankruptcy risks, emergency backups and direct rights",
        "negotiate protections."
      ],
      "guide": "Independent backups and restoration tests reduce dependence; direct agreements may help but cannot override insolvency law.",
      "clause": "Customer may maintain independent encrypted copies of agreed artifacts and periodically test restoration without additional provider approval.",
      "role": "Customer: demand verifiable continuity and remedies. Provider: propose control-based obligations, reasonable costs and documented exceptions.",
      "points": [
        "Technical and numerical accuracy (25)",
        "Legal issue spotting (25)",
        "Drafting (30)",
        "Negotiation and evidence (20)"
      ]
    }
  ],
  "advancedQuizzes": {
    "1": [
      {
        "q": "Does buying a GPU automatically give the OEM access to workloads?",
        "options": [
          "Yes",
          "No; actual access and services matter",
          "Only if expensive"
        ],
        "correct": 1,
        "explanation": "No; actual access and services matter. Explain the controlling facts and contract provisions."
      },
      {
        "q": "Which contract covers facility power and cooling?",
        "options": [
          "Model license",
          "Typically colocation or facility agreement",
          "Token invoice"
        ],
        "correct": 1,
        "explanation": "Typically colocation or facility agreement. Explain the controlling facts and contract provisions."
      }
    ],
    "5": [
      {
        "q": "A facility has 12 MW available at the utility boundary and PUE 1.2. Under that simplifying assumption, what is the IT load?",
        "options": [
          "14.4 MW",
          "10 MW",
          "12 MW"
        ],
        "correct": 1,
        "explanation": "12 / 1.2 = 10 MW. Confirm actual capacity and measurement boundaries."
      },
      {
        "q": "A 90 kW rack draws 60 kW for 500 hours. Metering is at IT load, assumed PUE 1.25, rate $0.10/kWh. What is the illustrative energy charge before other fees?",
        "options": [
          "$3,750",
          "$3,000",
          "$4,500"
        ],
        "correct": 0,
        "explanation": "60 × 500 × 1.25 × 0.10 = $3,750; do not apply PUE again if already included."
      },
      {
        "q": "A Tier-certified site delivers power but coolant excursions throttle GPUs. Which obligation is most directly missing from a power-only SLA?",
        "options": [
          "A model accuracy warranty",
          "A guarantee that every customer job completes",
          "A measured thermal envelope and attributable degradation remedy"
        ],
        "correct": 2,
        "explanation": "Electrical availability does not establish thermal capacity or workload usability."
      },
      {
        "q": "The operator is a tenant and its superior landlord can terminate the lease. Which is strongest for continuity?",
        "options": [
          "A direct non-disturbance agreement with the relevant superior interest holder, subject to law",
          "A tenant-only promise that the landlord will never terminate",
          "A higher service credit"
        ],
        "correct": 0,
        "explanation": "A bilateral promise cannot by itself bind a non-signatory landlord."
      },
      {
        "q": "Two rack power feeds share one upstream switchgear component. What should counsel ask?",
        "options": [
          "Nothing; two feeds establish 2N",
          "Whether shared failure domains undermine the contracted redundancy",
          "Whether GPU memory is encrypted"
        ],
        "correct": 1,
        "explanation": "Redundancy must be verified across the relevant paths, not inferred from feed count."
      },
      {
        "q": "Which event should ordinarily start committed fees for a high-density hall?",
        "options": [
          "Delivery of an invoice",
          "The date a utility energizes the site regardless of fit-out",
          "The contractually defined readiness/acceptance event after agreed usable-capacity tests"
        ],
        "correct": 2,
        "explanation": "Readiness should be tied to the agreed service, not merely electrical energization."
      }
    ],
    "9": [
      {
        "q": "Does a bilateral contract bind an unrelated lender?",
        "options": [
          "Always",
          "Not automatically",
          "Only when prepaid"
        ],
        "correct": 1,
        "explanation": "Not automatically. Explain the controlling facts and contract provisions."
      },
      {
        "q": "Best operational preparation for provider failure?",
        "options": [
          "Rely solely on refund",
          "Independent backups and tested restoration",
          "Delete copies"
        ],
        "correct": 1,
        "explanation": "Independent backups and tested restoration. Explain the controlling facts and contract provisions."
      }
    ],
    "10": [
      {
        "q": "The customer has OS root access, provider controls BMC and firmware. Who should investigate a BMC compromise?",
        "options": [
          "Customer alone",
          "Provider for its management plane, with customer cooperation",
          "No one until a court determines liability"
        ],
        "correct": 1,
        "explanation": "Control and the responsibility matrix determine the initial investigation."
      },
      {
        "q": "A 20-node cluster has 8 GPUs per node. At $3/GPU-hour and 720 hours, what is the full reserved monthly fee?",
        "options": [
          "$345,600",
          "$43,200",
          "$480,000"
        ],
        "correct": 0,
        "explanation": "20 × 8 × 3 × 720 = $345,600."
      },
      {
        "q": "All GPUs pass local diagnostics, but a distributed all-reduce test fails. What is the strongest conclusion?",
        "options": [
          "The cluster necessarily satisfies acceptance",
          "The customer necessarily caused the failure",
          "Local health does not establish contracted inter-node performance"
        ],
        "correct": 2,
        "explanation": "Test scope, topology and common dependencies must be verified."
      },
      {
        "q": "A replacement GPU has greater peak FLOPS but less memory and weaker interconnect. What is the appropriate substitution test?",
        "options": [
          "Peak FLOPS alone",
          "Agreed workload-relevant memory, topology, performance and compatibility criteria",
          "Price alone"
        ],
        "correct": 1,
        "explanation": "Hardware equivalence depends on the actual service and workload."
      },
      {
        "q": "A provider acknowledges a ticket and reboots the failed node. What should stop the downtime clock?",
        "options": [
          "Validated restoration under the agreed working-node standard",
          "Ticket acknowledgement",
          "The reboot command"
        ],
        "correct": 0,
        "explanation": "Response and restoration are different events."
      },
      {
        "q": "A failed drive is replaced. Which is the strongest data protection obligation?",
        "options": [
          "Reboot the server",
          "Assume the OEM destroys all data",
          "Apply the agreed media-appropriate sanitization or destruction procedure and retain verification evidence"
        ],
        "correct": 2,
        "explanation": "Replacement does not establish secure deletion; allocate custody and verification."
      }
    ],
    "13": [
      {
        "q": "Does a public subprocessor list prove a particular request uses every vendor?",
        "options": [
          "Yes",
          "No; verify configuration and actual processing",
          "Only for cloud vendors"
        ],
        "correct": 1,
        "explanation": "No; verify configuration and actual processing. Explain the controlling facts and contract provisions."
      },
      {
        "q": "A supplier has no personal data but accesses model weights. What matters?",
        "options": [
          "No contract risk",
          "Confidentiality and IP obligations may still apply",
          "GDPR always applies"
        ],
        "correct": 1,
        "explanation": "Confidentiality and IP obligations may still apply. Explain the controlling facts and contract provisions."
      }
    ],
    "16": [
      {
        "q": "Where might prompts persist despite an inference no-retention promise?",
        "options": [
          "Only GPU arithmetic",
          "Misconfigured logs or traces",
          "Nowhere"
        ],
        "correct": 1,
        "explanation": "Misconfigured logs or traces. Explain the controlling facts and contract provisions."
      },
      {
        "q": "Which plane provisions resources and manages identities?",
        "options": [
          "Data plane only",
          "Control plane",
          "Power grid"
        ],
        "correct": 1,
        "explanation": "Control plane. Explain the controlling facts and contract provisions."
      }
    ],
    "18": [
      {
        "q": "An adapter export without base model access is necessarily portable?",
        "options": [
          "Yes",
          "No",
          "Only if compressed"
        ],
        "correct": 1,
        "explanation": "No. Explain the controlling facts and contract provisions."
      },
      {
        "q": "What verifies practical portability?",
        "options": [
          "Ownership label alone",
          "Documented dependencies and a successful restore test",
          "Invoice receipt"
        ],
        "correct": 1,
        "explanation": "Documented dependencies and a successful restore test. Explain the controlling facts and contract provisions."
      }
    ],
    "19": [
      {
        "q": "A quota of 300,000 TPM is advertised. What is necessarily guaranteed?",
        "options": [
          "300,000 successful tokens each minute",
          "Nothing about sustained throughput without an express commitment",
          "A dedicated physical cluster"
        ],
        "correct": 1,
        "explanation": "Quota is an admission or allocation limit, not necessarily guaranteed processing throughput."
      },
      {
        "q": "90k uncached input, 30k cached input at weight 0.2, 20k output at weight 3. Normalized TPM?",
        "options": [
          "156,000",
          "140,000",
          "200,000"
        ],
        "correct": 0,
        "explanation": "90,000 + 6,000 + 60,000 = 156,000."
      },
      {
        "q": "At 12k normalized TPM/unit, minimum 8 and increments of 4, how many units for 156k?",
        "options": [
          "13",
          "12",
          "16"
        ],
        "correct": 2,
        "explanation": "Round 13 up to a permitted multiple of 4."
      },
      {
        "q": "Which metric best protects against slow decode speeds?",
        "options": [
          "p99 tokens/sec alone",
          "p5 tokens/sec with a defined minimum",
          "Average GPU utilization"
        ],
        "correct": 1,
        "explanation": "Lower-tail speed measures slower responses; high-tail time measures slower durations."
      },
      {
        "q": "What does a dedicated endpoint necessarily prove?",
        "options": [
          "No shared infrastructure",
          "No persistent data",
          "Neither; verify architecture and terms"
        ],
        "correct": 2,
        "explanation": "Endpoint dedication does not itself establish physical isolation or retention."
      },
      {
        "q": "A provider drops timed-out requests from all SLA samples. What is the best fix?",
        "options": [
          "Define eligible requests and error/timeout treatment plus goodput",
          "Ignore timeouts",
          "Count all out-of-envelope requests as failures"
        ],
        "correct": 0,
        "explanation": "Avoid survivorship bias while respecting the agreed workload envelope."
      }
    ],
    "20": [
      {
        "q": "64 GPUs × 720 hours × $2.50 costs?",
        "options": [
          "$115,200",
          "$11,520",
          "$160,000"
        ],
        "correct": 0,
        "explanation": "Multiply reserved resources, hours and rate."
      },
      {
        "q": "Revenue $114k, GPU cost $115.2k, other cost $12k. Contribution?",
        "options": [
          "$13,200 profit",
          "$13,200 deficit",
          "$1,200 profit"
        ],
        "correct": 1,
        "explanation": "114,000 − 115,200 − 12,000 = −13,200."
      },
      {
        "q": "$240k floor, $150k qualifying usage including a $60k installment. Shortfall?",
        "options": [
          "$30k",
          "$150k",
          "$90k"
        ],
        "correct": 2,
        "explanation": "The installment is already included in usage; do not double count."
      },
      {
        "q": "Which term protects against unchanged unit price but reduced capacity?",
        "options": [
          "Fixed conversion and performance schedule",
          "Payment deadline",
          "Logo approval"
        ],
        "correct": 0,
        "explanation": "Economic value depends on the capacity represented by the unit."
      },
      {
        "q": "Provider causes $40k of prevented qualifying use. Is floor reduction automatic?",
        "options": [
          "Yes, always",
          "No; depends on contract and law",
          "No, never"
        ],
        "correct": 1,
        "explanation": "Negotiate express relief and evidence; existing rights depend on terms and governing law."
      },
      {
        "q": "A buyer owns its model weights. What else matters at exit?",
        "options": [
          "Only ownership",
          "Only API uptime",
          "Export formats, access, license dependencies and transition"
        ],
        "correct": 2,
        "explanation": "Practical portability requires rights and operational delivery."
      },
      {
        "q": "5 PB at $0.05/GB costs what in egress?",
        "options": [
          "$25,000",
          "$250,000",
          "$2.5 million"
        ],
        "correct": 1,
        "explanation": "$250,000. Explain the controlling facts and contract provisions."
      },
      {
        "q": "5 PB at 10 Gbps and 70% efficiency takes approximately?",
        "options": [
          "6 days",
          "66 days",
          "30 days"
        ],
        "correct": 1,
        "explanation": "66 days. Explain the controlling facts and contract provisions."
      }
    ],
    "22": [
      {
        "q": "Does US storage alone guarantee US-only processing?",
        "options": [
          "Yes",
          "No; processing and access are separate",
          "Only with encryption"
        ],
        "correct": 1,
        "explanation": "No; processing and access are separate. Explain the controlling facts and contract provisions."
      },
      {
        "q": "Which GDPR article governs processor contracts and subprocessors?",
        "options": [
          "Article 1",
          "Article 28",
          "Article 99"
        ],
        "correct": 1,
        "explanation": "Article 28. Explain the controlling facts and contract provisions."
      }
    ],
    "23": [
      {
        "q": "Can a downstream incident deadline be safely promised without upstream diligence?",
        "options": [
          "Always",
          "Not necessarily; verify timing and escalation",
          "Never negotiate it"
        ],
        "correct": 1,
        "explanation": "Not necessarily; verify timing and escalation. Explain the controlling facts and contract provisions."
      },
      {
        "q": "What makes exit effective?",
        "options": [
          "Termination language only",
          "Legal, technical, economic and operational feasibility",
          "Ownership only"
        ],
        "correct": 1,
        "explanation": "Legal, technical, economic and operational feasibility. Explain the controlling facts and contract provisions."
      }
    ]
  },
  "weeks": {
    "3": {
      "n": 3,
      "title": "Energy and power procurement",
      "question": "What if hardware arrives before power?",
      "quiz": [
        {
          "q": "10 MW sustained for 3 hours equals what?",
          "options": [
            "30 MWh",
            "3 MWh",
            "30 MW"
          ],
          "correct": 0,
          "explanation": "Energy is power multiplied by time."
        },
        {
          "q": "At fixed facility power, higher PUE generally means what?",
          "options": [
            "More IT capacity",
            "No relationship",
            "Less IT capacity"
          ],
          "correct": 2,
          "explanation": "More facility energy is consumed outside IT equipment."
        },
        {
          "q": "Does utility force majeure automatically excuse a downstream provider?",
          "options": [
            "Yes",
            "No; analyze the downstream contract",
            "Only in summer"
          ],
          "correct": 1,
          "explanation": "Excuse depends on the applicable contract and law."
        },
        {
          "q": "The utility contract permits routine curtailment. The downstream MSA excuses any third-party utility interruption. Which change most directly reduces the mismatch?",
          "options": [
            "Require firm capacity or alternative supply for defined loads and narrow curtailment exclusions with notice and exit rights.",
            "Make all energy charges fixed regardless of actual supply.",
            "Increase the nominal uptime percentage without changing exclusions."
          ],
          "correct": 0,
          "explanation": "A higher percentage does not help if the underlying event is excluded."
        }
      ],
      "theory": "Power is a hard capacity constraint. An energy contract can promise electricity without guaranteeing timely interconnection or sufficient deliverable capacity at a particular site. A data center may procure electricity from a utility, generator or contractual intermediary. Energy price risk, grid congestion and curtailment must be assigned separately from construction and equipment risk.",
      "engineering": "MW is instantaneous power; MWh is energy over time. A 10 MW facility running at that load for 24 hours uses 240 MWh. PUE is total facility energy divided by IT energy; at PUE 1.25, 10 MW total facility load corresponds approximately to 8 MW IT load under that assumed ratio. UPS bridges short disruptions; generators and fuel arrangements support longer ones. Redundancy does not eliminate common-mode failures.",
      "law": "Distinguish utility service, power purchase, interconnection and facility agreements. Require firm delivery dates, conditions precedent, capacity measurement, curtailment rules, pass-through transparency and longstop rights. Force majeure should address foreseeability, mitigation, alternative supply and whether a known procurement gap is excluded. Utility tariffs and regulatory jurisdiction can constrain negotiated terms.",
      "terms": [
        [
          "MW",
          "Power rate."
        ],
        [
          "MWh",
          "Energy consumed over time."
        ],
        [
          "PUE",
          "Facility energy divided by IT energy."
        ],
        [
          "UPS",
          "Uninterruptible power supply."
        ],
        [
          "Curtailment",
          "Reduction of delivered or permitted load."
        ],
        [
          "Interconnection",
          "Physical and contractual grid connection."
        ]
      ],
      "media": [
        [
          "dcd",
          "Watch an energy or mission-critical power broadcast; find the episode on growth beyond traditional grid connections if available."
        ],
        [
          "zero",
          "Select an episode about data center energy or grid regulation; list three risks outside the operator's direct control."
        ]
      ],
      "read": [
        "ferc",
        "Review FERC's energy industry overview; identify federal versus state/local issues and locate the relevant utility tariff for a hypothetical site."
      ],
      "case": "A 12 MW site has PUE 1.2 and a 20% interruptible load provision. The provider promises 10 MW of continuous IT load to customers. Determine capacity at normal operation and during full curtailment; analyze whether the promise is supported.",
      "draft": "Draft a power availability schedule with a defined metering boundary, firm capacity, notice, mitigation, credits, termination and force majeure exclusions for known shortages.",
      "negotiate": "Operator cannot guarantee the grid. Customer needs a firm start date. Negotiate a longstop and allocation of costs without requiring the operator to insure all grid risks.",
      "key": "Normal IT load approximately 10 MW; if total available facility load falls to 9.6 MW at unchanged PUE, IT load approximately 8 MW. A 10 MW firm promise is not supported by that simple upstream arrangement. Check backup capability, curtailment scope, measurement and exceptions.",
      "review": [
        "Secure 10 MW for IT equipment at peak cooling load.",
        "Operator guarantees continuous facility capacity of 10 MW, inclusive of all cooling and electrical overhead.",
        false,
        "At a facility-to-IT power ratio of 1.25, 10 MW supports only 8 MW of IT load. The operator could perform exactly as promised and still leave a shortfall.",
        "Specify 10 MW net at the IT distribution point under agreed peak conditions, with metering and a shortfall remedy.",
        "Does annual average PUE prove peak deliverability?"
      ]
    },
    "4": {
      "n": 4,
      "title": "Data center development",
      "question": "Who owns the schedule risk?",
      "quiz": [
        {
          "q": "Which milestone should trigger compute billing?",
          "options": [
            "Any construction completion",
            "Purchase of land",
            "The agreed operational acceptance milestone"
          ],
          "correct": 2,
          "explanation": "Tie payment to the contracted readiness standard."
        },
        {
          "q": "Can a shared plant delay multiple phases?",
          "options": [
            "Only if hardware is missing",
            "Yes",
            "No"
          ],
          "correct": 1,
          "explanation": "Common dependencies may affect independent readiness."
        },
        {
          "q": "What should a change-order extension reflect?",
          "options": [
            "Automatic six months",
            "All delay since signature",
            "Documented causal impact on schedule"
          ],
          "correct": 2,
          "explanation": "Causation and mitigation prevent blanket relief."
        },
        {
          "q": "The customer accepts Phase 1, but Phase 2 depends on a common plant that fails later. Which term best protects both parties?",
          "options": [
            "Separate acceptance by usable phase, with ongoing common-system obligations and remedies for later failures.",
            "Phase 1 acceptance permanently waives common-plant defects.",
            "All phases are deemed accepted upon Phase 1 acceptance."
          ],
          "correct": 0,
          "explanation": "Independent acceptance should not waive ongoing shared infrastructure obligations."
        }
      ],
      "theory": "A data center project combines land, permitting, construction, equipment procurement, grid connection and commissioning. A developer may promise phased capacity before every dependency is secured. Long-lead transformers, switchgear and cooling equipment can determine the critical path. Commercial commitments should be synchronized with actual readiness rather than optimistic construction dates.",
      "engineering": "Commissioning verifies integrated systems under defined conditions. Mechanical completion, substantial completion and ready-for-service are not interchangeable. A building may be complete but not energized, cooled, networked or capable of sustained rack density. Integrated systems tests simulate failures and verify failover. A phase can be usable independently only if shared dependencies support it.",
      "law": "Review construction/EPC contracts, site leases, development agreements and capacity orders. Define milestones, evidence, conditions precedent, customer dependencies, change orders, delay liquidated damages, caps, cure and longstop rights. Analyze enforceability under governing law and avoid remedies that leave the customer paying for unusable capacity. Consider parent guarantees or bonds where commercially appropriate.",
      "terms": [
        [
          "EPC",
          "Engineering, procurement and construction."
        ],
        [
          "Critical path",
          "Tasks that determine earliest project completion."
        ],
        [
          "Commissioning",
          "Verification of systems and integrated performance."
        ],
        [
          "RFS",
          "Ready for service, defined by agreed criteria."
        ],
        [
          "Longstop",
          "Final date after which specified exit rights arise."
        ],
        [
          "Change order",
          "Documented adjustment to scope, price or schedule."
        ]
      ],
      "media": [
        [
          "dcd",
          "Watch a construction-channel episode on delivery at scale or commissioning; diagram dependencies."
        ],
        [
          "zero",
          "Select an episode on data center construction or development and identify a schedule bottleneck."
        ]
      ],
      "read": [
        "aia",
        "Review AIA contract document descriptions for construction roles and compare with a hypothetical turnkey infrastructure commitment."
      ],
      "case": "A 40 MW project is scheduled in four 10 MW phases. Phase 1 is mechanically complete, but the shared cooling plant is untested. The developer demands full milestone payment and claims the remaining phases are unaffected. Analyze acceptance and payment under competing definitions.",
      "draft": "Draft a phased delivery schedule with objective RFS evidence, independent acceptance, dependency testing, delay relief, credits and a final longstop.",
      "negotiate": "Developer wants relief for customer design changes; customer wants no blanket extension. Negotiate documented critical-path impact and mitigation requirements.",
      "key": "Mechanical completion alone does not establish usable capacity unless contract says so. Test shared plant, power and network dependencies; allocate partial payment only to independently accepted capacity. Require causal evidence for schedule extensions and preserve longstop remedies.",
      "review": [
        "Allow exit if the site misses the fixed financing deadline, even for utility delays.",
        "Delivery is extended for delays beyond Developer’s reasonable control. Customer may terminate 60 days after the extended delivery date.",
        false,
        "The moving date transfers utility schedule risk to the customer. Financing could expire while the termination right remains unavailable.",
        "Create a fixed outside date unaffected by extensions and require prompt deposit return on exit.",
        "The utility energizes one of four halls. Define delivery."
      ]
    },
    "5": {
      "n": 5,
      "title": "Colocation",
      "question": "How do you contract for a usable, financeable data center environment?",
      "quiz": [
        {
          "q": "What does colocation normally provide?",
          "options": [
            "Model outputs",
            "Guaranteed model accuracy",
            "Facility environment and access"
          ],
          "correct": 2,
          "explanation": "It supports the hardware rather than necessarily operating workloads."
        },
        {
          "q": "Can GPUs throttle without a power outage?",
          "options": [
            "Yes",
            "No",
            "Only during training"
          ],
          "correct": 0,
          "explanation": "Thermal constraints may reduce performance while equipment remains on."
        },
        {
          "q": "Can a tenant alone bind its landlord's lender?",
          "options": [
            "Yes",
            "No, absent an applicable legal basis or agreement",
            "Always if equipment is expensive"
          ],
          "correct": 1,
          "explanation": "Third-party rights need separate analysis."
        },
        {
          "q": "The colo operator's lease allows a lien on tenant equipment. A third-party lender finances the tenant's GPUs. What is the most useful next step?",
          "options": [
            "Add a promise from the compute customer that the lien is invalid.",
            "Assume the lender prevails because it financed the equipment.",
            "Determine lien rights and priority under applicable law and negotiate a direct waiver/access agreement with relevant parties."
          ],
          "correct": 2,
          "explanation": "Priority and access require actual legal analysis and, often, direct agreements."
        }
      ],
      "theory": "Colocation sells space, power, cooling, connectivity and physical access, not necessarily compute. A wholesale customer may control entire halls; retail customers rent racks or cages. Powered-shell arrangements allocate more fit-out obligations to the tenant. The operator's remedies, liens and access rules can threaten a compute provider's downstream commitments. Complete the four advanced masterclasses and associated case studies in the Deep dives tab for an intensive transactional clinic.",
      "engineering": "Rack density measures power per rack. Air cooling uses airflow and temperature management; direct-to-chip liquid cooling moves heat through coolant loops, manifolds and cooling distribution units. Define supply temperature, flow, pressure, water quality and monitoring at the relevant boundary. A nominal power SLA can be satisfied while thermal limits cause GPU throttling.",
      "law": "Characterize lease versus license under applicable property law. Negotiate committed power, cooling specifications, maintenance, access, security, cross-connects, remote hands, metering and expansion. Review landlord liens, removal rights, equipment ownership and lender access. Define incident reporting and remedies for environmental excursions even if no total outage occurs.",
      "terms": [
        [
          "Colocation",
          "Third-party housing and environmental services for equipment."
        ],
        [
          "Rack density",
          "kW per rack."
        ],
        [
          "CDU",
          "Cooling distribution unit."
        ],
        [
          "Cross-connect",
          "Physical connection between network endpoints."
        ],
        [
          "Remote hands",
          "On-site technical assistance."
        ],
        [
          "Thermal throttling",
          "Automatic reduction in performance to manage temperature."
        ],
        [
          "Critical IT load",
          "Power available to IT equipment at a defined boundary."
        ],
        [
          "PUE",
          "Facility energy divided by IT energy over a consistent boundary."
        ],
        [
          "Demand charge",
          "Charge based on measured or contracted peak power."
        ],
        [
          "Demarcation",
          "Agreed physical or logical boundary of responsibility."
        ],
        [
          "N+1",
          "Required capacity plus one redundant component; not necessarily independent paths."
        ],
        [
          "2N",
          "Two full-capacity systems; verify common dependencies."
        ],
        [
          "Thermal soak",
          "Sustained-load test of thermal behavior."
        ],
        [
          "Powered shell",
          "Facility arrangement where tenant may perform substantial fit-out."
        ],
        [
          "Collateral access",
          "Agreement enabling secured party to access and remove equipment."
        ]
      ],
      "media": [
        [
          "cool",
          "Watch a broadcast on liquid cooling or live colocation deployment."
        ],
        [
          "dialogues",
          "Listen to episode 21 or 22 on cooling or rack density; note which party controls each variable."
        ]
      ],
      "read": [
        "ocp",
        "Review Open Compute Project rack and cooling materials; locate a specification that could be incorporated into a colocation exhibit."
      ],
      "case": "A provider installs 80 kW racks. The colo promises power availability but the cooling exhibit only supports 50 kW per rack. GPUs throttle without losing power. Determine breach, upstream recourse and downstream exposure.",
      "draft": "Draft an environmental and power schedule with measurable boundaries, thermal excursion remedies, maintenance notice, equipment access and removal rights.",
      "negotiate": "Operator wants relocation rights and a lien; tenant's lender requires equipment access. Negotiate notice, equivalence, no interruption and a separate collateral access arrangement.",
      "key": "Power availability alone does not establish thermal performance. Compare actual rack design, cooling obligations, operator disclosures and tenant fit-out responsibilities. Seek measured environmental commitments and direct lender/landlord arrangements rather than relying on a tenant promise to bind outsiders.",
      "review": [
        "Prevent rent starting before each rack can sustain 80 kW.",
        "Rent for each rack begins only after a witnessed 24-hour test at 80 kW on that rack with all contracted racks loaded simultaneously and inlet temperatures within Schedule A limits.",
        true,
        "The condition ties payment to sustained cooling and concurrent load. A room average could hide a local hot spot.",
        "Retain the condition. Add calibration records and a retest timetable for failed racks.",
        "Who bears delay if the customer skips the witnessed test?"
      ]
    },
    "6": {
      "n": 6,
      "title": "Networking and connectivity",
      "question": "When does a working GPU become useless?",
      "quiz": [
        {
          "q": "Which metric describes delay variation?",
          "options": [
            "Jitter",
            "PUE",
            "Bandwidth"
          ],
          "correct": 0,
          "explanation": "Jitter is variability in latency."
        },
        {
          "q": "All links are up. Is cluster performance necessarily acceptable?",
          "options": [
            "No",
            "Only with Ethernet",
            "Yes"
          ],
          "correct": 0,
          "explanation": "Link state does not establish collective throughput."
        },
        {
          "q": "What makes a benchmark enforceable?",
          "options": [
            "A screenshot only",
            "A brand name alone",
            "Defined workload, conditions, threshold and method"
          ],
          "correct": 2,
          "explanation": "Reproducibility and objective criteria matter."
        },
        {
          "q": "A network benchmark passes with eight nodes but fails at 128. Which change is most defensible?",
          "options": [
            "Guarantee that every possible customer workload runs at theoretical bandwidth.",
            "Define the full-scale benchmark, topology, message sizes and acceptable test conditions in the exhibit.",
            "Use the eight-node result for every cluster size."
          ],
          "correct": 1,
          "explanation": "The relevant scale and reproducible conditions must be specified."
        }
      ],
      "theory": "Distributed workloads require data movement between accelerators. A network can be operational yet congested, misconfigured or oversubscribed. The economic harm is not limited to disconnected nodes: slow collective communication can waste time across an entire cluster. Allocate internal fabric, external carrier and customer application responsibility separately.",
      "engineering": "Bandwidth is capacity to transfer data; throughput is achieved transfer rate; latency is delay; jitter is variation in delay. RDMA allows remote memory access with reduced CPU involvement. InfiniBand and Ethernet are fabric technologies; RoCE implements RDMA over Ethernet. NCCL implements collective communication operations. Topology and congestion influence effective all-reduce performance; a link-up signal does not prove cluster performance.",
      "law": "Specify topology, interconnect, link speeds, oversubscription limits, benchmark versions, message sizes, node count and measurement location. Require raw telemetry, incident classification, root-cause analysis and remediation. Exclude only failures attributable to defined customer or external conditions. A network SLA should complement, not replace, cluster acceptance and usability commitments.",
      "terms": [
        [
          "Bandwidth",
          "Theoretical or specified transfer capacity."
        ],
        [
          "Throughput",
          "Measured transfer rate."
        ],
        [
          "Latency",
          "Time delay."
        ],
        [
          "Jitter",
          "Variation in delay."
        ],
        [
          "RDMA",
          "Remote direct memory access."
        ],
        [
          "NCCL",
          "GPU collective communications library."
        ]
      ],
      "media": [
        [
          "nvidia",
          "Find an on-demand networking talk on InfiniBand, Ethernet or AI fabrics; sketch intra-node and inter-node paths."
        ],
        [
          "stanford",
          "Watch the parallelism lecture(s); explain why collective communication matters."
        ]
      ],
      "read": [
        "nccl",
        "Read the NCCL tests repository overview and distinguish algorithm bandwidth from bus bandwidth. Do not treat one benchmark as a universal workload guarantee."
      ],
      "case": "A 256-node cluster has all links up, but a full-cluster all-reduce benchmark reaches 55% of the agreed threshold. Individual node tests pass. The provider blames customer code, though the reference benchmark also fails.",
      "draft": "Draft a network performance exhibit with test conditions, minimum throughput, attribution procedure, evidence, retest and chronic failure remedy.",
      "negotiate": "Provider refuses a guarantee for arbitrary customer code. Customer requires a reference benchmark and access to evidence. Agree on test environment and escalation.",
      "key": "An agreed reference benchmark failing is evidence of a contractual performance problem, subject to test compliance and exclusions. Link uptime is not a substitute. Require reproducible results, agreed software versions, topology and investigation of congestion or misconfiguration.",
      "review": [
        "Protect against one excavation cutting both circuits.",
        "Carrier shall procure redundant circuits from two unrelated network providers.",
        false,
        "Separate carriers may lease the same conduit. Supplier diversity leaves a physical single point of failure.",
        "Require documented disjoint routes, separate building entries and approval before rerouting through a shared duct.",
        "Both routes cross the same bridge. Which exceptions would you accept?"
      ]
    },
    "7": {
      "n": 7,
      "title": "GPU hardware procurement",
      "question": "How do you buy scarce, rapidly depreciating assets?",
      "quiz": [
        {
          "q": "Does a newer GPU necessarily satisfy substitution rights?",
          "options": [
            "No; compare agreed requirements",
            "Only if cheaper",
            "Yes"
          ],
          "correct": 0,
          "explanation": "Compatibility and performance are multidimensional."
        },
        {
          "q": "Which UCC section addresses contractual modification of remedies?",
          "options": [
            "2-719",
            "9-203",
            "2A-103"
          ],
          "correct": 0,
          "explanation": "Section 2-719 governs limited remedies under Article 2."
        },
        {
          "q": "Is RMA equivalent to a guaranteed replacement deadline?",
          "options": [
            "No",
            "Only for leased GPUs",
            "Yes"
          ],
          "correct": 0,
          "explanation": "A separate service commitment is needed."
        },
        {
          "q": "A repair-only remedy repeatedly fails. The contract separately excludes consequential damages. Which legal analysis is most accurate?",
          "options": [
            "Analyze Article 2 applicability, failure of essential purpose and the independent exclusion under governing law.",
            "The exclusion necessarily survives in every jurisdiction.",
            "Both provisions automatically disappear under Article 2."
          ],
          "correct": 0,
          "explanation": "Courts and jurisdictions differ on the interaction between limited remedies and exclusions."
        }
      ],
      "theory": "GPU systems are sold through manufacturers, OEMs, ODMs, integrators and distributors. Allocation, delivery dates and compatibility may matter more than nominal price. Manufacturer warranties may not match the buyer's downstream obligations. A substitution that is newer or more expensive may still be incompatible with the buyer's deployment.",
      "engineering": "Distinguish accelerator, server, rack-scale system and supporting network/storage components. Form factor, memory, interconnect, power and cooling requirements vary. Firmware and driver compatibility can affect readiness. RMA is the return merchandise authorization process; it is not a guarantee of immediate replacement. Spare inventory and repair lead times affect operational continuity.",
      "law": "Study UCC Article 2: express and implied warranties, tender, rejection, cure, acceptance, revocation, risk of loss and remedies. Review governing law, disclaimers, exclusive remedies and failure of essential purpose. For international sales, assess CISG applicability and exclusion, shipping terms and title separately. Draft inspection and testing that survives latent defects.",
      "terms": [
        [
          "OEM",
          "Original equipment manufacturer."
        ],
        [
          "ODM",
          "Original design manufacturer."
        ],
        [
          "RMA",
          "Return merchandise authorization."
        ],
        [
          "Firmware",
          "Low-level device software."
        ],
        [
          "Perfect tender",
          "Article 2 rule subject to exceptions and agreement."
        ],
        [
          "Cover",
          "Reasonable substitute purchase under applicable sales law."
        ]
      ],
      "media": [
        [
          "acquired",
          "Listen to selected portions on GPU supply and ecosystem strategy."
        ],
        [
          "nvidia",
          "Watch a hardware architecture session; compare two system configurations without assuming interchangeability."
        ]
      ],
      "read": [
        "ucc",
        "Read §§ 2-313 to 2-316, 2-508, 2-601 to 2-608, 2-712 and 2-719. Research Chatlos Systems, 635 F.2d 1081 (3d Cir. 1980), and governing-law treatment of limited remedies."
      ],
      "case": "A supplier delivers 90% of ordered systems, substitutes different memory configurations, and invokes a repair-only warranty. The buyer has a downstream delivery deadline. Analyze rejection, cure, cover, damages exclusions and partial acceptance.",
      "draft": "Draft a procurement schedule with serial-number inventory, delivery dates, inspection, substitution consent, spares, RMA timelines and remedies for latent defects.",
      "negotiate": "Supplier cannot guarantee manufacturer lead times; buyer needs a longstop and cover rights. Trade reasonable cure periods for firm exit rights.",
      "key": "Determine whether Article 2 applies and whether contract modifies tender/remedies. Evaluate installment-contract rules if relevant, timely notice, cure and whether substitution meets express specifications. Cover and damages remain subject to applicable limits; a failed exclusive remedy does not automatically invalidate a separate exclusion in every jurisdiction.",
      "review": [
        "Reject unapproved substitutions even if advertised compute speed improves.",
        "Seller may substitute any accelerator with equal or greater peak floating-point performance.",
        false,
        "Peak arithmetic speed says little about memory fit or software compatibility. The permission defeats the approval right.",
        "Require prior written consent after memory, driver and workload validation at seller expense.",
        "The original SKU is discontinued. Add a long-stop remedy."
      ]
    },
    "8": {
      "n": 8,
      "title": "Equipment leasing and financing",
      "question": "Who can take the GPUs away?",
      "quiz": [
        {
          "q": "Does perfection alone settle every priority dispute?",
          "options": [
            "Yes",
            "No",
            "Only for GPUs"
          ],
          "correct": 1,
          "explanation": "Priority depends on competing interests and statutory rules."
        },
        {
          "q": "Who must generally agree to a contractual lender standstill?",
          "options": [
            "Only the customer",
            "The hardware driver vendor",
            "The lender"
          ],
          "correct": 2,
          "explanation": "A provider promise alone does not bind the lender."
        },
        {
          "q": "Which fact is critical to collateral identification?",
          "options": [
            "Serial numbers and location",
            "Model output style",
            "Customer logo"
          ],
          "correct": 0,
          "explanation": "Specific equipment and site matter to enforcement."
        },
        {
          "q": "The provider offers a covenant not to grant future liens, but the equipment is already pledged. Which protection most directly addresses existing lender enforcement?",
          "options": [
            "A larger provider-only indemnity with no lender consent.",
            "A customer promise to continue paying the provider.",
            "A lender-signed non-disturbance or other direct agreement covering the existing collateral."
          ],
          "correct": 2,
          "explanation": "Existing third-party rights cannot generally be eliminated by a new bilateral covenant."
        }
      ],
      "theory": "Asset-backed financing links equipment value and customer cash flow. A lender may take security interests in GPUs, receivables, accounts and other collateral; a lessor may retain ownership. A provider's contractual promise of uninterrupted access does not by itself create priority against a secured creditor. Bankability and customer continuity can conflict.",
      "engineering": "Identify collateral by serial number, location and configuration; a cluster may contain equipment from several financing pools. Removing a subset of nodes or network components may disable the whole system. A replacement cluster must be compatible, available and accepted. Physical access at a colo facility is a separate dependency.",
      "law": "Analyze UCC §§ 1-203, 9-203, 9-310, 9-322, 9-609 and 9-610, plus Article 2A where relevant. Attachment, perfection and priority are distinct. Enforcement depends on default, collateral, applicable law, stay and competing interests. Consider lender consent, non-disturbance, notice/cure, direct payment, step-in and collateral access. Direct rights require the relevant party's agreement or another legal basis.",
      "terms": [
        [
          "Attachment",
          "Security interest becomes enforceable against debtor with statutory conditions met."
        ],
        [
          "Perfection",
          "Steps giving specified third-party effectiveness."
        ],
        [
          "Priority",
          "Relative ranking of competing claims."
        ],
        [
          "PMSI",
          "Purchase-money security interest."
        ],
        [
          "Non-disturbance",
          "Agreement limiting interference with defined customer rights."
        ],
        [
          "Step-in",
          "Contractual right to assume specified functions or obligations."
        ]
      ],
      "media": [
        [
          "dcd",
          "Select an investment/markets discussion on infrastructure ownership or financing."
        ],
        [
          "core",
          "Read the financing disclosures aloud or discuss with a study partner; identify why contracted revenue matters to creditors."
        ]
      ],
      "read": [
        "ucc9",
        "Read the listed Article 9 sections and § 1-203; compare a true lease with a secured sale. Review CoreWeave's public debt and customer commitment disclosures."
      ],
      "case": "A provider finances 80% of a cluster with a perfected lender lien. It defaults. Customer has prepaid for six months and a promise of dedicated access, but no lender agreement. Identify rights and missing facts; propose a continuity structure.",
      "draft": "Draft a term sheet for lender/customer/provider non-disturbance: covered assets, notice, cure, direct payment, successor assumption, exceptions, duration and remedies.",
      "negotiate": "Lender refuses unrestricted step-in; customer cannot tolerate immediate removal. Negotiate a defined standstill and continued payment to an authorized recipient.",
      "key": "Do not assume customer access outranks the lender. Examine title, collateral, priority, customer characterization, lender consents, defaults, enforcement process and bankruptcy. A tripartite arrangement can create defined continuity rights but must address operational control, payments and insolvency limits.",
      "review": [
        "Preserve relocation rights under the lease between these parties for moves between two listed sites.",
        "Lessor consents to moves between Sites A and B on ten days’ prior notice without additional consent or fee. Lessee maintains transit insurance and updates the serial-number register on arrival.",
        true,
        "The lessor gives advance consent and makes notice sufficient. Serial tracking protects collateral identification. This promise binds only the contracting parties.",
        "Keep the permission and independently check third-party liens and site access restrictions.",
        "A lender has a separate negative covenant. What additional document is needed?"
      ]
    },
    "9": {
      "n": 9,
      "title": "Bankruptcy and continuity",
      "question": "What survives provider distress?",
      "quiz": [
        {
          "q": "Does bankruptcy rejection always rescind a contract?",
          "options": [
            "No; generally treated as breach",
            "Yes",
            "Only if prepaid"
          ],
          "correct": 0,
          "explanation": "Mission Product distinguishes rejection from rescission."
        },
        {
          "q": "Does §365(n) guarantee continued GPU access?",
          "options": [
            "Yes",
            "Only if the GPU has firmware",
            "No"
          ],
          "correct": 2,
          "explanation": "It addresses qualifying IP license rights, not general services."
        },
        {
          "q": "Which protection directly reduces migration time?",
          "options": [
            "Tested checkpoint portability",
            "A higher nominal cap alone",
            "A broad recital"
          ],
          "correct": 0,
          "explanation": "Operational preparation can preserve continuity."
        },
        {
          "q": "A debtor proposes to reject a compute MSA. Customer claims that §365(n) guarantees continued service because the service uses licensed software. What is the best response?",
          "options": [
            "Identify qualifying IP license rights separately from ongoing services and analyze rejection, stay and other applicable rights.",
            "Rejection automatically transfers ownership of the hardware to the customer.",
            "The presence of any licensed software makes all service rights protected."
          ],
          "correct": 0,
          "explanation": "Section 365(n) is not a general continuity guarantee."
        }
      ],
      "theory": "Insolvency converts operational risk into credit and continuity risk. Prepayments may be unsecured claims rather than segregated assets. A solvent parent, letter of credit or independent escrow can change recovery prospects, but each requires careful structure. Migration may be more valuable than a damages claim if capacity is scarce. Fourth Edition required clinic: The right to leave II — exit under distress and insolvency. Complete the Required clinics tab before marking this week complete.",
      "engineering": "Continuity requires usable replacement hardware, compatible drivers and topology, access to data and checkpoints, transfer bandwidth and sufficient time. A promise to return data is inadequate if the customer cannot retrieve model state before shutdown. Test backup restoration and portability before distress.",
      "law": "Study 11 USC §§ 362, 363, 365 and 541. The automatic stay can restrict enforcement; executory contracts may be assumed or rejected, and ipso facto clauses are often limited. Rejection is generally a breach, not automatic rescission; Mission Product addresses surviving rights under applicable nonbankruptcy law. Section 365(n) is limited to qualifying IP licenses, not general compute continuity. Analyze lease, service and property rights separately.",
      "terms": [
        [
          "Automatic stay",
          "Statutory restriction on many enforcement actions."
        ],
        [
          "Executory contract",
          "Contract with material unperformed obligations under applicable test."
        ],
        [
          "Rejection",
          "Bankruptcy treatment generally constituting breach."
        ],
        [
          "Adequate assurance",
          "Required assurance in certain assumption/assignment contexts."
        ],
        [
          "Escrow",
          "Third-party holding arrangement with defined release conditions."
        ],
        [
          "RPO",
          "Recovery point objective, tolerated data loss in time."
        ],
        [
          "Recovery point objective",
          "Target maximum tolerable data loss measured in time."
        ],
        [
          "Recovery time objective",
          "Target time to restore service."
        ]
      ],
      "media": [
        [
          "dcd",
          "Choose a markets discussion on financing and infrastructure risk; list early-warning indicators."
        ],
        [
          "nvidia",
          "Choose a data protection or cluster resilience session; identify migration dependencies."
        ]
      ],
      "read": [
        "bank",
        "Read §§ 362, 363, 365 and 541; research Mission Product Holdings v. Tempnology, 587 U.S. 370 (2019), and Butner v. United States, 440 U.S. 48 (1979)."
      ],
      "case": "A customer prepays $30m. Provider files Chapter 11 and seeks to sell GPUs. The MSA permits termination on bankruptcy and promises access to checkpoints. Customer needs 30 days to migrate. Analyze the stay, contract treatment, sale and practical alternatives.",
      "draft": "Draft financial warning, independent backup, transition assistance, prepayment security and alternative capacity provisions; flag protections requiring third parties or bankruptcy advice.",
      "negotiate": "Provider resists financial covenants and escrow. Customer offers smaller deposits and shorter billing cycles in exchange for portability and warning rights.",
      "key": "Do not rely on ipso facto termination or assume rejection erases rights. Analyze estate property, stay, contract classification, sale order and surviving rights. Determine whether prepayments are segregated and enforceable. Seek counsel and court-authorized arrangements where needed; prioritize checkpoint access and migration.",
      "review": [
        "Ensure access to workloads during a provider insolvency.",
        "Customer may immediately terminate upon Provider filing for bankruptcy and demand all data within thirty days.",
        false,
        "Termination does not keep workloads running. In a US bankruptcy, an insolvency trigger may also face limits under 11 USC § 365(e), subject to scope and exceptions.",
        "Arrange continuous customer-controlled exports, recovery drills and direct access arrangements before distress. Check stay and executory contract issues with bankruptcy counsel.",
        "The backup encryption keys remain with the debtor. Can you restore?"
      ]
    },
    "10": {
      "n": 10,
      "title": "Bare-metal agreements",
      "question": "Who controls each layer of a dedicated server, and who bears the failure risk?",
      "quiz": [
        {
          "q": "What is a BMC primarily used for?",
          "options": [
            "Model licensing",
            "Out-of-band server management",
            "Token billing"
          ],
          "correct": 1,
          "explanation": "It can manage hardware independently of the OS."
        },
        {
          "q": "Does dedicated hardware necessarily mean customer ownership?",
          "options": [
            "No",
            "Only if root access exists",
            "Yes"
          ],
          "correct": 0,
          "explanation": "Access and title are distinct."
        },
        {
          "q": "Who should own firmware patch risk?",
          "options": [
            "Always customer",
            "Party allocated control and responsibility by agreement",
            "Always lender"
          ],
          "correct": 1,
          "explanation": "Use a responsibility matrix and causation."
        },
        {
          "q": "The provider controls BMC credentials but customer controls the OS. An unauthorized BMC login occurs. Which approach best allocates investigation?",
          "options": [
            "Customer alone investigates because it has root access.",
            "Require provider investigation of its management plane, customer cooperation, preserved evidence and defined incident notice.",
            "Treat every login as a personal data breach without examining facts."
          ],
          "correct": 1,
          "explanation": "Responsibility follows control and the incident definition, not root access alone."
        }
      ],
      "theory": "Bare metal provides dedicated physical server access, often without a hypervisor between the customer's operating system and hardware. It can improve control and isolation but shifts configuration and software responsibilities. Dedicated does not necessarily mean owned, unencumbered or immune from provider maintenance. Complete the four advanced masterclasses and associated case studies in the Deep dives tab for an intensive transactional clinic.",
      "engineering": "The BMC provides out-of-band management, including power control and console access. Root access enables operating system administration. Drivers and firmware must be compatible. Provisioning includes imaging, network setup and credentials. Sanitization must address storage and other persistent state; replacement hardware may require reconfiguration and retesting.",
      "law": "Specify equipment identity, exclusivity, provisioning, access rights, BMC privileges, maintenance, patching, spares, substitution and end-of-term sanitization. Use a responsibility matrix for hardware, firmware, OS, drivers, network and customer code. Avoid broad customer-responsibility clauses that excuse provider-controlled failures. Clarify security incident and evidence obligations.",
      "terms": [
        [
          "Bare metal",
          "Dedicated physical server access."
        ],
        [
          "BMC",
          "Baseboard management controller."
        ],
        [
          "Root",
          "Privileged OS access."
        ],
        [
          "Provisioning",
          "Preparing and configuring resources for use."
        ],
        [
          "Image",
          "Deployable OS/software configuration."
        ],
        [
          "Sanitization",
          "Rendering stored data inaccessible under an agreed standard."
        ],
        [
          "Redfish",
          "Standardized interface for managing hardware."
        ],
        [
          "BIOS/UEFI",
          "Firmware initializing hardware and booting the host."
        ],
        [
          "BMC network",
          "Management path separate from the production OS network."
        ],
        [
          "DPU",
          "Processor that can offload networking or infrastructure tasks."
        ],
        [
          "Burn-in",
          "Sustained stress test intended to reveal early failures."
        ],
        [
          "XID",
          "GPU driver error event; interpretation depends on the error and context."
        ],
        [
          "ECC",
          "Error-correcting code used to detect/correct certain memory errors."
        ],
        [
          "Quarantine",
          "Removing impaired resources from production pending validation."
        ],
        [
          "Operational block",
          "Contractually defined group of resources needed for usable service."
        ],
        [
          "Revalidation",
          "Testing after repair or change before restoration."
        ]
      ],
      "media": [
        [
          "nvidia",
          "Choose a server provisioning or GPU system administration talk; identify privileged access paths."
        ],
        [
          "gpu",
          "Watch a beginner GPU systems lecture; identify which components the customer controls."
        ]
      ],
      "read": [
        "nistmedia",
        "Review NIST media sanitization guidance (use the current revision); map it to storage, replacements and end-of-term evidence."
      ],
      "case": "Customer has root access; provider retains BMC access. A firmware update causes repeated node crashes. Provider claims all software issues are excluded. Analyze control, change authorization and responsibility.",
      "draft": "Draft a bare-metal responsibility matrix and change-management clause, including emergency updates, notice, rollback, hardware replacement and sanitization.",
      "negotiate": "Provider needs emergency patch rights; customer needs stability. Agree on defined emergency exceptions, notification, validation and rollback.",
      "key": "Root access does not necessarily transfer firmware or BMC responsibility. Identify who performed and controlled the change, agreed maintenance rights and causal evidence. Preserve provider obligations for infrastructure under its control and customer duties for its own configuration.",
      "review": [
        "Exclude concurrent third-party use of the physical host.",
        "Customer receives a dedicated virtual environment with logically isolated storage.",
        false,
        "Tenant isolation can coexist with shared processors. A dedicated environment does not reserve a physical machine.",
        "Reserve named hosts exclusively, prohibit co-tenancy and require inventory attestations through replacements.",
        "Does the restriction also cover the management plane?"
      ]
    },
    "11": {
      "n": 11,
      "title": "Testing and acceptance",
      "question": "When does the obligation to pay begin?",
      "quiz": [
        {
          "q": "What does passing individual GPU diagnostics establish?",
          "options": [
            "Only the tested conditions",
            "Automatic legal acceptance",
            "All workload performance"
          ],
          "correct": 0,
          "explanation": "Scope of the test determines its evidentiary value."
        },
        {
          "q": "When should a negotiated acceptance-based billing clock start?",
          "options": [
            "Shipment",
            "Purchase order signing",
            "Successful acceptance under agreed criteria"
          ],
          "correct": 2,
          "explanation": "The parties can expressly tie billing to acceptance."
        },
        {
          "q": "Does acceptance have to waive latent defects?",
          "options": [
            "Yes",
            "No",
            "Only in cloud services"
          ],
          "correct": 1,
          "explanation": "Preserve latent-defect and ongoing warranty rights."
        },
        {
          "q": "A customer uses a cluster for the agreed stress test during the acceptance period. Provider claims any use is deemed acceptance. What is the best redline?",
          "options": [
            "Exclude authorized testing and documented material failures from deemed acceptance; define actual production use and notice.",
            "Allow deemed acceptance whenever a server responds to a ping.",
            "Remove all acceptance deadlines regardless of customer delay."
          ],
          "correct": 0,
          "explanation": "Distinguish test use from production and preserve objective acceptance."
        }
      ],
      "theory": "Acceptance converts delivery risk into an ongoing service relationship. Physical delivery, provisioning, individual diagnostics and workload readiness are distinct events. A customer should not pay for a cluster that fails agreed conditions; a provider needs objective, time-limited tests and protection from customer-caused delay. Acceptance does not need to waive latent defects or ongoing warranties.",
      "engineering": "DCGM diagnostics can test GPU and system readiness; NCCL tests assess collective communication. Single-node diagnostics do not establish multi-node fabric performance. A robust exhibit defines hardware inventory, stress duration, network topology, benchmark versions, message sizes, storage throughput, software versions and representative workloads. Set thresholds with engineers; no universal pass value exists.",
      "law": "Specify notice of readiness, access to test, test ownership, objective pass criteria, evidence, rejection notice, cure/retest, partial acceptance, deemed acceptance exceptions and longstop termination. Tie billing and term commencement to acceptance. Distinguish customer delay from provider failure. Preserve ongoing SLA and latent-defect rights.",
      "terms": [
        [
          "Burn-in",
          "Sustained stress test for early failures."
        ],
        [
          "DCGM",
          "Data Center GPU Manager diagnostics/management tools."
        ],
        [
          "All-reduce",
          "Collective operation aggregating and distributing values."
        ],
        [
          "Reference workload",
          "Agreed reproducible test workload."
        ],
        [
          "Deemed acceptance",
          "Acceptance triggered by defined conduct or elapsed time."
        ],
        [
          "Latent defect",
          "Defect not reasonably discoverable at initial inspection."
        ]
      ],
      "media": [
        [
          "nvidia",
          "Choose a cluster validation or deployment session."
        ],
        [
          "stanford",
          "Watch parallelism lecture segments; explain why a multi-node test differs from a single-node test."
        ]
      ],
      "read": [
        "dcgm",
        "Read NVIDIA diagnostics goals and limits; compare the NCCL tests repository and MLCommons benchmarks. Design an engineer-approved test plan."
      ],
      "case": "A 2,048-GPU cluster delivers 2,000 working GPUs. Single-node tests pass; full-cluster all-reduce fails. Provider seeks 98% billing and deemed acceptance after five days. Customer requires all nodes simultaneously.",
      "draft": "Draft a complete acceptance exhibit with inventory, agreed test protocol, pass criteria, evidence, cure, retest, partial acceptance by consent, billing trigger and longstop.",
      "negotiate": "Provider wants deemed acceptance for production use; customer needs to test under realistic load. Define testing use versus production and exceptions for open material defects.",
      "key": "Do not equate 98% resource delivery with 98% useful capacity. Apply agreed criteria and partial acceptance terms; absent language, assess the contract and applicable law. Use explicit whole-cluster tests, no deemed acceptance for documented material failure, and billing only for accepted usable capacity.",
      "review": [
        "Prevent deemed acceptance while material benchmark failures remain open.",
        "Silence for ten business days after receipt of the complete test report constitutes acceptance only if no material Schedule B test remains failed. Any such failure restarts the period upon delivery of a complete passing retest report.",
        true,
        "Both the report and passing condition matter. A failed benchmark blocks acceptance even if counsel misses the notice window.",
        "Keep the restart. Confirm Schedule B identifies material tests and the evidence required for a pass.",
        "The provider omits failed runs from its report. How will you audit completeness?"
      ]
    },
    "12": {
      "n": 12,
      "title": "Cluster performance and SLAs",
      "question": "What does availability actually mean?",
      "quiz": [
        {
          "q": "Which metric captures the all-node workload in the case?",
          "options": [
            "Aggregate GPU availability",
            "Facility PUE",
            "Full-cluster availability"
          ],
          "correct": 2,
          "explanation": "The job requires every node."
        },
        {
          "q": "Is a service credit necessarily adequate compensation?",
          "options": [
            "No",
            "Only if automatic",
            "Yes"
          ],
          "correct": 0,
          "explanation": "Its value and exclusivity must be assessed."
        },
        {
          "q": "What must an SLA exclusion specify?",
          "options": [
            "Defined causal conditions and scope",
            "Only a label",
            "Any provider inconvenience"
          ],
          "correct": 0,
          "explanation": "Objective exclusions reduce attribution disputes."
        },
        {
          "q": "A 99.9% aggregate SLA is met but the customer experiences five separate full-cluster interruptions. Which additional term is most targeted?",
          "options": [
            "Replace all performance obligations with a general best-efforts clause.",
            "Define usable cluster availability, interruption frequency, repair and chronic failure termination.",
            "Raise aggregate SLA to 99.91% only."
          ],
          "correct": 1,
          "explanation": "Frequency and usable capacity address the actual workload exposure."
        }
      ],
      "theory": "Aggregate resource availability can conceal unusable clusters. A customer with a tightly coupled job may lose all productive work when one node fails, while an inference workload may tolerate that failure. A useful SLA reflects the workload and separates resource availability, cluster usability, performance, repair and support. Credits may be a price adjustment rather than adequate compensation.",
      "engineering": "Availability requires a numerator, denominator, measurement window and exclusions. For 128 nodes over 720 hours, one node failing six hours yields 99.9935% aggregate node availability but 99.1667% full-cluster availability if every node is required and no spare is available. Contiguous usable capacity, replacement time, MTTR and failure frequency can be more meaningful than a monthly average.",
      "law": "Draft definitions, measurement source, time granularity, attribution, exclusions, maintenance limits, automatic credits, evidence, disputes and chronic failure termination. Preserve independent remedies for distinct breaches and expressly address caps and exclusivity. Avoid double recovery but do not let a small credit extinguish all rights. Specify whether unavailable capacity is billable.",
      "terms": [
        [
          "Availability",
          "Time or resource fraction meeting defined service criteria."
        ],
        [
          "MTTR",
          "Mean time to repair or restore, as defined."
        ],
        [
          "MTBF",
          "Mean time between failures."
        ],
        [
          "Contiguous capacity",
          "Resources meeting required topology or placement."
        ],
        [
          "Service credit",
          "Contractual price adjustment/remedy."
        ],
        [
          "Chronic failure",
          "Repeated failures meeting a defined threshold."
        ]
      ],
      "media": [
        [
          "nvidia",
          "Select a GPU cluster reliability or monitoring session."
        ],
        [
          "dcd",
          "Choose a management and operations broadcast; compare facility uptime and workload uptime."
        ]
      ],
      "read": [
        "dcgm",
        "Review monitoring and diagnostic documentation; read UCC §2-719 and research jurisdiction-specific limits on exclusive remedies, where applicable."
      ],
      "case": "128 nodes, eight GPUs each, one node unavailable six hours in a 30-day month. Contract guarantees 99.9% aggregate GPU availability and credits as exclusive remedy. Customer loses a full-cluster job. Compute both availability measures and analyze breach/remedies.",
      "draft": "Draft a two-tier SLA covering resource availability and usable cluster capacity, with repair times, exclusions, credits, chronic failure termination and payment adjustment.",
      "negotiate": "Provider cannot guarantee all nodes always work; customer needs contiguous capacity. Negotiate spare capacity, a threshold and repeated-failure rights.",
      "key": "Aggregate 99.9935%; full cluster 99.1667% under stated assumptions. The existing aggregate SLA passes, absent other breach. Check performance/specification obligations and exclusivity scope. Negotiate usable capacity, spares, repair and termination rather than merely increasing aggregate percentage.",
      "review": [
        "Protect jobs requiring all 128 nodes at once.",
        "Availability shall equal aggregate available node-minutes divided by contracted node-minutes, with a 99% target.",
        false,
        "A single node down all month yields 127/128 or 99.22% availability. The target passes while the full job never runs.",
        "Measure minutes with all required interconnected nodes simultaneously schedulable. Set credits and a chronic-failure exit.",
        "The scheduler can substitute a warm spare in two minutes. When does downtime end?"
      ]
    },
    "13": {
      "n": 13,
      "title": "Neocloud transactions",
      "question": "How do you contract for specialized cloud capacity?",
      "quiz": [
        {
          "q": "Which document usually states transaction-specific capacity?",
          "options": [
            "Order form",
            "Corporate charter",
            "Privacy notice alone"
          ],
          "correct": 0,
          "explanation": "The order specifies the commercial commitment."
        },
        {
          "q": "Should an online policy silently override a negotiated SLA?",
          "options": [
            "Yes",
            "Always if newer",
            "No, address precedence expressly"
          ],
          "correct": 2,
          "explanation": "Versioning and hierarchy are critical."
        },
        {
          "q": "Does a neocloud necessarily own its hardware?",
          "options": [
            "Only if dedicated",
            "Yes",
            "No"
          ],
          "correct": 2,
          "explanation": "Ownership and financing structures vary."
        },
        {
          "q": "The order says negotiated terms control, but the MSA says the online SLA controls all service levels. What should counsel do?",
          "options": [
            "Assume the order wins because it is shorter.",
            "Reconcile the hierarchy expressly, including subject-specific priority and version controls.",
            "Assume the online SLA wins because it is newer."
          ],
          "correct": 1,
          "explanation": "Conflicting precedence language creates avoidable ambiguity."
        }
      ],
      "theory": "Neoclouds specialize in accelerated computing; they may own, lease or aggregate hardware and rely on third-party colocation and financing. Dedicated clusters, managed compute and on-demand capacity are different offerings. A large commitment may support asset-level debt. Standard hyperscaler terms may be inadequate for bespoke, financed capacity. Fourth Edition required clinic: Anatomy of the AI ecosystem II — cloud, neocloud and service dependencies. Complete the Required clinics tab before marking this week complete.",
      "engineering": "A service can include GPU nodes, networking, storage, images, scheduler, monitoring and support. Identify what is included versus separately billed, whether capacity is dedicated, and who operates the control plane. A provider may deliver a nominal resource while relying on an upstream party for power, networking or hardware repair.",
      "law": "Construct MSA, order, specifications, acceptance exhibit, SLA, support, security/DPA and AUP. Use explicit order of precedence and version controls. Require subcontractor responsibility, disclosure of critical dependencies and negotiated change rights. Assess suspension, assignment, financing and transition. Public standard terms are not evidence of universal market practice.",
      "terms": [
        [
          "Neocloud",
          "Specialized cloud provider focused on accelerated compute."
        ],
        [
          "GPUaaS",
          "GPU access delivered as a service."
        ],
        [
          "MSA",
          "Master services agreement."
        ],
        [
          "Order form",
          "Transaction-specific commercial commitment."
        ],
        [
          "AUP",
          "Acceptable use policy."
        ],
        [
          "Control plane",
          "Management and coordination layer."
        ],
        [
          "Subcontractor",
          "Third party performing contracted duties; not necessarily a privacy-law subprocessor."
        ],
        [
          "Subprocessor",
          "Processor engaged by another processor to process personal data on its behalf."
        ]
      ],
      "media": [
        [
          "acquired3",
          "Listen to selected AI-era discussion; identify demand and supply dependencies."
        ],
        [
          "dcd",
          "Watch a compute/cloud or investment broadcast on infrastructure ownership."
        ]
      ],
      "read": [
        "core",
        "Read CoreWeave 2025 10-K business, risk factors and exhibit index. Locate one publicly filed MSA and distinguish disclosed negotiated terms from redactions and standard terms."
      ],
      "case": "An order promises dedicated GPUs; online AUP permits suspension for any operational reason and online SLA excludes all third-party failures. MSA says online terms control. Identify conflicts and rank five negotiation changes.",
      "draft": "Draft precedence, version control, critical subcontractor responsibility and narrowly scoped suspension clauses for a bespoke capacity order.",
      "negotiate": "Provider needs uniform online policies; customer requires negotiated protections. Permit prospective operational changes that do not materially reduce negotiated rights, with notice and exit where appropriate.",
      "key": "Order/specifications and negotiated exhibits should control conflicts for their subject matter. Freeze or constrain adverse changes, narrow suspension, preserve responsibility for critical subcontractors and ensure acceptance and remedies are not displaced. Examine actual incorporated documents.",
      "review": [
        "Give the buyer a direct remedy against its reseller for upstream outages.",
        "Reseller will use reasonable efforts to obtain upstream credits and remit all recoveries to Customer.",
        false,
        "Efforts and pass-through obligations can yield zero when the upstream vendor denies a claim. The buyer bears the recovery risk.",
        "Make reseller credits independently payable against buyer-facing metrics, with an offset against duplicate recoveries.",
        "The upstream contract excludes planned maintenance. Should yours?"
      ]
    },
    "14": {
      "n": 14,
      "title": "Reserved compute and commercial commitments",
      "question": "How do you finance capacity without trapping the customer?",
      "quiz": [
        {
          "q": "What is the gross remaining exposure in the case?",
          "options": [
            "$1.02m",
            "$265.42m",
            "$26.54m"
          ],
          "correct": 1,
          "explanation": "4096 × 2.50 × 720 × 36."
        },
        {
          "q": "Which protection addresses architectural obsolescence?",
          "options": [
            "Refresh/substitution rights",
            "AUP alone",
            "Physical access badge"
          ],
          "correct": 0,
          "explanation": "Refresh can preserve technical fit."
        },
        {
          "q": "Does resale automatically reduce all payment obligations?",
          "options": [
            "No; draft the mechanism and analyze law",
            "Yes",
            "Only for inference"
          ],
          "correct": 0,
          "explanation": "The agreement and applicable doctrine govern."
        },
        {
          "q": "A provider wants accelerated remaining fees after customer default. Which formula is most commercially defensible for negotiation?",
          "options": [
            "Define recoverable remaining commitment, applicable discounting and agreed offsets for avoided costs/resale, subject to governing law.",
            "Require zero payment in every default scenario.",
            "Collect all future fees and all resale proceeds without analysis."
          ],
          "correct": 0,
          "explanation": "A defined formula can preserve economics while addressing duplicate recovery and enforceability."
        }
      ],
      "theory": "Long-term reservations support procurement and financing. Customer demand, model architecture and hardware economics may change. A provider wants predictable cash flow; a customer wants flexibility and a remedy for late or unusable capacity. Distinguish committed availability from minimum consumption and ensure the economics match the intended allocation.",
      "engineering": "Capacity can be delivered in tranches with different GPU types, topology and start dates. A refresh may require new cooling, drivers and network configuration. A nominal equivalent GPU-hour may not be equivalent in memory or throughput. Metering must identify reserved, burst, unavailable and accepted capacity.",
      "law": "Negotiate ramp schedules, deposits, prepayment security, minimum fees, rollover, resale, assignment, expansion, renewal, refresh and termination. Draft a formula for early termination reflecting agreed economics, avoided costs and resale credits as appropriate. Analyze liquidated damages under applicable law; distinguish payment debt from accelerated future fees.",
      "terms": [
        [
          "Ramp",
          "Phased increase in capacity or payment."
        ],
        [
          "Reserved capacity",
          "Resources committed for a defined period."
        ],
        [
          "Burst",
          "Usage above reserved amount."
        ],
        [
          "Refresh",
          "Replacement with newer or alternative technology."
        ],
        [
          "Resale credit",
          "Offset for proceeds from reallocated capacity."
        ],
        [
          "Acceleration",
          "Making future amounts immediately due under defined conditions."
        ]
      ],
      "media": [
        [
          "dcd",
          "Choose an investment broadcast on delivery and contracted capacity."
        ],
        [
          "acquired3",
          "Listen to a segment on rapid technology changes and identify obsolescence risk."
        ]
      ],
      "read": [
        "core",
        "Review CoreWeave's committed-contract and debt disclosures; research UCC §2-718 where applicable and Restatement (Second) of Contracts §356."
      ],
      "case": "Five-year deal for 4,096 GPUs at $2.50/hour, full commitment. After two years customer needs a different architecture. Provider demands all future fees despite potential resale. Model gross remaining exposure and propose a negotiated exit.",
      "draft": "Draft ramp, refresh, substitution, resale and termination payment clauses with a clear calculation and no duplicate recovery.",
      "negotiate": "Provider wants a bankable floor; customer wants a technology refresh option. Trade a defined refresh window and price adjustment for predictable minimum revenue.",
      "key": "Using 720 hours/month, remaining 36 months gross is $265,420,800 before adjustments. Actual enforceability and recoverability depend on contract and law. Consider avoided costs, resale, discounted value, termination cause, and whether capacity is actually available.",
      "review": [
        "Avoid double recovery when reserved capacity is resold after early exit.",
        "Remaining committed fees are reduced by net receipts from resale of the same capacity for overlapping periods. Only documented incremental resale costs are deductible. Supplier provides quarterly statements and refunds overpayments within 15 days.",
        true,
        "Matching capacity and periods identifies overlap. The deduction rule and refund deadline make later recoveries count. This does not settle enforceability of the exit charge.",
        "Keep the credit. Consider an audit right and a duty to market unused capacity.",
        "The supplier transfers capacity to an affiliate below market. How should value be measured?"
      ]
    },
    "15": {
      "n": 15,
      "title": "Liability, indemnification and remedies",
      "question": "What losses can actually be recovered?",
      "quiz": [
        {
          "q": "Are replacement compute costs always consequential?",
          "options": [
            "Always uncapped",
            "Yes",
            "No; law and wording matter"
          ],
          "correct": 2,
          "explanation": "Classification and recovery depend on context."
        },
        {
          "q": "Does a carve-out from the cap automatically remove a damages exclusion?",
          "options": [
            "No; reconcile both",
            "Yes",
            "Only if indemnified"
          ],
          "correct": 0,
          "explanation": "The two limitations can operate independently."
        },
        {
          "q": "What is the best way to protect a defined first-party cost?",
          "options": [
            "Add a recital",
            "Expressly address recoverability, exclusions and cap",
            "Rely on the word indemnity"
          ],
          "correct": 1,
          "explanation": "Draft all relevant limitations consistently."
        },
        {
          "q": "A cap carve-out covers confidentiality, but the damages exclusion separately excludes lost data. Weights are stolen. What is the key drafting issue?",
          "options": [
            "Use the word indemnity and assume first-party recovery is unlimited.",
            "The cap carve-out necessarily overrides every exclusion.",
            "Address recoverability of defined data-related costs and both the cap and damages exclusion expressly."
          ],
          "correct": 2,
          "explanation": "Separate limitations can independently bar recovery."
        }
      ],
      "theory": "Compute failures can waste paid hours, destroy checkpoints, delay launch and cause downstream claims. The size of loss may far exceed monthly fees. Providers need bounded risk and insurable exposure; customers need meaningful recovery and continuity. Classify losses carefully rather than treating every economic loss as consequential.",
      "engineering": "A failed training job may require restarting from the last valid checkpoint; the lost compute depends on elapsed work, cluster size and rate. Replacement compute may cost more and require migration. Causation can involve customer code, network, storage and hardware; preserve logs and incident evidence. Avoid claiming that every lost GPU-hour represents lost profit.",
      "law": "Analyze direct/consequential classification, foreseeability, certainty, causation, mitigation, cap scope, exclusions, carve-outs, supercaps, exclusive remedies and indemnities. Indemnity often covers third-party claims, but wording controls. Expressly identify recoverable first-party costs and their cap treatment. Review governing-law treatment of gross negligence, willful misconduct and limited remedies; do not assume universal rules.",
      "terms": [
        [
          "Direct damages",
          "Losses arising directly under applicable law and contract."
        ],
        [
          "Consequential damages",
          "Special or indirect losses as legally characterized."
        ],
        [
          "Supercap",
          "Higher negotiated liability limit for specified claims."
        ],
        [
          "Cover",
          "Substitute performance or purchase costs, subject to applicable law."
        ],
        [
          "Indemnity",
          "Contractual allocation of defined claims/losses."
        ],
        [
          "Exclusive remedy",
          "Specified remedy displacing others within its scope."
        ]
      ],
      "media": [
        [
          "stanford",
          "Review distributed training/parallelism segments; explain how an interruption wastes compute."
        ],
        [
          "dcd",
          "Select an operations reliability discussion; identify evidence needed to prove loss."
        ]
      ],
      "read": [
        "ucc",
        "Read §2-719 where relevant; research Hadley v. Baxendale (1854), Kenford Co. v. County of Erie, 73 N.Y.2d 312 (1989), and Chatlos Systems, 635 F.2d 1081 (3d Cir. 1980). Verify governing-law applicability."
      ],
      "case": "Provider negligence destroys a checkpoint. Customer claims $8m wasted compute, $2m replacement premium and $15m lost downstream revenue. Cap is three months' fees ($3m); exclusions include lost data and consequential damages. Analyze each category and remedies.",
      "draft": "Draft a liability clause preserving defined reasonable wasted compute, replacement and restoration costs, specifying cap treatment, no double recovery and separate third-party indemnity.",
      "negotiate": "Provider offers a $3m cap; customer demands unlimited lost profits. Negotiate a targeted supercap or express direct-cost categories plus chronic failure exit.",
      "key": "No automatic recovery. Examine exclusions including lost data, causation, foreseeability, certainty and cap. Expressly agreed cost categories can reduce classification disputes but must be reconciled with exclusions and cap. Downstream lost revenue may be excluded or difficult to prove. Indemnity scope and insurance are separate.",
      "review": [
        "Preserve damages for a separate confidentiality breach during an outage.",
        "Service credits are Customer’s exclusive remedy for all claims arising from or related to an availability incident.",
        false,
        "Related-to language invites an argument that a simultaneous disclosure is swept into the exclusive remedy even if it violates a separate duty.",
        "Limit exclusivity to failure of the uptime metric alone and expressly preserve confidentiality claims. Reconcile the damages cap and exclusions.",
        "Would the cost of notifying affected users be recoverable?"
      ]
    },
    "16": {
      "n": 16,
      "title": "Orchestration and managed platforms",
      "question": "Who operates the software layer?",
      "quiz": [
        {
          "q": "Which component coordinates workload placement?",
          "options": [
            "Landlord",
            "HBM",
            "Scheduler"
          ],
          "correct": 2,
          "explanation": "Schedulers allocate resources according to policy."
        },
        {
          "q": "Can healthy nodes coexist with unusable managed service?",
          "options": [
            "Yes",
            "Only with no network",
            "No"
          ],
          "correct": 0,
          "explanation": "Control-plane failures may block jobs."
        },
        {
          "q": "What should shared responsibility specify?",
          "options": [
            "Only customer duties",
            "Only provider branding",
            "Control and obligations by component"
          ],
          "correct": 2,
          "explanation": "Allocation must reflect actual control."
        },
        {
          "q": "A managed scheduler upgrade breaks customer containers using a previously supported version. Which evidence is most relevant?",
          "options": [
            "Only the customer's invoice amount.",
            "Only GPU serial numbers.",
            "Supported-version commitments, change notice, logs, compatibility testing and causal attribution."
          ],
          "correct": 2,
          "explanation": "The issue concerns managed software compatibility and change control."
        }
      ],
      "theory": "Orchestration turns physical capacity into deployable workloads. Managed platforms may control scheduling, images, autoscaling, monitoring and networking. A customer may receive functioning hardware but no ability to schedule jobs if the control plane fails. Platform dependence can increase switching costs and create distinct service obligations. Fourth Edition required clinic: Follow the data I — control plane, data plane and supporting services. Complete the Required clinics tab before marking this week complete.",
      "engineering": "Kubernetes manages containerized workloads through a control plane and worker nodes; Slurm schedules jobs in HPC environments. Containers package software dependencies; drivers and host kernels still matter. Schedulers allocate resources based on policy, priority and placement. Autoscaling adds or removes capacity within constraints. Observability uses logs, metrics and traces.",
      "law": "Use a shared-responsibility matrix across hardware, firmware, OS, drivers, containers, scheduler, control plane, customer code and data. Define platform availability, support, change notice, version compatibility, API stability, portability, license compliance and customer-caused exclusions. Distinguish managed operation from mere software access.",
      "terms": [
        [
          "Kubernetes",
          "Container orchestration system."
        ],
        [
          "Slurm",
          "Workload manager/scheduler."
        ],
        [
          "Container",
          "Packaged application and dependencies sharing host kernel."
        ],
        [
          "Control plane",
          "Coordination and management components."
        ],
        [
          "Data plane",
          "Components carrying or executing workload traffic."
        ],
        [
          "Autoscaling",
          "Dynamic resource adjustment."
        ],
        [
          "TLS termination",
          "Point at which encrypted transport is decrypted."
        ],
        [
          "Data lineage",
          "Record of the origin, movement and transformation of data."
        ],
        [
          "Telemetry",
          "Operational measurements, logs and traces; may include sensitive fields."
        ]
      ],
      "media": [
        [
          "kube",
          "Use Kubernetes Basics interactive tutorial; map the control plane and workers."
        ],
        [
          "nvidia",
          "Choose a scheduling or managed AI platform session; identify responsibility boundaries."
        ]
      ],
      "read": [
        "kube",
        "Read Kubernetes concepts/architecture and Slurm documentation; research relevant open-source license terms for a chosen component."
      ],
      "case": "GPU nodes remain healthy, but scheduler fails to allocate jobs for eight hours. Provider SLA measures only node uptime. Customer manages its containers, not scheduler. Identify gap and proposed remedy.",
      "draft": "Create a RACI-style responsibility matrix and control-plane SLA with change management, incident attribution and portability.",
      "negotiate": "Provider needs to upgrade platform versions; customer needs stable drivers and APIs. Negotiate notice, supported versions, rollback and emergency exceptions.",
      "key": "Node uptime does not measure scheduler usability. Determine whether MSA promises managed scheduling and what exclusions apply. Add control-plane and job allocation commitments, responsibility matrix and compatibility/change provisions.",
      "review": [
        "Require approval of routine orchestrator upgrades that can evict jobs.",
        "Provider shall give prior notice of all scheduled updates affecting active workloads.",
        false,
        "Notice allows the provider to proceed over objection. A scheduler drain can destroy progress even if hardware stays online.",
        "Require affirmative approval of the maintenance window, verified checkpoints and rollback criteria. Narrow emergency exceptions.",
        "An actively exploited vulnerability demands immediate patching. Define emergency authority."
      ]
    },
    "17": {
      "n": 17,
      "title": "AI model training",
      "question": "How do you protect work in progress?",
      "quiz": [
        {
          "q": "What does a checkpoint preserve?",
          "options": [
            "Utility tariff",
            "Training state",
            "Only the final text output"
          ],
          "correct": 1,
          "explanation": "It supports resuming a training job."
        },
        {
          "q": "RPO and RTO measure what?",
          "options": [
            "Identical metrics",
            "GPU generation",
            "Data loss tolerance and restoration time"
          ],
          "correct": 2,
          "explanation": "They address different recovery dimensions."
        },
        {
          "q": "Should infrastructure performance guarantee model convergence?",
          "options": [
            "Only if prepaid",
            "Always",
            "Not absent control and express agreement"
          ],
          "correct": 2,
          "explanation": "Model outcome depends on many customer-controlled variables."
        },
        {
          "q": "A storage SLA guarantees availability but not durability or restoration. Customer needs recovery within four hours after a corrupt checkpoint. What is the most direct protection?",
          "options": [
            "Agreed backup ownership, restore testing, RPO/RTO and attributable loss remedies.",
            "A higher storage availability percentage alone.",
            "A warranty that model training always converges."
          ],
          "correct": 0,
          "explanation": "Recovery requires distinct obligations beyond uptime."
        }
      ],
      "theory": "Training is a long-running computational process that updates model parameters. The infrastructure provider can support workload execution without controlling convergence or model quality. Large training runs make interruptions expensive; checkpoint strategy and restart capability are central commercial concerns. Different parallelism strategies create different sensitivity to failures.",
      "engineering": "Data parallelism splits examples across replicas; tensor parallelism splits computations; pipeline parallelism distributes layers or stages. Collective operations synchronize state. Checkpoints persist model and optimizer state, sometimes other execution metadata. A valid checkpoint must be restorable, not merely present. RPO and RTO measure distinct recovery objectives.",
      "law": "Define reference workload, infrastructure commitments, storage durability, checkpoint responsibilities, backup, recovery, incident response and portability. Allocate model code, training data and configuration risks. Preserve customer ownership and confidentiality of weights/checkpoints. Specify remedies for attributable lost compute without guaranteeing model convergence or accuracy.",
      "terms": [
        [
          "Pretraining",
          "Initial large-scale parameter learning."
        ],
        [
          "Fine-tuning",
          "Further training for a specific objective."
        ],
        [
          "Tensor parallelism",
          "Splitting tensor operations across devices."
        ],
        [
          "Checkpoint",
          "Persisted training state."
        ],
        [
          "RPO",
          "Maximum targeted data loss in time."
        ],
        [
          "RTO",
          "Target time to restore service."
        ]
      ],
      "media": [
        [
          "stanford",
          "Watch parallelism and scaling lectures; draw a training run and checkpoint path."
        ],
        [
          "gpu",
          "Select a distributed training lecture; explain failure propagation."
        ]
      ],
      "read": [
        "nccl",
        "Review collective communication tests and MLCommons training benchmark descriptions; compare a reference workload with actual model convergence."
      ],
      "case": "A 1,024-GPU job at $3/hour loses six hours of progress after storage corruption. Customer checkpointed every hour but backups were not restorable. Determine raw wasted compute, responsibility and remedies.",
      "draft": "Draft a training continuity exhibit with checkpoint ownership, backup/restore tests, RPO/RTO, access, evidence and defined wasted-compute remedy.",
      "negotiate": "Provider offers storage availability only; customer wants restoration commitments. Negotiate responsibility for backup configuration and a tested recovery target.",
      "key": "Six hours × 1,024 × $3 = $18,432 raw compute, before other costs. Investigate checkpoint validity, configuration, storage obligations, cause and actual recovery. RPO/RTO and restoration tests are more meaningful than mere storage uptime.",
      "review": [
        "Avoid paying twice for compute lost after a provider-caused interruption.",
        "Provider credits verified GPU-hours repeated solely to return to the last completed training step before a Provider-caused interruption, at the original rate, against the next invoice or in cash at term end.",
        true,
        "The baseline is the pre-failure step. Replaying from checkpoint 800 to step 950 qualifies, while fresh training beyond 950 does not.",
        "Keep the replay measure. Agree on checkpoint logs and reconcile any overlapping downtime credit.",
        "The checkpoint is corrupt because customer code failed. How does causation change?"
      ]
    },
    "18": {
      "n": 18,
      "title": "Model development and IP",
      "question": "Who owns the valuable artifacts?",
      "quiz": [
        {
          "q": "Does open-weight automatically mean unrestricted use?",
          "options": [
            "Only for research",
            "Yes",
            "No; read the license"
          ],
          "correct": 2,
          "explanation": "Weight access and license rights are distinct."
        },
        {
          "q": "What is an adapter?",
          "options": [
            "A legal indemnity",
            "Additional model parameters that modify behavior",
            "A power cable only"
          ],
          "correct": 1,
          "explanation": "Adapters can be valuable separately from base weights."
        },
        {
          "q": "Does a contract create copyright where law does not?",
          "options": [
            "Yes",
            "No",
            "Only if exclusive"
          ],
          "correct": 1,
          "explanation": "Contract allocation and statutory IP rights differ."
        },
        {
          "q": "A provider wants to use aggregated telemetry to improve its services. Customer prohibits training on its proprietary data. Which compromise is most precise?",
          "options": [
            "Allow all data use if labeled aggregated.",
            "Permit defined non-identifying operational metrics, prohibit reconstruction and model training on customer artifacts, and specify retention.",
            "Ban all operational monitoring including security logs."
          ],
          "correct": 1,
          "explanation": "Narrowly defined operational use can coexist with strong data restrictions."
        }
      ],
      "theory": "Model development combines pre-existing models, training data, code, compute and new artifacts. Ownership is not a single question: copyright, trade secrets, contract licenses and third-party restrictions may apply differently. Open weights do not necessarily mean unrestricted open-source licensing. Commercial use depends on the rights chain. Fourth Edition required clinic: The right to leave I — model assets, ownership and portability. Complete the Required clinics tab before marking this week complete.",
      "engineering": "Weights encode learned parameters; adapters can modify behavior without retraining all weights. Embeddings represent data numerically. Fine-tuning changes parameters or adapters; synthetic data is generated rather than directly collected. Logs and telemetry may contain sensitive inputs or outputs. Model extraction and unauthorized access can compromise trade secrets.",
      "law": "Allocate background IP, customer data, weights, adapters, outputs, telemetry and feedback separately. Grant only processing licenses needed for services; define no-training/no-improvement restrictions and exceptions. Analyze third-party model/data licenses, copyrightability, trade-secret protection, indemnity and deletion. Do not promise exclusive ownership of material that may lack copyright protection or be subject to third-party rights.",
      "terms": [
        [
          "Weights",
          "Learned model parameters."
        ],
        [
          "Adapter",
          "Learned customization dependent on a compatible base model."
        ],
        [
          "Embedding",
          "Numerical representation of data."
        ],
        [
          "Open weights",
          "Available parameters subject to license terms."
        ],
        [
          "Synthetic data",
          "Generated data."
        ],
        [
          "Telemetry",
          "Operational measurements and logs."
        ],
        [
          "Optimizer state",
          "Training state used by optimization algorithms, often needed to resume training."
        ],
        [
          "Artifact manifest",
          "Inventory of exported files, dependencies, versions and checksums."
        ]
      ],
      "media": [
        [
          "stanford",
          "Watch data and fine-tuning lectures; list the artifacts produced."
        ],
        [
          "nvidia",
          "Choose an open-model development session; distinguish weights from license rights."
        ]
      ],
      "read": [
        "copyright",
        "Review U.S. Copyright Office AI reports and a specific model license; identify restrictions on commercial use, distribution and derivative models."
      ],
      "case": "Customer fine-tunes a third-party model using proprietary data on rented GPUs. Provider claims rights to all improvements and telemetry; base license restricts some uses. Identify ownership, license and confidentiality gaps.",
      "draft": "Draft a data/IP clause allocating background rights, customer artifacts, limited processing license, no training, telemetry limits, third-party terms and deletion.",
      "negotiate": "Provider wants aggregated operational analytics; customer prohibits model training. Define genuinely non-identifying operational metrics and prohibit reconstruction or use of confidential artifacts.",
      "key": "Separate base-model license, customer data, adapters, weights, outputs and telemetry. Contractual ownership is subject to existing rights and applicable law. Narrow provider license to service delivery; define permitted analytics, no training, confidentiality, retention and deletion.",
      "review": [
        "Prevent use of customer examples to improve any other model.",
        "Customer owns all inputs and outputs. Provider may use service data for product improvement.",
        false,
        "Ownership can coexist with a broad license. If service data includes examples, the improvement permission may defeat the restriction.",
        "Exclude inputs, outputs and derivatives from improvement rights and prohibit training, tuning and evaluation for other models, including by subprocessors.",
        "Does the restriction cover human preference labels?"
      ]
    },
    "19": {
      "n": 19,
      "title": "Inference infrastructure",
      "question": "What does a responsive endpoint actually require?",
      "quiz": [
        {
          "q": "Which metric measures delay before response begins?",
          "options": [
            "GPU count",
            "PUE",
            "TTFT"
          ],
          "correct": 2,
          "explanation": "TTFT measures first-token delay."
        },
        {
          "q": "Can average latency pass while p95 fails?",
          "options": [
            "No",
            "Yes",
            "Only if endpoint is down"
          ],
          "correct": 1,
          "explanation": "Tail latency can be much worse than average."
        },
        {
          "q": "Which factor should a latency SLA define?",
          "options": [
            "Only model name",
            "Only invoice date",
            "Prompt/output lengths and concurrency"
          ],
          "correct": 2,
          "explanation": "Workload profile affects performance."
        },
        {
          "q": "A p95 TTFT SLA excludes requests exceeding agreed context length. Provider removes all timed-out requests from its sample. What is the strongest response?",
          "options": [
            "Count every request regardless of the agreed workload envelope.",
            "Timeouts never matter because no first token exists.",
            "Define eligible requests, treatment of timeouts/errors and separate error-rate metric so failed requests cannot distort performance."
          ],
          "correct": 2,
          "explanation": "Measurement design must prevent survivorship bias while respecting agreed conditions."
        }
      ],
      "theory": "Inference turns trained models into production responses. Customers care about latency, throughput, reliability and cost, not necessarily GPU count. Interactive chat, batch jobs and real-time agents have different performance profiles. A reachable endpoint can still fail the commercial purpose through slow responses or rate limiting.",
      "engineering": "Prefill processes input context; decode generates output tokens. TTFT measures delay to first token; inter-token latency measures spacing between output tokens; end-to-end latency includes the entire response. Batching improves throughput but can increase waiting. KV cache reduces repeated attention work and consumes memory. Percentiles reveal tail latency; p95 is a threshold at or below which roughly 95% of observations fall under the specified method.",
      "law": "Define model/version, prompt and output lengths, concurrency, region, measurement boundary, streaming, warm/cold conditions, errors, rate limits and percentile method. Specify throughput and latency separately; exclude only agreed out-of-profile traffic. Include evidence, credits, chronic failure rights and change control. Avoid averages that mask tail failures.",
      "terms": [
        [
          "Prefill",
          "Processing input tokens before generation."
        ],
        [
          "Decode",
          "Generating output tokens."
        ],
        [
          "TTFT",
          "Time to first token."
        ],
        [
          "ITL",
          "Inter-token latency."
        ],
        [
          "KV cache",
          "Stored attention key/value state."
        ],
        [
          "p95",
          "95th percentile of defined observations."
        ],
        [
          "Goodput",
          "Useful throughput satisfying a defined service objective."
        ],
        [
          "Speculative decoding",
          "Generating candidate tokens and verifying them to accelerate decoding."
        ],
        [
          "Quantization",
          "Representing model values at lower precision; may affect quality."
        ],
        [
          "Continuous batching",
          "Scheduling requests together dynamically during generation."
        ],
        [
          "PTU",
          "Provisioned throughput unit; a vendor-defined capacity denomination, not a universal GPU or token quantity."
        ],
        [
          "Normalized TPM",
          "Weighted token throughput accounting across uncached input, cached input and output."
        ],
        [
          "Admission control",
          "Rules deciding whether requests enter the serving system, queue or are throttled."
        ],
        [
          "TPOT",
          "Time per output token, commonly excluding first-token delay; define the exact method."
        ],
        [
          "429",
          "HTTP response commonly used for rate limiting; distinguish eligible throttling from out-of-profile requests."
        ],
        [
          "Replica",
          "A serving copy of a model, potentially spread across multiple GPUs."
        ]
      ],
      "media": [
        [
          "stanford",
          "Watch inference lecture (2025 lecture 10); explain prefill versus decode."
        ],
        [
          "nvidia",
          "Choose an inference serving or performance session; identify batching trade-offs."
        ]
      ],
      "read": [
        "vllm",
        "Review vLLM serving and benchmarking documentation; compare MLCommons inference scenarios and their measurement conditions."
      ],
      "case": "Endpoint uptime is 100%; p95 TTFT is 4 seconds against a 1-second target at agreed concurrency. Provider cites average TTFT of 0.8 seconds and long prompts. Analyze the breach and necessary measurement evidence.",
      "draft": "Draft an inference SLA with p95 TTFT, inter-token latency, error rate, throughput, workload profile, measurement method, exclusions and remedies.",
      "negotiate": "Provider cannot guarantee latency for unlimited context and traffic. Customer accepts a defined envelope but requires burst handling and notice of throttling.",
      "key": "Average does not satisfy a p95 obligation. Determine whether observations meet agreed prompt length, concurrency, region and measurement boundary. Require raw or auditable percentile data and defined treatment of errors/timeouts. Negotiate workload envelopes and separate burst commitments.",
      "review": [
        "Protect interactive users from slow first responses.",
        "Average generation speed shall exceed 50 tokens per second after generation begins.",
        false,
        "The clock starts after queuing and prompt processing. Fast generation can follow a long silent wait, and an average can hide outliers.",
        "Set a p95 time-to-first-token limit from gateway receipt by region and prompt band, counting timeouts as failures.",
        "Streaming begins with an empty event. What counts as the first token?"
      ]
    },
    "20": {
      "n": 20,
      "title": "Inference economics and APIs",
      "question": "How do you buy outcomes rather than GPUs?",
      "quiz": [
        {
          "q": "Are tokens always equivalent to words?",
          "options": [
            "Only in English",
            "Yes",
            "No"
          ],
          "correct": 2,
          "explanation": "Tokenization is model-dependent."
        },
        {
          "q": "What is the baseline bill in the case?",
          "options": [
            "$4,000",
            "$400",
            "$200"
          ],
          "correct": 1,
          "explanation": "100 × $2 + 20 × $10."
        },
        {
          "q": "Which clause directly addresses model retirement?",
          "options": [
            "Equipment lien",
            "Deprecation and migration",
            "Rack density"
          ],
          "correct": 1,
          "explanation": "It preserves continuity at the API layer."
        },
        {
          "q": "A provider substitutes a new model with lower latency but materially different output behavior. Which provision most directly addresses this?",
          "options": [
            "A lower token price alone.",
            "A GPU hardware warranty.",
            "Version pinning or defined equivalence tests, notice, migration and exit rights."
          ],
          "correct": 2,
          "explanation": "Model compatibility and output behavior are distinct from latency and price."
        }
      ],
      "theory": "Inference may be priced per input/output token, request, reserved throughput or dedicated endpoint. Cache discounts, batch pricing and routing affect effective cost. A customer building a product on an API needs predictability, continuity and version stability. A provider may need flexibility to retire models or manage traffic. Fourth Edition required clinic: The right to leave III — migration economics and contractual return windows. Complete the Required clinics tab before marking this week complete.",
      "engineering": "Tokens are model-specific units, not fixed words. Output generation and long contexts consume resources differently. Provisioned throughput reserves defined processing capacity; serverless capacity may be pooled. Model routing can change quality, latency and data processing locations. Rate limits and concurrency limits are separate from total spend.",
      "law": "Define metering, tokenizer/model version, cache treatment, billing disputes, spend limits, overage, pricing notice, minimum commitments, model substitution, deprecation, version pinning, migration and suspension. Clarify output rights and provider dependencies. Reserve remedies for material adverse changes, not every routine update.",
      "terms": [
        [
          "Token",
          "Model-specific text or data unit."
        ],
        [
          "Provisioned throughput",
          "Reserved processing capacity under defined terms."
        ],
        [
          "Serverless inference",
          "Provider-managed pooled serving capacity."
        ],
        [
          "Rate limit",
          "Maximum requests/tokens over a defined interval."
        ],
        [
          "Version pinning",
          "Commitment to a specified model version."
        ],
        [
          "Deprecation",
          "Planned retirement of a model or API."
        ],
        [
          "Consumption credit",
          "Billing denomination drawn down by qualifying metered usage."
        ],
        [
          "True-up",
          "Reconciliation payment or adjustment against a contractual minimum."
        ],
        [
          "Pass-through cost",
          "Separately allocated third-party cost; define approval, evidence and markup."
        ],
        [
          "Stranded capacity",
          "Committed upstream resources not monetized or otherwise used."
        ],
        [
          "Discount clawback",
          "Recovery of a previously granted discount upon a specified trigger."
        ],
        [
          "Contribution margin",
          "Revenue less defined attributable costs; not necessarily net profit."
        ],
        [
          "SKU conversion schedule",
          "Contractual mapping from metered product usage to a common billing unit."
        ],
        [
          "Egress",
          "Outbound data transfer."
        ],
        [
          "Return window",
          "Period during which export access remains available."
        ],
        [
          "Effective throughput",
          "Actual sustained transfer rate, after overhead and bottlenecks."
        ]
      ],
      "media": [
        [
          "stanford",
          "Watch inference lecture; identify what drives cost."
        ],
        [
          "nvidia",
          "Choose a model serving optimization session; compare throughput and latency trade-offs."
        ]
      ],
      "read": [
        "vllm",
        "Review serving docs; compare two public model API pricing/terms pages, recording date, model and billing units. Do not assume public prices are negotiated terms."
      ],
      "case": "Customer uses 100m input tokens at $2/million and 20m output tokens at $10/million. Provider announces 50% price increase and model retirement in 30 days. Calculate baseline and new cost; assess continuity and exit rights.",
      "draft": "Draft pricing protection, metering/audit, spend cap, deprecation notice, version migration, material degradation and termination provisions.",
      "negotiate": "Provider needs to retire unsafe or obsolete models; customer needs 180-day migration. Negotiate ordinary notice, narrow emergency exceptions and substitute support.",
      "key": "Baseline $400; new $600 if both rates rise 50%. Actual rights depend on pricing and change clauses. Require version notice, compatibility/migration, defined emergency exceptions, transparent metering and exit/refund for material adverse changes.",
      "review": [
        "Exclude duplicate token charges on automatic provider retries.",
        "For each request ID, bill input once and only output tokens delivered to Customer, counted once by sequence position. Provider retries must preserve the original ID. Itemized logs accompany each invoice.",
        true,
        "Stable IDs group attempts and sequence positions prevent duplicate streamed output charges. Repeating a word at a new position still counts.",
        "Keep the rule. Specify delivery evidence and a reconciliation period.",
        "The client retries with a new ID after a timeout. Is it covered?"
      ]
    },
    "21": {
      "n": 21,
      "title": "AI applications and agents",
      "question": "How does upstream risk become downstream liability?",
      "quiz": [
        {
          "q": "What does RAG do?",
          "options": [
            "Retrieves context to augment generation",
            "Finances GPUs",
            "Guarantees truth"
          ],
          "correct": 0,
          "explanation": "Retrieval can improve context but does not guarantee correctness."
        },
        {
          "q": "Which control most directly limits unauthorized high-impact actions?",
          "options": [
            "Human approval and least privilege",
            "Higher GPU count",
            "Longer context alone"
          ],
          "correct": 0,
          "explanation": "Permissions and approvals constrain execution."
        },
        {
          "q": "Does upstream uptime prove downstream product performance?",
          "options": [
            "Only for agents",
            "Yes",
            "No"
          ],
          "correct": 2,
          "explanation": "Product behavior depends on multiple layers."
        },
        {
          "q": "A customer configures an agent with broad tool permissions, despite vendor documentation recommending approval. A loss occurs. What is the best analysis?",
          "options": [
            "Customer is automatically liable for every loss involving its configuration.",
            "Analyze agreed responsibility, actual controls, warnings, configuration, causation and applicable duties.",
            "Vendor is automatically liable for all model outputs."
          ],
          "correct": 1,
          "explanation": "Responsibility depends on facts, contractual allocation and applicable law."
        }
      ],
      "theory": "AI applications combine model APIs, retrieval, tools, workflows and user interfaces. Agents may take actions rather than merely produce text. Downstream customers may expect accuracy, availability, confidentiality and authorized execution that upstream providers do not guarantee. The application vendor must distinguish controllable product behavior from model limitations.",
      "engineering": "RAG retrieves external information to augment prompts; tool calling lets a model request external actions; a harness coordinates instructions, tools, memory and execution. Permissions, human approval and audit logs constrain actions. Model outputs can be incorrect even when infrastructure operates perfectly. Multi-model routing adds dependencies and data flows.",
      "law": "Draft scope, acceptable use, human oversight, authorization, output limitations, security, data rights, support and incident response. Analyze applicable product liability, negligence, contract and regulatory theories; do not assume disclaimers defeat all claims. Map downstream warranties and indemnities to upstream terms and operational controls. Require appropriate approval for consequential actions.",
      "terms": [
        [
          "RAG",
          "Retrieval-augmented generation."
        ],
        [
          "Tool calling",
          "Model requests to invoke external functions."
        ],
        [
          "Agent harness",
          "Software coordinating model, tools and execution."
        ],
        [
          "Human-in-the-loop",
          "Human review or approval at defined steps."
        ],
        [
          "Hallucination",
          "Unsupported or incorrect generated content."
        ],
        [
          "Least privilege",
          "Minimum permissions needed for a task."
        ]
      ],
      "media": [
        [
          "nvidia",
          "Choose an agentic AI production session; identify approval and runtime boundaries."
        ],
        [
          "stanford",
          "Review evaluation or alignment lectures; distinguish model quality from infrastructure reliability."
        ]
      ],
      "read": [
        "nistai",
        "Read NIST AI RMF functions; compare a public model API's use restrictions with a hypothetical enterprise application warranty."
      ],
      "case": "An agent uses a third-party model and sends an unauthorized purchase order after interpreting ambiguous instructions. Upstream API was available and disclaims output accuracy. Enterprise customer seeks losses. Identify technical controls, contractual duties and upstream recourse.",
      "draft": "Draft authorization, approval, logging, customer configuration, output limitations and incident response provisions for an enterprise agent.",
      "negotiate": "Customer wants guaranteed accurate autonomous actions; vendor offers human approval for high-impact transactions and defined functional warranties. Negotiate scope and risk.",
      "key": "Availability is not accuracy or authorization. Analyze permissions, design, instructions, approval, logs, causation and actual contractual duties. Upstream disclaimer may leave vendor exposure. Use operational controls and tailored warranties rather than blanket disclaimers.",
      "review": [
        "Stop an agent from committing customer funds without human approval.",
        "The agent shall seek confirmation before making material purchases.",
        false,
        "Seeking permission does not require receiving it. Materiality also leaves small recurring charges outside the control.",
        "Block payment calls until an authorized human approves the specific payee, amount and transaction. Expire approvals and log execution.",
        "Can the agent split one order across several transactions?"
      ]
    },
    "22": {
      "n": 22,
      "title": "Security, privacy and regulation",
      "question": "Which obligations follow the data and hardware?",
      "quiz": [
        {
          "q": "Is all customer data personal data?",
          "options": [
            "Only weights",
            "Yes",
            "No"
          ],
          "correct": 2,
          "explanation": "Confidential assets can be nonpersonal."
        },
        {
          "q": "What should export diligence assess?",
          "options": [
            "Only GPU count",
            "Only invoice currency",
            "Classification, destination, end user and end use"
          ],
          "correct": 2,
          "explanation": "Controls depend on multiple transaction facts and current rules."
        },
        {
          "q": "Does dedicated hardware eliminate privileged access risk?",
          "options": [
            "No",
            "Only with encryption",
            "Yes"
          ],
          "correct": 0,
          "explanation": "Management access and other risks remain."
        },
        {
          "q": "An export-controlled accelerator is hosted domestically but remotely accessed by an overseas customer. Which approach is most defensible?",
          "options": [
            "Domestic hosting always eliminates export issues.",
            "Remote access is always prohibited.",
            "Check current classification, access arrangement, end user, end use, location and applicable rules with specialist counsel."
          ],
          "correct": 2,
          "explanation": "The legal analysis is transaction-specific and rules can change."
        }
      ],
      "theory": "Security spans physical facilities, privileged infrastructure access, tenant isolation, software supply chains and application data. Customer data includes more than personal data: weights, checkpoints and proprietary logs may be highly valuable. Regulatory obligations depend on jurisdiction, role, end use, location and actual data flows. Export rules can change rapidly. Fourth Edition required clinic: Follow the data II — residency, subprocessors and security. Complete the Required clinics tab before marking this week complete.",
      "engineering": "Map data at rest, in transit and in use; identify encryption, keys, privileged access, backups, memory/storage sanitization, logging and subprocessors. Shared hardware can create isolation risks; dedicated hardware still has management access. Incident detection, containment, forensic preservation and recovery require clear responsibility.",
      "law": "Assess GDPR roles, Article 28 and transfers; applicable U.S. state and sector privacy law; EU AI Act role and scope; EAR classification, destination, end user/end use and sanctions. Verify current official rules for each transaction. Draft security exhibit, DPA, data residency, incident notice, subprocessor controls, audit, deletion, cooperation and cap/exclusion treatment. Cover confidential data incidents even without personal data.",
      "terms": [
        [
          "Controller",
          "Determines purposes and means under GDPR framework."
        ],
        [
          "Processor",
          "Processes personal data on controller's behalf."
        ],
        [
          "Subprocessor",
          "Processor engaged by another processor."
        ],
        [
          "Tenant isolation",
          "Separation of customers' resources/data."
        ],
        [
          "EAR",
          "U.S. Export Administration Regulations."
        ],
        [
          "Data residency",
          "Contractual or regulatory location requirements for specified activities."
        ],
        [
          "Control plane",
          "Management and orchestration layer."
        ],
        [
          "Data plane",
          "Path that processes or transports workload data."
        ],
        [
          "Embedding",
          "Numerical representation of input content."
        ],
        [
          "Fourth-party model",
          "Model provider used by a service provider or its subcontractor."
        ],
        [
          "Remote access",
          "Access to data from another location, potentially relevant to transfer rules."
        ],
        [
          "Zero data retention",
          "Defined promise not to retain specified data, subject to stated scope and exceptions."
        ]
      ],
      "media": [
        [
          "nvidia",
          "Choose an AI infrastructure security session; identify privileged access risks."
        ],
        [
          "zero",
          "Select a regulation or infrastructure risk episode; distinguish policy discussion from binding law."
        ]
      ],
      "read": [
        "bis",
        "Check current BIS advanced computing/export guidance and official EAR text; read GDPR Arts. 28, 32, 33 and Chapter V, and EU AI Act scope. Use official current sources, not historical summaries."
      ],
      "case": "A provider exposes proprietary training weights and logs to another tenant; no personal data is confirmed. DPA notice applies only to personal data, MSA caps all claims, and confidentiality is excluded from consequential damages carve-outs. Analyze protections and draft fixes.",
      "draft": "Draft a security incident definition covering customer data and confidential assets, notice/cooperation, investigation, restoration, subprocessor responsibility and coordinated liability treatment.",
      "negotiate": "Provider wants notification only after confirmed personal data breach; customer needs early notice of material suspected unauthorized access. Negotiate staged notice and evidence-based updates.",
      "key": "DPA may not cover nonpersonal assets. Analyze confidentiality/security obligations, incident definition, causation, cap and exclusions separately. Extend incident duties to customer data and weights, preserve regulatory timing, and coordinate remedies. Verify export/privacy/AI rules at transaction date.",
      "review": [
        "Obtain early warning of suspected unauthorized access within 24 hours of awareness.",
        "Provider shall notify Customer within 24 hours after confirming a reportable personal data breach.",
        false,
        "Confirmation and reportability delay the clock. Access to confidential model weights alone might never trigger it.",
        "Start at awareness of reasonably suspected unauthorized access to covered systems or data. Require initial facts and rolling updates independent of statutory reporting.",
        "A subprocessor sees the alert first. Whose awareness counts?"
      ]
    },
    "23": {
      "n": 23,
      "title": "Advanced negotiation and vertical risk",
      "question": "Can the promises be supported across the stack?",
      "quiz": [
        {
          "q": "Are identical uptime percentages necessarily back-to-back?",
          "options": [
            "Yes",
            "Only if monthly",
            "No; metrics and exclusions may differ"
          ],
          "correct": 2,
          "explanation": "Definitions determine coverage."
        },
        {
          "q": "What is residual risk?",
          "options": [
            "Only insured risk",
            "Risk remaining after mitigation",
            "All risk before review"
          ],
          "correct": 1,
          "explanation": "It is the remaining exposure."
        },
        {
          "q": "What can a bilateral MSA generally not do alone?",
          "options": [
            "Define billing",
            "Allocate party obligations",
            "Bind an unrelated lender"
          ],
          "correct": 2,
          "explanation": "Third-party rights require a separate legal basis."
        },
        {
          "q": "Upstream colo credits are capped at one month's colo fees; downstream compute credits are capped at one month's compute fees. Are remedies back-to-back?",
          "options": [
            "Yes, because both use one month.",
            "Yes, if both contracts use the same governing law.",
            "Not necessarily; compare fee bases, triggers, exclusions, timing and residual exposure."
          ],
          "correct": 2,
          "explanation": "Identical labels can hide materially different economic recovery."
        }
      ],
      "theory": "Vertical risk allocation compares each downstream promise with upstream rights, operational controls and financial capacity. Perfect back-to-back terms may be impossible because layers measure different services and bargaining power varies. The objective is to identify gaps, quantify exposure and decide whether to transfer, mitigate, price, insure or accept each risk. Fourth Edition required clinic: Integrated exit and supplier-risk negotiation. Complete the Required clinics tab before marking this week complete.",
      "engineering": "Trace dependencies from power and cooling through hardware, network, scheduler, training/inference and application. A facility SLA may measure power while a compute SLA measures usable nodes and an API SLA measures p95 latency. Metrics are not interchangeable. Identify common-mode failures and evidence sources across boundaries.",
      "law": "Create an obligation matrix: promise, metric, responsible party, upstream support, exclusions, remedies, cap, evidence and residual exposure. Review precedence, flow-downs, subcontractor liability, third-party rights, direct agreements, assignment, insolvency and insurance. Avoid treating a provider's promise as binding its lender or supplier. Negotiate material risks in priority order.",
      "terms": [
        [
          "Flow-down",
          "Contractual obligations imposed on downstream suppliers."
        ],
        [
          "Back-to-back",
          "Aligning obligations and remedies across contracts."
        ],
        [
          "Residual risk",
          "Exposure remaining after mitigation."
        ],
        [
          "Common-mode failure",
          "Single cause affecting multiple components."
        ],
        [
          "Privity",
          "Contractual relationship between parties."
        ],
        [
          "Risk register",
          "Structured record of exposures and mitigation."
        ],
        [
          "Transition services",
          "Defined assistance and access supporting migration."
        ]
      ],
      "media": [
        [
          "dcd",
          "Watch an infrastructure ownership or delivery-at-scale broadcast; map counterparties."
        ],
        [
          "core",
          "Review public risk disclosures and exhibit index with a study partner; identify two mismatched commitments."
        ]
      ],
      "read": [
        "core",
        "Select a public MSA and a financing or facility-related disclosure; build a matrix using only visible terms and flag redactions. Research governing-law doctrines for gaps."
      ],
      "case": "Application promises 99.95% API uptime; inference provider offers 99.9% endpoint uptime; neocloud guarantees 99.9% aggregate GPU availability; colo excludes utility failures; lender has enforcement rights. Identify five gaps and rank mitigations.",
      "draft": "Create a six-layer obligation matrix and draft three priority amendments, including one requiring a separate third-party agreement.",
      "negotiate": "Each side gets only three concessions. Choose which risks to fix contractually, which to mitigate operationally and which to price or accept.",
      "key": "Metrics and exclusions differ, so numerical comparison alone is insufficient. Identify latency/usability, utility, lender, remedy/cap and evidence gaps. Prioritize business-critical continuity and measurable performance; use direct agreements for third-party rights and operational redundancy for untransferable risks.",
      "review": [
        "Leave at least five business days to pass a customer claim upstream. Both clocks start at the same event and use the same calendar.",
        "Customer must notify Reseller within ten business days. Supplier accepts corresponding notices from Reseller through business day fifteen, including provisional notices pending quantification.",
        true,
        "A day-ten claim leaves days eleven through fifteen for onward notice. Provisional filing preserves the window while losses are calculated.",
        "Keep the timing and confirm both agreements bind the relevant parties and use identical receipt rules.",
        "Supplier starts its clock at occurrence while Customer starts at discovery. Does the buffer survive?"
      ]
    },
    "24": {
      "n": 24,
      "title": "Capstone transaction",
      "question": "Lead a $250 million integrated negotiation.",
      "quiz": [
        {
          "q": "Which issue requires a third party's agreement to create contractual rights against it?",
          "options": [
            "Billing definition",
            "Customer notice address",
            "Lender standstill"
          ],
          "correct": 2,
          "explanation": "A lender must generally agree to be bound."
        },
        {
          "q": "What should precede billing for a tightly coupled cluster?",
          "options": [
            "Shipment alone",
            "A marketing presentation",
            "Agreed usable-capacity acceptance"
          ],
          "correct": 2,
          "explanation": "Objective acceptance aligns payment and delivery."
        },
        {
          "q": "What is the best final recommendation?",
          "options": [
            "Demand every possible protection",
            "Accept every provider term",
            "Prioritize material risks and justify residual exposure"
          ],
          "correct": 2,
          "explanation": "Transactional judgment requires tradeoffs."
        },
        {
          "q": "The lender refuses non-disturbance, but offers notice and a short standstill. The customer has tested migration and a secondary provider. What is the best recommendation framework?",
          "options": [
            "Accept automatically because any notice eliminates foreclosure risk.",
            "Assess standstill duration against migration time, replacement capacity, payment/security structure and residual exposure; condition or reprice as appropriate.",
            "Reject automatically because no non-disturbance exists."
          ],
          "correct": 1,
          "explanation": "The right outcome depends on operational feasibility and risk tolerance, not a single clause."
        }
      ],
      "theory": "The capstone tests integrated judgment. A fictional developer, equipment supplier, lender, colocation operator, neocloud, model developer, inference provider and enterprise customer form a transaction chain. The commercial objective is to launch capacity on time while preserving financing certainty, performance, data rights and exit options. No party can obtain every protection.",
      "engineering": "The proposed 4,096-GPU cluster uses eight-GPU nodes, a shared cooling plant, multi-node fabric and managed scheduler. Training requires contiguous capacity; downstream inference has p95 TTFT and concurrency commitments. Delivery occurs in four tranches. Evaluate power headroom, topology, acceptance, spare capacity, checkpoint recovery and serving workload envelope.",
      "law": "Integrate procurement, construction, colocation, financing, bankruptcy, MSA/order, acceptance, SLA, security, IP, liability, export diligence and downstream commitments. Separate contractual claims from property rights and operational mitigations. Produce a reasoned negotiation priority list and board-level recommendation. All facts are fictional; research current law and avoid unsupported market claims.",
      "terms": [
        [
          "Critical path",
          "Dependencies determining launch date."
        ],
        [
          "Non-disturbance",
          "Defined protection against interference by a third party."
        ],
        [
          "Acceptance gate",
          "Objective condition for billing/term start."
        ],
        [
          "Workload envelope",
          "Defined performance test conditions."
        ],
        [
          "Supercap",
          "Higher liability limit for specified claims."
        ],
        [
          "Longstop",
          "Final date triggering negotiated exit rights."
        ]
      ],
      "media": [
        [
          "stanford",
          "Revisit GPU, parallelism and inference lectures; explain the stack in five minutes."
        ],
        [
          "dcd",
          "Select one power, cooling or markets broadcast; identify a risk not resolved by an MSA alone."
        ]
      ],
      "read": [
        "core",
        "Review the public filing and one disclosed agreement; revisit UCC, Bankruptcy Code, NIST and current regulatory sources. Prepare a citation table distinguishing primary law, analogy and business evidence."
      ],
      "case": "Fictional deal: $250m total commitment; four 1,024-GPU tranches; $3/hour illustrative compute rate; billing on delivery; 99.9% aggregate GPU SLA; credits exclusive; three-month cap; no acceptance; provider may substitute; lender lien; colo has interruptible power; inference p95 TTFT 1s. Events: tranche 2 late, all-reduce fails, lender default notice, unauthorized weight access, model retirement. Prepare a 4-hour issue-spotting exam and negotiate a revised deal.",
      "draft": "Deliver a risk memo, revised order, acceptance and SLA exhibits, lender term sheet, security/IP clauses, liability framework and executive recommendation. Quantify exposure and identify five non-negotiables plus fallbacks.",
      "negotiate": "Two students alternate lead counsel and opposing counsel. Introduce each event sequentially. After each, update the risk register and decide whether to close, condition, reprice or walk away.",
      "key": "Prioritize accepted usable capacity and billing, power/cooling readiness, direct lender continuity, security/data remedies and downstream performance/exit. Quantify commitments using stated assumptions; $3/hour is illustrative and not necessarily consistent with $250m total without term details. Identify missing term, rates, caps and governing law. Distinguish what can be fixed by contract, direct agreement, operations or pricing. No single correct deal; defend tradeoffs.",
      "review": [
        "Keep migration feasible after the compute term ends.",
        "Provider will make 10 decimal PB available for download for 30 days at up to 10 Gbps, then delete all copies.",
        false,
        "Even uninterrupted transfer at the ceiling takes 80 million gigabits divided by 10, or about 93 days. The maximum rate offers no minimum throughput.",
        "Require tested sustained capacity, sufficient time plus retry margin, continued key access and deletion only after verified transfer subject to applicable retention limits.",
        "Effective utilization falls to 70%. Recalculate the minimum window and allocate extension fees."
      ]
    }
  }
};
