// Questions used only by the timed mock exam, so an attempt isn't spoiled by labs or practice.
// They join Daily Review after being missed in a mock. Same shape as the other question files;
// "Choose two" questions have an array of indexes as their answer.
// Run `npm test` after editing: it checks structure, answer lengths and mock exam make-up.
// Plain text only: avoid < or > characters in data strings.

export const MOCK_QUESTIONS = [
  {
    section: "section-1",
    domain: "Section 1.1 • Business Continuity",
    prompt: "A manufacturer asks you to write a business continuity plan for 40 applications. Leaders disagree about which ones matter most, and there is budget to protect only a few of them well. What should you do first?",
    options: [
      "Replicate all 40 applications to a second region and reduce scope later",
      "Run a business impact analysis to rank applications by the cost of downtime",
      "Ask each application owner to choose the recovery target they would like",
      "Set the same four-hour recovery target for every application to be fair"
    ],
    answer: 1,
    rationale: "A business impact analysis ties each application to the cost of losing it, which gives you defensible recovery targets and an order of priority. Uniform targets overspend on minor systems and underprotect critical ones, and owners tend to rate their own system as critical."
  },
  {
    section: "section-1",
    domain: "Section 1.1 • Success Measurements",
    prompt: "A company moves to Google Cloud mainly to release features to customers faster. The steering group wants one measure that shows whether the move is achieving that goal. Which should you propose?",
    options: [
      "Total monthly spend compared with the old data center",
      "Average CPU utilization across all of the VMs",
      "Lead time from code commit to production",
      "Share of servers migrated monthly"
    ],
    answer: 2,
    rationale: "A KPI should measure the business goal itself. Lead time for changes shows directly whether features reach customers faster. Servers migrated measures project activity, while utilization and spend measure efficiency."
  },
  {
    section: "section-1",
    domain: "Section 1.1 • Workload Disposition",
    prompt: "A logistics company runs a self-written expense-claims tool that needs constant patching. Its needs are standard, and it gives the company no competitive advantage. The two developers who maintain it are needed on the routing product. What should you recommend?",
    options: [
      "Replace it with a commercial SaaS expense product",
      "Refactor it into Cloud Run microservices",
      "Rehost it on Compute Engine with automatic OS patching",
      "Rebuild it on a low-code platform with the same features"
    ],
    answer: 0,
    rationale: "Standard, non-differentiating functions are the classic case for buying. SaaS removes the maintenance and frees the developers. The other options still leave the company owning an application that brings no advantage."
  },
  {
    section: "section-1",
    domain: "Section 1.1 • Integration Patterns",
    prompt: "Your order service must send each order to a supplier's legacy API, which accepts at most 5 requests per second and is down for an hour most nights. Orders arrive in bursts of several hundred. No order may be lost. Which integration should you design?",
    options: [
      "Hold orders in Memorystore for a nightly script",
      "Queue each call in Cloud Tasks with a rate limit and retries",
      "Call the API directly from the order service with a longer timeout",
      "Publish to Pub/Sub with a push subscription to the supplier's API"
    ],
    answer: 1,
    rationale: "Cloud Tasks lets you set a maximum dispatch rate and a retry policy for each queue, so bursts are smoothed and calls made during the outage are retried. Pub/Sub push does not offer a fixed rate limit, and an in-memory cache can lose orders."
  },
  {
    section: "section-1",
    domain: "Section 1.1 • Cost Optimization",
    prompt: "A team's 60 development VMs run all day and night, but developers use them only from 08:00 to 18:00 on weekdays. The VMs hold local state on persistent disks that must be kept. What is the simplest way to cut the cost?",
    options: [
      "Attach an instance schedule that stops and starts the VMs",
      "Buy one-year resource-based committed use discounts for them",
      "Convert them all to Spot VMs and restart them when preempted",
      "Delete the VMs nightly and rebuild from an image"
    ],
    answer: 0,
    rationale: "Instance schedules stop VMs outside working hours, so you pay only for the disks while state is preserved. Commitments bill for all hours, Spot VMs can stop during the working day, and rebuilding from an image loses local state."
  },
  {
    section: "section-1",
    domain: "Section 1.1 • Data Movement",
    prompt: "About 2 TB of new files land in an Amazon S3 bucket every day. Analysts need them in Cloud Storage each morning, and the team does not want to run any servers or scripts. What should you use?",
    options: [
      "Transfer Appliance, shipped every week",
      "A cron job on a VM running gcloud storage rsync",
      "Datastream with the S3 bucket set as the source",
      "Storage Transfer Service with a daily schedule"
    ],
    answer: 3,
    rationale: "Storage Transfer Service copies from S3 on a schedule and is fully managed. A cron job on a VM means running a server, Transfer Appliance is for large offline moves, and Datastream captures database changes, not objects."
  },
  {
    section: "section-1",
    domain: "Section 1.2 • Sustainability",
    prompt: "A company has set a target to cut the carbon footprint of its cloud usage. Its largest workload is a nightly batch simulation with no user-facing latency needs and no data residency limits. Which change helps the most?",
    options: [
      "Move the batch to a region closer to the company's headquarters",
      "Run the batch on larger machine types so that it uses fewer VMs",
      "Spread the batch evenly across three regions in three continents",
      "Run the batch in a region with a high carbon-free energy percentage"
    ],
    answer: 3,
    rationale: "Region choice has a large effect on emissions, and a batch job without latency or residency limits can run where the grid is cleanest. Google publishes carbon data for each region, and the Carbon Footprint tool reports the result. Distance to headquarters and spreading the work do not lower emissions."
  },
  {
    section: "section-1",
    domain: "Section 1.2 • High Availability",
    prompt: "A web application runs on a zonal managed instance group with a zonal Cloud SQL instance. It must keep serving users if one zone fails, with no manual steps. Which two changes are needed? (Choose two.)",
    options: [
      "Enable high availability on Cloud SQL",
      "Add a cross-region read replica to Cloud SQL",
      "Use a regional managed instance group",
      "Take persistent disk snapshots every hour",
      "Increase the maximum size of the instance group"
    ],
    answer: [0, 2],
    rationale: "A regional MIG spreads VMs across zones, and Cloud SQL high availability fails over automatically to a standby in another zone. A read replica must be promoted, snapshots need a restore, and a larger zonal group still fails along with its zone."
  },
  {
    section: "section-1",
    domain: "Section 1.2 • Backup & Recovery",
    prompt: "At 14:10 an engineer runs a faulty script that deletes rows from a Cloud SQL for PostgreSQL database. It is noticed at 14:25. High availability is enabled, automated backups run at 02:00, and write-ahead logs are kept for seven days. How do you lose the least data?",
    options: [
      "Use point-in-time recovery to clone the state just before 14:10",
      "Promote a read replica and point the application to it",
      "Restore the automated backup that was taken at 02:00",
      "Fail over to the standby instance in the second zone"
    ],
    answer: 0,
    rationale: "Point-in-time recovery replays the write-ahead logs up to the moment you choose. The standby and any replica already contain the deletion because changes are replicated, and the nightly backup would lose about 12 hours of data."
  },
  {
    section: "section-1",
    domain: "Section 1.2 • Performance & Latency",
    prompt: "Product pages load slowly because each view runs the same few expensive queries on Cloud SQL. The data changes about once an hour, and showing data that is a few minutes old is acceptable. What should you change first?",
    options: [
      "Double the number of vCPUs and memory on the Cloud SQL instance",
      "Cache the query results in Memorystore with a short expiry",
      "Move the web tier to a machine type with faster network cards",
      "Migrate the database to multi-region Spanner"
    ],
    answer: 1,
    rationale: "Repeated reads of slowly changing data are what a cache is for: most requests skip the database completely. A larger instance or a new database still repeats the same work, and the network is not the bottleneck."
  },
  {
    section: "section-1",
    domain: "Section 1.2 • Gemini Cloud Assist",
    prompt: "An architect wants to describe a three-tier application in plain language, get a proposed Google Cloud architecture to refine, and export it as Terraform. Which tool fits best?",
    options: [
      "Migration Center with a discovery client",
      "Gemini Cloud Assist with App Design Center",
      "Cloud Asset Inventory with a saved query",
      "Active Assist with its recommendation hub"
    ],
    answer: 1,
    rationale: "Gemini Cloud Assist can propose application designs from a prompt, and App Design Center lets you refine a design and export it as Terraform. Migration Center assesses existing estates, Active Assist tunes running resources, and Asset Inventory lists what you already have."
  },
  {
    section: "section-1",
    domain: "Section 1.2 • Scalability",
    prompt: "Users of a web application on a managed instance group are logged out at random whenever the group scales in. Sessions are kept in each VM's memory. What is the best long-term fix?",
    options: [
      "Store sessions in Memorystore so that the VMs are stateless",
      "Turn off autoscaling and run at the peak number of VMs",
      "Turn on session affinity at the external load balancer",
      "Lengthen the autoscaler's cool-down period to 30 minutes"
    ],
    answer: 0,
    rationale: "Moving session state out of the VMs means that any instance can be removed safely. Session affinity still loses the session when its VM is removed, a longer cool-down only delays the problem, and fixed peak capacity wastes money."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Databases",
    prompt: "A field-service mobile app must keep working when technicians have no signal, then sync changes when they reconnect. Data is a set of job documents, and the team wants client libraries that handle the sync. Which database fits?",
    options: [
      "Bigtable",
      "AlloyDB",
      "Memorystore",
      "Firestore"
    ],
    answer: 3,
    rationale: "Firestore's mobile and web SDKs include offline persistence and automatic sync, and its document model suits job records. The others are server-side databases with no offline client support."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Databases",
    prompt: "A company runs a busy PostgreSQL order system and also wants to run analytical queries on the live data without slowing down transactions. The application must keep using PostgreSQL drivers and extensions. Which service fits best?",
    options: [
      "Bigtable, with a secondary index table",
      "Spanner, using its GoogleSQL dialect",
      "BigQuery, as the primary database",
      "AlloyDB, with its columnar engine enabled"
    ],
    answer: 3,
    rationale: "AlloyDB is PostgreSQL-compatible, and its columnar engine and read pools speed up analytical queries on operational data. Spanner's GoogleSQL dialect and Bigtable would need application changes, and BigQuery is not built for transactions."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Databases",
    prompt: "A Bigtable cluster stores sensor readings with the row key set to the event timestamp. Write latency is high, and one node is much busier than the others. What should you do?",
    options: [
      "Add nodes until the latency drops",
      "Switch the cluster from SSD storage to HDD storage",
      "Add a second cluster in another zone for the reads",
      "Change the row key to start with the sensor ID"
    ],
    answer: 3,
    rationale: "Row keys that begin with a timestamp send all new writes to the same tablet, which creates a hotspot. Starting the key with a well-distributed value such as the sensor ID spreads the writes. More nodes do not help while one of them receives all the traffic."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Data Processing",
    prompt: "Analysts query a 40 TB BigQuery events table, nearly always filtering on event date and then on customer ID. On-demand query costs are high. What reduces the cost most, without changing the results?",
    options: [
      "Partition the table by date and cluster it by customer ID",
      "Add a LIMIT clause to every saved query",
      "Export older events to CSV files and query them externally",
      "Create a separate copy of the table for each of the analysts"
    ],
    answer: 0,
    rationale: "Partitioning and clustering let BigQuery skip data that a query doesn't need, so fewer bytes are billed. LIMIT does not reduce the bytes scanned on an unclustered table, copies add storage cost, and CSV files are slower and no cheaper to scan."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Compute Resources",
    prompt: "You are moving an SAP HANA database that needs 8 TB of memory on a single machine, with certified support. Which compute option should you choose?",
    options: [
      "A memory-optimized machine type certified for SAP HANA",
      "A compute-optimized machine type with Local SSDs attached",
      "A GKE Autopilot cluster using the high-memory compute class",
      "A custom machine type with extended memory turned on"
    ],
    answer: 0,
    rationale: "Memory-optimized families offer many terabytes of memory on one VM, and specific types are certified for SAP HANA. Custom types with extended memory do not reach 8 TB, and the other choices are not certified for this use."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Compute Resources",
    prompt: "A company owns Windows Server licenses that are tied to physical cores. To stay compliant, it must know which physical servers its VMs run on and limit how many it uses. What should you use?",
    options: [
      "Sole-tenant nodes with node affinity",
      "A placement policy that packs VMs together",
      "Shielded VMs with secure boot",
      "Reservations for a specific machine type"
    ],
    answer: 0,
    rationale: "Sole-tenant nodes are dedicated physical servers with visible core counts, and they support bring-your-own-license scenarios based on physical cores. The other options do not control or report which physical host is used."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Containers",
    prompt: "A security vendor's agent must run as a privileged DaemonSet that loads a custom kernel module on every node. The rest of the platform is ordinary containers. Which platform should you choose?",
    options: [
      "Cloud Run worker pools, with one agent per instance",
      "GKE Standard, managing the node pools yourself",
      "Cloud Run, with the agent as a sidecar container",
      "GKE Autopilot, using default settings"
    ],
    answer: 1,
    rationale: "Loading kernel modules needs control over nodes, which GKE Standard gives you. By default, Autopilot blocks privileged workloads that are not on an allowlist, and Cloud Run does not expose nodes at all."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Cloud-Native Networking",
    prompt: "A central network team must own subnets, routes and firewall rules, while 25 application teams create VMs in their own projects within one organization. What should you design?",
    options: [
      "One project for all teams, with an IAM group each",
      "A VPC in each project, with full-mesh peering between them all",
      "A VPC in each project, with HA VPN tunnels to a central project",
      "Shared VPC, with the application projects as service projects"
    ],
    answer: 3,
    rationale: "Shared VPC keeps the network in a host project controlled by the network team, while other teams deploy into it from service projects. Peering or VPN across 25 networks is hard to run and leaves control with each project."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Cloud-Native Networking",
    prompt: "Your VPC must use an API published by a partner from its own VPC in another organization. The two networks have overlapping IP ranges, and the partner must not be able to reach anything else in your network. What should you use?",
    options: [
      "Shared VPC",
      "Private Service Connect",
      "VPC Network Peering",
      "Private Google Access"
    ],
    answer: 1,
    rationale: "Private Service Connect exposes one service through an endpoint with an IP address in your own network, so overlapping ranges don't matter and no wider access is given. Peering fails with overlapping ranges and connects whole networks."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • Multicloud",
    prompt: "Marketing data sits in Amazon S3, and a contract forbids copying the raw files out of AWS. Analysts want to query it using the BigQuery SQL and console they already know. What should you propose?",
    options: [
      "BigQuery Omni with BigLake tables on the S3 data",
      "Storage Transfer Service into BigQuery",
      "Dataproc clusters that read S3 and write to BigQuery",
      "BigQuery Data Transfer Service for Amazon S3 files"
    ],
    answer: 0,
    rationale: "BigQuery Omni runs the query engine in the other cloud's region, so raw data stays in S3 while analysts use BigQuery. All of the other options copy raw data out of AWS."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • AI & ML Solutions",
    prompt: "Analysts who know SQL but not Python want to predict which customers will leave, using data already in BigQuery. They need a first model this week. What should you recommend?",
    options: [
      "Train a classification model with BigQuery ML",
      "Tune a Gemini model on exported customer records",
      "Deploy an open Model Garden model",
      "Train a custom TensorFlow model on Cloud TPUs"
    ],
    answer: 0,
    rationale: "BigQuery ML trains and runs models with SQL where the data already lives, which suits both the skills and the deadline. The other options need ML engineering skills and are more than a tabular classification problem calls for."
  },
  {
    section: "section-1",
    domain: "Section 1.3 • AI & ML Solutions",
    prompt: "A Gemini-based assistant gives correct answers, but it must always reply in the company's strict tone and report format. Prompt examples help, but not consistently. The team has 800 good example replies. What should you try next?",
    options: [
      "Pre-training a new model on the example replies",
      "Grounding with Google Search",
      "A RAG pipeline that indexes the company website",
      "Supervised tuning with the example replies"
    ],
    answer: 3,
    rationale: "Tuning teaches a model a consistent style or format from examples, and several hundred good examples are enough to start. Grounding and RAG add facts, which are not the problem here, and pre-training needs vastly more data and money."
  },
  {
    section: "section-1",
    domain: "Section 1.4 • Migration Planning",
    prompt: "Migration Center has grouped 200 applications by dependency. The team has never migrated anything to Google Cloud. Which group should move first?",
    options: [
      "A group that is due to be retired, so that mistakes do not matter",
      "A low-risk group with few dependencies that is still in real use",
      "The most business-critical group, so that value is shown early",
      "The group with the most dependencies, so that the rest is simpler"
    ],
    answer: 1,
    rationale: "A first wave should be safe enough to learn on but real enough to prove the process, the landing zone and the runbooks. Critical or heavily connected groups carry too much risk, and moving an application that is about to be retired is wasted effort."
  },
  {
    section: "section-1",
    domain: "Section 1.4 • Financial Impact",
    prompt: "You are comparing the three-year cost of staying on premises with moving to Google Cloud. Which two items are most often missed and should be added to the comparison? (Choose two.)",
    options: [
      "Paying for both environments during the migration",
      "The purchase price of the existing servers",
      "The list price of the VMs in the target region",
      "License changes when software moves to new hosts",
      "The number of applications in the inventory"
    ],
    answer: [0, 3],
    rationale: "Running two environments in parallel and changed license terms are real costs that simple comparisons tend to leave out. VM list prices are the part everyone includes, money already spent on servers is a sunk cost, and an application count is not a cost."
  },
  {
    section: "section-1",
    domain: "Section 1.5 • Future Improvements",
    prompt: "A company has finished rehosting its applications on Compute Engine. The CTO wants new features to benefit from cloud improvements without repeated re-architecture. Which principle should guide new designs?",
    options: [
      "Standardize on one VM image everywhere",
      "Prefer managed services and loosely coupled components",
      "Avoid Google-specific services so that nothing is ever tied in",
      "Design each application for ten times its current peak traffic"
    ],
    answer: 1,
    rationale: "A cloud-first approach uses managed services behind clear interfaces, so parts can be upgraded or replaced one at a time. Avoiding every managed service gives up most of the benefit, and building for ten times the load wastes money."
  },
  {
    section: "section-2",
    domain: "Section 2.1 • Multicloud Networking",
    prompt: "An application on Google Cloud exchanges 6 Gbps of traffic with a database in AWS. The link must be private, with consistent latency, and the company has no colocation presence. What should you configure?",
    options: [
      "Cross-Cloud Interconnect",
      "VPC Network Peering",
      "Dedicated Interconnect",
      "HA VPN with four tunnels"
    ],
    answer: 0,
    rationale: "Cross-Cloud Interconnect is a dedicated physical connection between Google and another cloud provider, at 10 Gbps or more, that Google provisions. HA VPN uses the internet, Dedicated Interconnect needs your own equipment in a colocation facility, and peering works only between Google Cloud VPCs."
  },
  {
    section: "section-2",
    domain: "Section 2.1 • Intrusion Protection",
    prompt: "A regulator requires that known exploits in traffic between subnets are blocked inline, including inside TLS connections. The team does not want to run its own appliances. What should you use?",
    options: [
      "Cloud IDS endpoints with packet mirroring from each of the subnets",
      "Cloud NGFW Enterprise with intrusion prevention and TLS inspection",
      "VPC firewall rules with logging, plus alerts on denied connections",
      "Cloud Armor with its preconfigured web application firewall rules"
    ],
    answer: 1,
    rationale: "Cloud NGFW Enterprise adds an inline intrusion prevention service with optional TLS inspection. Cloud IDS only detects threats on mirrored traffic, Cloud Armor protects load-balanced applications at the edge, and VPC firewall rules do not inspect content."
  },
  {
    section: "section-2",
    domain: "Section 2.1 • Intrusion Protection",
    prompt: "A security team wants to see malware and command-and-control traffic inside a VPC. Production traffic must not pass through a new device, and blocking is not required yet. What should you deploy?",
    options: [
      "Cloud Armor",
      "VPC Service Controls",
      "Cloud NAT logging",
      "Cloud IDS"
    ],
    answer: 3,
    rationale: "Cloud IDS inspects a mirrored copy of the traffic, so it detects threats without sitting in the path. Cloud Armor filters requests at the load balancer, NAT logs show only connections, and VPC Service Controls protects Google APIs."
  },
  {
    section: "section-2",
    domain: "Section 2.1 • Cloud NAT",
    prompt: "VMs without external IP addresses use Cloud NAT to call one payment provider's API. At peak times, some new connections fail, and NAT logs show dropped packets because of a lack of ports. What should you do?",
    options: [
      "Give each VM an external IP address and remove the NAT gateway",
      "Lower the TCP keepalive interval in each VM's operating system",
      "Turn on Private Google Access for the subnet that holds the VMs",
      "Enable dynamic port allocation and raise the maximum ports per VM"
    ],
    answer: 3,
    rationale: "Many connections to one destination use up the source ports assigned to each VM. Dynamic port allocation lets busy VMs receive more. Private Google Access applies only to Google APIs, and external IPs break the design."
  },
  {
    section: "section-2",
    domain: "Section 2.1 • Hybrid DNS",
    prompt: "On-premises servers connected by Cloud Interconnect must resolve names in a Cloud DNS private zone. What should you configure in Google Cloud?",
    options: [
      "An outbound forwarding zone that targets the on-premises servers",
      "An inbound server policy, with on-premises DNS forwarding to it",
      "A public zone with the same records, restricted by firewall rules",
      "A DNS peering zone between the VPC and the on-premises network"
    ],
    answer: 1,
    rationale: "An inbound server policy creates entry-point IP addresses in the VPC that on-premises DNS servers can forward queries to. A forwarding zone works in the opposite direction, a public zone exposes the names, and DNS peering links two VPC networks."
  },
  {
    section: "section-2",
    domain: "Section 2.1 • Hybrid Networking",
    prompt: "You are setting up HA VPN between Google Cloud and an on-premises gateway, and you need the 99.99% availability SLA. Which two items are required? (Choose two.)",
    options: [
      "Tunnels from both interfaces of the HA VPN gateway",
      "Two Google Cloud regions, each with its own gateway",
      "Static routes with different priorities for each tunnel",
      "A Cloud Router that exchanges routes using BGP",
      "A Dedicated Interconnect as the primary connection"
    ],
    answer: [0, 3],
    rationale: "The SLA needs a tunnel on each of the two gateway interfaces, and HA VPN supports only dynamic routing with BGP through Cloud Router. An Interconnect or a second region can add resilience, but the SLA doesn't require either one."
  },
  {
    section: "section-2",
    domain: "Section 2.2 • Data Growth Planning",
    prompt: "A Cloud SQL database is at 9 TB and grows about 40% each year. Last quarter, writes stopped when the disk filled up. Which two actions best plan for this growth? (Choose two.)",
    options: [
      "Add a read replica to share the stored data",
      "Turn on automatic storage increases",
      "Provision the largest possible disk today",
      "Delete the binary logs whenever space runs low",
      "Forecast growth and alert well before limits"
    ],
    answer: [1, 4],
    rationale: "Automatic storage increases prevent a repeat of the outage, and a forecast with alerts gives time to archive, shard or change databases before a hard limit. The largest disk costs money now, and shrinking it later needs downtime, while a replica holds a full copy rather than sharing data."
  },
  {
    section: "section-2",
    domain: "Section 2.2 • Data Lifecycle",
    prompt: "Log files in Cloud Storage are read often for 30 days, almost never after that, and must be deleted after one year. The pattern is the same for every file. What should you configure?",
    options: [
      "Autoclass on the bucket, plus a calendar reminder to delete files",
      "Lifecycle rules: move to Coldline at 30 days, delete at 365 days",
      "A locked retention policy of 365 days, using Standard storage",
      "Object Versioning, keeping only the most recent version of a file"
    ],
    answer: 1,
    rationale: "When the access pattern is known, lifecycle rules handle both the storage class change and the deletion. Autoclass suits unpredictable access and does not delete, a retention policy prevents deletion rather than performing it, and versioning is unrelated."
  },
  {
    section: "section-2",
    domain: "Section 2.2 • Storage Access",
    prompt: "Customers without Google accounts must upload one large file each, directly to a private Cloud Storage bucket, within 15 minutes of requesting it. What should your application provide?",
    options: [
      "A shared folder on Filestore opened to the internet",
      "A signed URL that expires after 15 minutes",
      "An IAM binding for allUsers with a time condition",
      "A service account key that is deleted afterwards"
    ],
    answer: 1,
    rationale: "A signed URL gives time-limited permission for one object and needs no Google identity. Sharing a key or granting access to allUsers exposes far more than one upload, and Filestore is not meant to be reached from the internet."
  },
  {
    section: "section-2",
    domain: "Section 2.2 • Transfer & Latency",
    prompt: "A data processing job on Compute Engine in europe-west4 reads 30 TB each day from a bucket in us-central1. It is slow, and network charges are high. What should you do?",
    options: [
      "Keep the bucket and the VMs in the same region",
      "Move the bucket to Archive storage in us-central1",
      "Add more VMs to read in parallel",
      "Put Cloud CDN in front of the bucket for the VMs"
    ],
    answer: 0,
    rationale: "Placing data and compute in the same region removes the cross-region latency and the transfer charges. More VMs still pay for the same traffic, Archive storage adds retrieval fees, and Cloud CDN serves internet users rather than batch reads."
  },
  {
    section: "section-2",
    domain: "Section 2.2 • Storage Performance",
    prompt: "A database VM uses 2 TB of block storage and needs more IOPS during a two-week sale. The team wants to raise IOPS without adding capacity, then lower it afterwards. Which storage should it use?",
    options: [
      "Standard persistent disk",
      "Hyperdisk Balanced",
      "Local SSD",
      "Filestore Basic HDD"
    ],
    answer: 1,
    rationale: "Hyperdisk lets you set IOPS and throughput separately from capacity, and change them later. Persistent Disk performance is tied to disk size, and Filestore is a file service."
  },
  {
    section: "section-2",
    domain: "Section 2.3 • Managed Instance Groups",
    prompt: "VMs in a managed instance group sometimes stay in the running state while the application on them hangs, and engineers recreate them by hand. How should you automate this?",
    options: [
      "Set the instance group's update policy to proactive",
      "Turn on automatic restart in the instance template",
      "Configure autohealing with an application health check",
      "Configure autoscaling on average CPU utilization"
    ],
    answer: 2,
    rationale: "Autohealing recreates a VM when its application-based health check fails. Automatic restart reacts only when the VM itself stops, autoscaling changes the number of VMs, and the update policy controls template rollouts."
  },
  {
    section: "section-2",
    domain: "Section 2.3 • Compute Volatility",
    prompt: "A GKE Standard cluster runs a customer-facing API and a fault-tolerant image-resizing job. You want to cut costs without putting the API at risk. What should you do?",
    options: [
      "Run both on one Spot node pool with a high number of API replicas",
      "Run the job on a tainted Spot node pool, and the API on standard nodes",
      "Run the API on a tainted Spot node pool, and the job on standard nodes",
      "Run both on standard nodes and lower the API's resource requests"
    ],
    answer: 1,
    rationale: "Spot nodes suit work that can be interrupted. The taint keeps API pods off nodes that can disappear, and a matching toleration lets the job run there. More replicas on Spot nodes can still all be reclaimed at once."
  },
  {
    section: "section-2",
    domain: "Section 2.3 • Serverless Networking",
    prompt: "A Cloud Run service must be reachable from the internet only through your external Application Load Balancer, where Cloud Armor rules apply. Users can still reach its run.app URL directly. What should you change?",
    options: [
      "Add a Cloud Armor policy to the run.app domain",
      "Turn on Direct VPC egress for all outbound traffic",
      "Set the minimum number of instances to at least one",
      "Set ingress to internal and Cloud Load Balancing"
    ],
    answer: 3,
    rationale: "The ingress setting decides which networks can reach the service. Limiting it to internal traffic and Cloud Load Balancing blocks the direct path. Direct VPC egress controls outbound traffic, and Cloud Armor attaches to load balancer backends."
  },
  {
    section: "section-2",
    domain: "Section 2.3 • Infrastructure Orchestration",
    prompt: "An engineer changed a firewall rule in the console during an incident. The network is managed with Terraform, and nobody recorded the change. What should you do to restore control?",
    options: [
      "Delete the state file and run apply to rebuild it from scratch",
      "Stop managing firewall rules in Terraform to avoid conflicts",
      "Import the whole project again into a new Terraform workspace",
      "Run a plan to see the drift, then update the code or reapply it"
    ],
    answer: 3,
    rationale: "A plan compares real resources with the code and shows the drift. You then either adopt the change in code or reapply to remove it. Deleting the state makes Terraform try to create resources that already exist."
  },
  {
    section: "section-2",
    domain: "Section 2.4 • Model Serving",
    prompt: "A retailer scores 50 million products once each night. The results are read from BigQuery in the morning, and nothing calls the model during the day. How should you serve the model at the lowest cost?",
    options: [
      "Run a batch inference job each night",
      "Call the model from a Cloud Run service",
      "Use an online endpoint on Spot",
      "Deploy an online endpoint with autoscaling"
    ],
    answer: 0,
    rationale: "Batch inference uses compute only while the job runs and writes results straight to storage such as BigQuery. Online endpoints are for low-latency requests and usually keep at least one replica running."
  },
  {
    section: "section-2",
    domain: "Section 2.4 • Large-Scale Training",
    prompt: "A training job on 256 GPUs runs for three weeks. Hardware failures stop it every few days, and each time it starts again from the beginning. What should you add first?",
    options: [
      "Model Monitoring with alerts for skew in the training data",
      "A larger batch size to finish earlier",
      "A second identical job running in parallel in another region",
      "Regular checkpoints to Cloud Storage and automatic resume"
    ],
    answer: 3,
    rationale: "At this scale, hardware failures are expected. Checkpoints limit the lost work to the time since the last save. A duplicate job doubles the cost and has the same weakness, and Model Monitoring watches deployed models."
  },
  {
    section: "section-2",
    domain: "Section 2.5 • Google AI APIs",
    prompt: "A contact center wants searchable text from 200,000 recorded phone calls in several languages, including who spoke when. No custom model is wanted. Which API should you use?",
    options: [
      "Video Intelligence",
      "Speech-to-Text",
      "Natural Language",
      "Text-to-Speech"
    ],
    answer: 1,
    rationale: "Speech-to-Text transcribes audio in many languages and supports speaker diarization, which labels who spoke. Text-to-Speech goes in the other direction, Natural Language needs text as input, and Video Intelligence analyzes video."
  },
  {
    section: "section-2",
    domain: "Section 2.5 • Google AI APIs",
    prompt: "A broadcaster wants to find scene changes, on-screen text and explicit content in its video archive, with timestamps. It has no ML team and does not want to train a model. What should a new design use?",
    options: [
      "Cloud Vision API on the video files",
      "Transcoder API with job templates",
      "A Gemini model with video input",
      "Document AI with an OCR processor"
    ],
    answer: 2,
    rationale: "Gemini models accept video and can return structured results with timestamps from a prompt, with no training. Google deprecated the older Video Intelligence API in September 2026 and recommends Gemini instead. Vision works on still images, Transcoder converts formats, and Document AI extracts data from documents."
  },
  {
    section: "section-2",
    domain: "Section 2.5 • Gemini Enterprise",
    prompt: "Employees lose time searching Jira, SharePoint and Google Drive separately. The company wants one assistant that searches all three, respects each user's permissions and can run simple agents. What should you set up?",
    options: [
      "A NotebookLM notebook that all employees share",
      "Agent Search on a public copy of the documents",
      "Gemini Enterprise with connectors to each source",
      "A Gemini API call with every document in the prompt"
    ],
    answer: 2,
    rationale: "Gemini Enterprise connects to common business systems, applies the source permissions to results and supports agents. A shared notebook has limited sources and ignores per-user permissions, and a public copy exposes private documents."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Secret Management",
    prompt: "A database password is stored in plain text in an environment variable in the deployment files of a Cloud Run service. You must protect it, control who can read it and be able to rotate it. What should you do?",
    options: [
      "Store it in a private Cloud Storage bucket that has versioning on",
      "Move it to a Firestore document that only administrators can edit",
      "Store it in Secret Manager and grant the service's identity access",
      "Encrypt it with Cloud KMS and commit the ciphertext to the repository"
    ],
    answer: 2,
    rationale: "Secret Manager gives versioned secrets, access control for each secret and audit logs, and Cloud Run can read them directly. Encrypted text in a repository is hard to rotate, and general-purpose storage is not designed for secrets."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Context-Aware Access",
    prompt: "Staff should reach an internal web application only from company-managed, encrypted laptops, wherever they are. A VPN is not wanted. What should you configure?",
    options: [
      "Firewall rules that allow only traffic from the corporate network",
      "Identity-Aware Proxy with an access level based on device attributes",
      "A VPC Service Controls perimeter around the application's project",
      "Cloud Armor with an allowlist of the office and home IP addresses"
    ],
    answer: 1,
    rationale: "Context-aware access combines identity with attributes such as device state, and Identity-Aware Proxy enforces the access level for each request. IP allowlists say nothing about the device, and service perimeters protect Google APIs rather than web applications."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Secure Remote Access",
    prompt: "Contractors use their own unmanaged laptops to work in a browser with sensitive web applications. The company must stop them from downloading, copying or printing the data, and block malicious sites. Which product addresses this?",
    options: [
      "Cloud VPN for clients",
      "Chrome Enterprise Premium",
      "Shielded VM with a bastion host",
      "Certificate Authority Service"
    ],
    answer: 1,
    rationale: "Chrome Enterprise Premium adds data loss prevention controls, threat protection and context-aware access in the browser, which works on devices you do not manage. The other choices do not control what users do with data in the browser."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Service Account Impersonation",
    prompt: "A developer sometimes needs to run commands with the permissions of a deployment service account. Policy forbids service account keys, and each use must be traceable to the person. What should you grant?",
    options: [
      "Service Account Key Admin on that service account",
      "Owner on the project that holds the service account",
      "Service Account Token Creator on that service account",
      "Editor on the project, with a monthly access review"
    ],
    answer: 2,
    rationale: "The Token Creator role lets the developer impersonate the service account with short-lived credentials, and audit logs record both identities. Key Admin would allow keys to be created, and Owner or Editor gives far too much access."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Workload Identity",
    prompt: "Pods in a GKE cluster read from Cloud Storage using a service account key mounted as a Kubernetes Secret. Auditors want the key removed. What should replace it?",
    options: [
      "A key in Secret Manager, rotated monthly",
      "The node pool's default service account",
      "Workload Identity Federation for GKE",
      "A signed URL generated for each of the pods"
    ],
    answer: 2,
    rationale: "Workload Identity Federation for GKE gives each Kubernetes service account its own IAM identity, so no key is needed. The node's default account shares the same permissions with every pod on the node, and a rotated key is still a key."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Children's Privacy",
    prompt: "A company is launching a learning app in the United States for children under 13. Which approach best supports compliance with children's privacy law (COPPA)?",
    options: [
      "Store the data in a US region, and share it only with advertising partners",
      "Get verifiable parental consent and collect only the data the app needs",
      "Ask each child to confirm they are over 13 at first launch",
      "Encrypt all of the data with customer-managed keys and collect it as usual"
    ],
    answer: 1,
    rationale: "COPPA centers on verifiable parental consent, clear notice, and limited collection and retention of children's data. Encryption and region choice are useful but do not replace consent, and an age prompt does not help an app that is aimed at children."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Industry Certifications",
    prompt: "A customer asks for proof that your SaaS product on Google Cloud meets SOC 2. What is the correct position?",
    options: [
      "Enable Assured Workloads, which certifies all of the workloads inside the folder",
      "Send a Security Command Center report that shows there are no open findings",
      "Send Google's SOC 2 report, because it covers everything that runs on Google Cloud",
      "Use Google's SOC 2 report for the platform, and get an audit of your own controls"
    ],
    answer: 3,
    rationale: "Compliance is a shared responsibility. Google's report covers the underlying platform, while your application, access management and processes need their own audit. No product certifies your organization for you."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Hierarchical Firewall Policy",
    prompt: "The security team must block outbound traffic to a list of malicious IP ranges for every VPC in the production folder. Project teams manage their own firewall rules and must not be able to undo this. What should you use?",
    options: [
      "A hierarchical firewall policy on the production folder",
      "The same VPC firewall rule, created by a script in each project",
      "An organization policy that restricts the allowed external IPs",
      "A Cloud Armor policy attached to each external load balancer"
    ],
    answer: 0,
    rationale: "Hierarchical firewall policies attach to the organization or a folder and are evaluated before VPC firewall rules, so project teams cannot override a deny. Scripts leave the rules editable in each project, and Cloud Armor covers inbound load-balanced traffic."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • IAM",
    prompt: "Several teams hold broad roles that include the permission to delete projects. You must make sure that only a small admin group can ever delete a project, whatever other roles people are given later. What should you use?",
    options: [
      "An IAM condition on the admin group's existing role binding",
      "A log-based alert on project deletion",
      "A custom role without the permission, given to every team",
      "An IAM deny policy with an exception for the admin group"
    ],
    answer: 3,
    rationale: "Deny policies are evaluated before allow policies, so they block a permission regardless of the roles granted now or later. A custom role can be bypassed by the next broad grant, and an alert reacts only after the event."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Key Management",
    prompt: "When a customer's contract ends, you must make all of that customer's data unreadable, including copies in backups, without having to find and delete each copy. How should you design encryption?",
    options: [
      "Use a CMEK key for each customer, then disable it and schedule its destruction",
      "Use one CMEK key for all customers, and rotate it when a contract ends",
      "Use one CMEK key for all customers, and disable the oldest key version",
      "Use default encryption, and delete the customer's records"
    ],
    answer: 0,
    rationale: "With one key per customer, removing the key makes every copy encrypted with it unreadable, which is called crypto-shredding. Disabling takes effect quickly, and destruction becomes final after a waiting period (30 days by default). Rotation affects only new data, and a shared key cannot be destroyed without affecting everyone."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Software Supply Chain",
    prompt: "You must be able to prove where each production container came from and stop any other image from running on GKE. Which two measures work together to do this? (Choose two.)",
    options: [
      "Use the latest tag so that clusters always pull new code",
      "Build in Cloud Build and generate signed SLSA provenance",
      "Give all developers write access to one shared registry",
      "Scan the running containers for malware once a week",
      "Enforce a Binary Authorization policy on the clusters"
    ],
    answer: [1, 4],
    rationale: "Provenance records how and where an image was built, and Binary Authorization refuses images that lack the required attestation. Mutable tags and open write access weaken the chain, and weekly scans detect problems without preventing them."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Securing AI",
    prompt: "An internal assistant uses RAG over HR, legal and engineering documents. In testing, an engineer received an answer based on a confidential HR file. What is the right fix?",
    options: [
      "Tell the model in its system prompt not to reveal HR data",
      "Filter retrieved documents by the user's own permissions",
      "Tune the model on examples of refusing to answer HR questions",
      "Raise the safety filter settings to the strictest level"
    ],
    answer: 1,
    rationale: "Access control has to be enforced at retrieval, before content reaches the model. Prompts and tuning can be bypassed, and safety filters target harmful content rather than your company's permissions."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Audits & Logs",
    prompt: "Auditors require that audit logs from 80 projects are kept for seven years and cannot be changed or deleted, even by project owners. What should you build?",
    options: [
      "A weekly log export to a spreadsheet for auditors",
      "A log sink in each project to a bucket that is owned by that project",
      "An aggregated sink to a locked bucket in a separate audit project",
      "A longer retention setting on the _Default log bucket of each project"
    ],
    answer: 2,
    rationale: "An organization-level aggregated sink collects the logs in one place that project owners don't control, and a locked retention policy prevents changes or early deletion. Buckets in each project leave the logs under the control of the people being audited."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Security Controls",
    prompt: "A company with 150 projects wants one place to see misconfigurations, vulnerabilities and active threats, ranked by risk. What should you turn on?",
    options: [
      "Cloud Asset Inventory exports to BigQuery",
      "Cloud Monitoring dashboards in each of the projects",
      "VPC Flow Logs on every subnet, with a log-based metric",
      "Security Command Center at the organization level"
    ],
    answer: 3,
    rationale: "Security Command Center brings together posture findings, vulnerabilities and threat detection across the organization. Asset Inventory lists resources without judging the risk, and the others show only operational or network data."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Data Ownership",
    prompt: "A bank must approve each request by Google support staff to access its data before the access happens. What should you enable?",
    options: [
      "Essential Contacts",
      "Data Access audit logs",
      "Access Transparency",
      "Access Approval"
    ],
    answer: 3,
    rationale: "Access Approval requires your explicit approval before Google personnel can access your content. Access Transparency logs that access after the fact, Data Access logs cover your own users and services, and Essential Contacts only routes notifications."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Health Records",
    prompt: "A startup will store patient records on Google Cloud and must comply with HIPAA. Which two steps are required on its side? (Choose two.)",
    options: [
      "Sign a Business Associate Agreement with Google",
      "Get a HIPAA certificate from the US government",
      "Keep patient data only in products the BAA covers",
      "Host the whole workload on sole-tenant nodes",
      "Store all encryption keys outside Google Cloud"
    ],
    answer: [0, 2],
    rationale: "Customers handling protected health information need a BAA with Google and must use covered products for that data. Sole-tenant nodes and external keys are optional controls, and there is no official government HIPAA certificate."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Organization Policy",
    prompt: "A project owner shared a bucket with a personal Gmail account. You must prevent IAM grants to identities outside the company throughout the organization. What should you configure?",
    options: [
      "Public access prevention on all buckets",
      "Uniform bucket-level access on all buckets",
      "The domain restricted sharing constraint",
      "The resource location restriction constraint"
    ],
    answer: 2,
    rationale: "Domain restricted sharing limits IAM grants to identities from the domains you allow. Uniform access removes object ACLs, public access prevention blocks only allUsers and allAuthenticatedUsers, and the location constraint controls regions."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Least Privilege",
    prompt: "Hundreds of users were given the Editor role during a migration. You want to reduce their access based on what they really use, without breaking their work. What should you use first?",
    options: [
      "A script that changes Editor to Viewer for all users",
      "A survey of the roles users need",
      "An organization policy that disables basic roles",
      "IAM role recommendations from Active Assist"
    ],
    answer: 3,
    rationale: "IAM Recommender compares granted permissions with recent use and suggests smaller roles. Removing access from everyone at once breaks work, surveys are unreliable, and the constraint you'd need would not tell you which roles people require."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Secure Remote Access",
    prompt: "Administrators need SSH access to VMs that have no external IP addresses. Access must depend on IAM, and no bastion host or VPN should be needed. What should you use?",
    options: [
      "Identity-Aware Proxy TCP forwarding",
      "Serial console access on each of the VMs",
      "Cloud NAT with a port forwarding rule",
      "A Cloud Armor allowlist"
    ],
    answer: 0,
    rationale: "IAP TCP forwarding tunnels SSH over HTTPS after checking the user's identity and IAM role, and the VMs stay private. Cloud NAT handles outbound connections only, and Cloud Armor does not provide access to VMs."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Personal Data",
    prompt: "A company does not know which of its 3,000 BigQuery tables hold personal data. It needs an ongoing inventory, including tables that are added later. What should you use?",
    options: [
      "Policy tags applied by the owner of each table",
      "Dataplex data quality rules on each table",
      "A one-time DLP inspection job on each table",
      "Sensitive Data Protection discovery"
    ],
    answer: 3,
    rationale: "The discovery service in Sensitive Data Protection continuously profiles data across projects and reports where sensitive data is, including in new tables. One-time jobs go out of date, quality rules check validity, and policy tags need someone to know the content already."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Software Development Lifecycle",
    prompt: "Developers work on branches that live for two months. Merges are painful, and serious bugs appear just before each release. Which change to the development process helps the most?",
    options: [
      "Give each team its own repository and merge them once per quarter",
      "Add a two-week code freeze and a manual test phase before releases",
      "Require three approvals on every merge from a long-lived branch",
      "Merge small changes to the main branch daily, behind feature flags"
    ],
    answer: 3,
    rationale: "Trunk-based development with small, frequent merges finds integration problems early, and feature flags keep unfinished work hidden. Freezes and extra approvals add delay without making the merges any smaller."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Continuous Integration",
    prompt: "Defects are usually found by testers a week after the code is written, when they are slow to fix. Where should you invest first?",
    options: [
      "A longer staging phase with a full manual regression",
      "Automated unit tests that run on every pull request",
      "More detailed monitoring dashboards in production",
      "A larger manual testing team at the end of the sprint"
    ],
    answer: 1,
    rationale: "Fast automated tests on each pull request give feedback in minutes, while the change is still fresh. The other options find problems later in the process, which is the issue you are trying to fix."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Root Cause Analysis",
    prompt: "A postmortem concludes that the root cause of an outage was that an engineer ran a command on the wrong cluster. What should you ask the team to do?",
    options: [
      "Keep asking why the system let one mistake cause an outage",
      "Accept the finding and send the engineer on a training course",
      "Close the postmortem, since the root cause has now been found",
      "Remove the engineer's production access"
    ],
    answer: 0,
    rationale: "Human error is where an investigation starts, not where it ends. Useful actions change the system, for example with clearer context, guardrails or a staged rollout. Blaming or restricting individuals hides information and leaves the weakness in place."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Troubleshooting",
    prompt: "Error rates jump five minutes after a release. The cause is unclear, and customers are affected. What should the on-call engineer do first?",
    options: [
      "Ask the developers to review the code",
      "Collect a full set of logs before changing anything",
      "Roll back the release, then investigate the cause",
      "Add more replicas and wait to see if errors go down"
    ],
    answer: 2,
    rationale: "During an incident, the priority is to reduce the impact on users. A recent release is the most likely cause, and a rollback is quick and safe. The logs and the code will still be there for analysis afterwards."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Service Catalog",
    prompt: "Teams use shared Terraform modules from an internal catalog. When the platform team fixes a module, some teams break and others never get the fix. What should you introduce?",
    options: [
      "A rule that modules cannot change once published at all",
      "One module copied into each of the teams' repositories",
      "Versioned modules with release notes and clear owners",
      "Automatic updates of all teams to the newest module"
    ],
    answer: 2,
    rationale: "Versioning lets teams choose when to upgrade, while owners and release notes make changes predictable. Copies drift apart, forced updates cause the breakages, and modules that never change cannot be fixed."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Disaster Recovery",
    prompt: "A company has a detailed disaster recovery plan that was written two years ago and has never been used. What gives the best evidence that it will work?",
    options: [
      "A contract that commits a vendor to a four-hour recovery time",
      "Regular failover drills that measure the real RTO and RPO",
      "A dashboard showing that nightly backup jobs were successful",
      "A yearly review in which managers read and sign the plan"
    ],
    answer: 1,
    rationale: "Only an exercise shows whether people, access, data and automation work together within the targets. A successful backup job does not prove that a restore works, and a signature or contract tests nothing."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Infrastructure Validation",
    prompt: "Terraform changes sometimes open firewall ports by mistake or fail halfway through in production. Which two checks should be added to the pipeline? (Choose two.)",
    options: [
      "An apply to a test environment before production",
      "A manual comparison of the console and the code",
      "A weekly backup of the Terraform module registry",
      "An approval from the finance team on each change",
      "Policy checks on the plan before it can be merged"
    ],
    answer: [0, 4],
    rationale: "Policy validation on the plan blocks unsafe settings such as open ports, and applying to a test environment shows whether the change succeeds. The others are slow or don't test the change."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Continuous Delivery",
    prompt: "A container works in staging but fails in production. You discover that the pipeline rebuilds the image from source for each environment. What should you change?",
    options: [
      "Build once, then promote the same image digest",
      "Use the same version tag for all of the rebuilt images",
      "Add a longer soak period in the staging environment",
      "Rebuild the images in all environments every night"
    ],
    answer: 0,
    rationale: "Promoting one immutable artifact, identified by its digest, means that production runs exactly what was tested. Rebuilding can pull in different dependencies, and a shared tag hides the difference."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Stakeholder Management",
    prompt: "The head of security opposes a cloud migration because of worries about data control. Their approval is needed. What is the most effective approach?",
    options: [
      "Involve them early and map each concern to a specific control",
      "Ask the CEO to overrule them so that the schedule is not delayed",
      "Continue with the plan, and present the finished design to them",
      "Send them Google's security white papers"
    ],
    answer: 0,
    rationale: "Influencing a stakeholder starts with understanding the concerns and working on the solution together, so that they can support the result. Going around them or presenting a finished design usually makes the resistance stronger."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Decision-Making",
    prompt: "Three teams have argued for six weeks about which database to use. Each meeting reopens the same points. How should you help them reach a decision that lasts?",
    options: [
      "Let each team use the database that it prefers for the time being",
      "Agree on criteria and a decision owner, then record the decision",
      "Choose the newest option, since it will be supported for longest",
      "Extend the discussion until all three teams fully agree on one"
    ],
    answer: 1,
    rationale: "Agreed criteria, a named decision owner and a written record, such as an architecture decision record, bring the debate to an end and explain the reasoning later. Waiting for complete agreement can go on forever, and three databases triple the running cost."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Customer Success",
    prompt: "A SaaS provider on Google Cloud signs many customers, but a third of them leave within a year. Most had stopped using the key features months earlier. What should the provider set up?",
    options: [
      "A longer minimum contract with a higher cancellation fee",
      "A larger support team that answers tickets more quickly",
      "A discount offered to customers when they ask to cancel",
      "Agreed success goals, usage tracking and regular reviews"
    ],
    answer: 3,
    rationale: "Customer success management is proactive: define the outcome the customer wants, watch adoption and step in when usage drops. The other options act after the customer has already lost interest."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Skills Readiness",
    prompt: "A company plans to move to GKE in nine months. Its operations staff know only virtual machines. Which two steps should come first? (Choose two.)",
    options: [
      "Move the most critical application to GKE for practice",
      "Assess the skills each role has against those it needs",
      "Hire a contractor to run the platform permanently",
      "Plan training with hands-on work on a pilot project",
      "Schedule all the training for after the migration"
    ],
    answer: [1, 3],
    rationale: "A skills assessment shows where the gaps are, and training linked to a pilot builds real experience before it matters. Training after the migration is too late, and practicing on a critical application puts the business at risk."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • CapEx to OpEx",
    prompt: "After moving to the cloud, the finance team is unhappy because the bill changes each month and nobody can explain why. What should you introduce first?",
    options: [
      "Approval by finance before any new resource is created",
      "Cost reports for each team, with budgets and forecasts",
      "A monthly email with the total from the Google invoice",
      "A fixed yearly payment that covers any level of usage"
    ],
    answer: 1,
    rationale: "Showback by team, with budgets and forecasts, explains the variation and gives finance the predictability it needs. Usage-based billing cannot simply be fixed, approval for each resource slows delivery, and a total alone explains nothing."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Business Continuity",
    prompt: "A flood closes a company's only call center. All of its cloud systems keep running, but customers cannot reach anyone for two days. What was missing?",
    options: [
      "A lower recovery time objective for the customer database",
      "A business continuity plan covering people and processes",
      "Multi-region call center software",
      "A higher availability SLA from the cloud service provider"
    ],
    answer: 1,
    rationale: "Disaster recovery restores systems, while business continuity covers the whole operation, including staff, workplaces and communication. The technology worked here, so more redundancy would not have helped."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Change Management",
    prompt: "A change board meets weekly and reviews every production change. Teams now bundle many changes together, and failures have increased. What should you propose?",
    options: [
      "Pre-approve low-risk changes that pass automated checks",
      "Hold the board meeting every day",
      "Allow all changes without review until the backlog is gone",
      "Ask teams to write longer risk assessments for the board"
    ],
    answer: 0,
    rationale: "Risk-based change management lets small, tested changes flow through automated controls and keeps human review for the risky ones. Smaller changes fail less often and are easier to reverse. More meetings or paperwork keep the bottleneck."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Resource Optimization",
    prompt: "Every quarter, a consultant finds idle disks and oversized VMs. They are cleaned up, and then the waste returns. How do you make the savings last?",
    options: [
      "Move all of the workloads to the smallest available machine types",
      "Give each resource an owner, and review recommendations monthly",
      "Set a lower quota for VMs and disks in every one of the projects",
      "Ask the consultant to visit every month instead of every quarter"
    ],
    answer: 1,
    rationale: "Waste returns when nobody is responsible for it. Labels that identify an owner, plus a regular review of Active Assist recommendations, make optimization part of normal work. Low quotas and tiny machines hurt workloads that need the capacity."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • API Management",
    prompt: "A public API managed in Apigee needs a change that will break existing clients. Hundreds of partners use it. How should you release the change?",
    options: [
      "Change the API and return an error that explains the new format",
      "Ask every partner to update their client on the same agreed date",
      "Publish a new version and retire the old one after a notice period",
      "Change the API at a quiet time and email the partners the next day"
    ],
    answer: 2,
    rationale: "Versioning lets partners move when they are ready, and a published deprecation period gives a clear end date. Any approach that changes the live contract in one step breaks clients that have not been updated."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • API Management",
    prompt: "One partner's faulty client sends huge bursts of calls to your Apigee API and slows it down for all of the other partners. What should you configure?",
    options: [
      "A larger backend, scaled to absorb the partner's bursts",
      "Response caching with a long expiry for all of the calls",
      "Quota and spike arrest policies, applied to each API key",
      "A firewall rule that blocks the partner's IP range for good"
    ],
    answer: 2,
    rationale: "Quotas and spike arrest limit each consumer, so that one partner cannot use up shared capacity. A bigger backend pays for the fault, caching doesn't suit every call, and a permanent block cuts off a legitimate partner."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • Testing Frameworks",
    prompt: "Before a launch, you must confirm that an API on GKE can handle 50,000 requests per second. A test from one laptop reaches only 2,000. What should you do?",
    options: [
      "Run a distributed load test from many workers against staging",
      "Run the unit test suite with a larger number of parallel threads",
      "Wait for launch day, and watch the autoscaler in production",
      "Multiply the laptop's result by the number of production nodes"
    ],
    answer: 0,
    rationale: "Generating high load needs many workers, for example a load testing tool on its own GKE cluster, aimed at a production-like environment. Extrapolating from a small test misses bottlenecks such as database connections and quotas."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • Testing Frameworks",
    prompt: "A team has 900 end-to-end tests and very few unit tests. The suite takes four hours, and random failures are ignored. What should you advise?",
    options: [
      "Move most checks to unit and integration tests, keep few end-to-end",
      "Delete the tests that fail most often, and leave the rest as they are",
      "Run the end-to-end suite only once a month",
      "Retry each failed test up to five times, and accept any that passes"
    ],
    answer: 0,
    rationale: "The test pyramid puts most checks in fast, reliable unit tests, with fewer integration tests and only a small set of end-to-end tests. Retries and deletion hide real defects, and monthly runs give feedback too late."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • Migration Tooling",
    prompt: "You are moving an Oracle database with many stored procedures to Cloud SQL for PostgreSQL. You need help converting the schema and code, and minimal downtime. Which tool should you use?",
    options: [
      "Storage Transfer Service with an Oracle export file",
      "BigQuery Data Transfer Service with an Oracle source",
      "Database Migration Service with a conversion workspace",
      "Migrate to Virtual Machines with continuous replication"
    ],
    answer: 2,
    rationale: "Database Migration Service supports Oracle to PostgreSQL. Its conversion workspace helps convert the schema and code, and change data capture keeps the target in sync until cutover. Migrate to Virtual Machines would only rehost Oracle as it is."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • Migration Tooling",
    prompt: "A company is moving a Teradata data warehouse to BigQuery and has thousands of SQL scripts. What should you use to speed up the conversion?",
    options: [
      "Dataflow templates that run the Teradata SQL as it is",
      "Datastream with Teradata as the change data source",
      "Database Migration Service with a PostgreSQL target",
      "BigQuery Migration Service with batch SQL translation"
    ],
    answer: 3,
    rationale: "BigQuery Migration Service assesses the warehouse and translates SQL dialects, including Teradata, in bulk. Database Migration Service targets operational databases, and neither Datastream nor Dataflow translates SQL scripts."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • Migration Tooling",
    prompt: "You are using Migrate to Virtual Machines to move 80 servers with continuous replication. How do you check that a server works on Google Cloud before the cutover, without affecting the source?",
    options: [
      "Create a test clone from the replicated data and validate it",
      "Cut over during the night, and roll back if the tests fail",
      "Stop the source server and start the replica for one hour",
      "Compare the disk sizes of the source and the replicated copy"
    ],
    answer: 0,
    rationale: "Test clones start a copy of the replicated VM in Google Cloud while the source keeps running and replicating. The other options either interrupt the source or do not show that the application works."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • Gemini Cloud Assist",
    prompt: "A deployment to GKE fails, and an operations engineer who is new to the platform must find out why. They want help that looks at logs, configuration and metrics together and suggests a likely cause. What should they use?",
    options: [
      "Cloud Asset Inventory change history",
      "Gemini Cloud Assist investigations",
      "The Active Assist recommendation hub",
      "The pricing calculator"
    ],
    answer: 1,
    rationale: "Gemini Cloud Assist investigations analyze logs, configuration and metrics around a problem, then present observations and likely causes. Active Assist focuses on optimization, and Asset Inventory shows changes without diagnosing them."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Cloud Shell",
    prompt: "An engineer installs a command-line tool in Cloud Shell with apt. The next day the tool is gone, but their scripts in the home directory are still there. What explains this?",
    options: [
      "Cloud Shell resets when projects change",
      "The engineer's IAM role does not allow installed tools",
      "Cloud Shell removes tools that are not signed by Google",
      "Only the home directory persists between sessions"
    ],
    answer: 3,
    rationale: "Cloud Shell runs on a temporary VM, and only the 5 GB home directory is kept. Tools can be installed under the home directory, set up by a startup script there, or added through a custom image."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • API Access",
    prompt: "A Python service should call Google Cloud APIs with the same code on a developer's laptop and on Cloud Run, without handling any key files. What should the code use?",
    options: [
      "An API key in an environment variable",
      "A service account key in the repository",
      "Application Default Credentials",
      "A hard-coded OAuth token"
    ],
    answer: 2,
    rationale: "Application Default Credentials find the right identity in each environment: the developer's login on a laptop and the attached service account on Cloud Run. Keys and fixed tokens can leak and need manual rotation."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Google Cloud SDK",
    prompt: "An analyst wants to know how much data a BigQuery query will process before running it from a terminal. What should they do?",
    options: [
      "Run bq query with a limit of ten rows",
      "Run bq query with the dry run flag",
      "Run bq show on the dataset that is queried",
      "Run gcloud billing to list the last costs"
    ],
    answer: 1,
    rationale: "A dry run validates the query and reports the bytes it would process, at no charge. A row limit generally does not reduce the bytes scanned, billing data shows only past costs, and bq show describes the dataset."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Infrastructure as Code",
    prompt: "A production VPC was created in the console years ago. You want to manage it with Terraform, without any interruption. What should you do?",
    options: [
      "Write matching code, and run apply to let Terraform replace the VPC",
      "Write matching code, import the VPC, and check for an empty plan",
      "Create a second VPC from the code, and leave the old one unmanaged",
      "Delete the VPC during a quiet period, then create it from the code"
    ],
    answer: 1,
    rationale: "Importing adds the existing resource to the Terraform state. A plan with no changes then confirms that the code matches reality. Applying without an import tries to create a second network with the same name and fails."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • API Best Practices",
    prompt: "A nightly job lists two million objects through a Google API. It uses too much memory and downloads fields it never reads. Which two changes follow API best practice? (Choose two.)",
    options: [
      "Request only the fields that the job needs",
      "Ask for all of the results in a single response",
      "Turn off TLS to make each response smaller",
      "Process results page by page using page tokens",
      "Send the same request from ten parallel clients"
    ],
    answer: [0, 3],
    rationale: "Pagination keeps memory use constant, and a partial response with a field mask reduces the size of each page. Google APIs cap the page size, duplicate requests waste quota, and TLS is required."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Cloud Emulators",
    prompt: "A team uses the Spanner emulator in its CI pipeline. A developer suggests using it to estimate production query latency as well. What should you advise?",
    options: [
      "Use it for functional tests, and measure latency on a real instance",
      "Use it for latency only, since it has no support for transactions",
      "Use it for both, but multiply the results by the number of nodes",
      "Use it for both, since the emulator runs the same storage engine"
    ],
    answer: 0,
    rationale: "Emulators are built for correct local behavior, not for performance. They run in memory on one machine, so timing says nothing about a distributed production instance."
  },
  {
    section: "section-6",
    domain: "Section 6.1 • Operational Excellence",
    prompt: "Which two practices best reflect the operational excellence pillar of the Well-Architected Framework? (Choose two.)",
    options: [
      "Give every engineer Owner access to speed up fixes",
      "Learn from incidents and improve continuously",
      "Avoid changes to production for as long as possible",
      "Automate routine changes and manage them as code",
      "Buy the longest commitments for all of the resources"
    ],
    answer: [1, 3],
    rationale: "Operational excellence is about readiness, incident management, automated and managed change, and continuous improvement. Broad access breaks the security pillar, avoiding change makes each change riskier, and commitments belong to cost optimization."
  },
  {
    section: "section-6",
    domain: "Section 6.2 • Alerting Strategy",
    prompt: "On-call engineers are paged 40 times a night, mostly for high CPU on single VMs when users see no problem. How should you change the alerting?",
    options: [
      "Raise the CPU threshold from 80% to 95% on all of the existing alerts",
      "Send the pages to the whole team, so that somebody will always react",
      "Turn off the alerts at night, and review them later",
      "Page on user-facing symptoms, and send the rest to a ticket queue"
    ],
    answer: 3,
    rationale: "A page should mean that users are affected and someone must act now. Causes such as high CPU belong on dashboards or in tickets. A higher threshold still pages on something users may never notice."
  },
  {
    section: "section-6",
    domain: "Section 6.2 • Profiling",
    prompt: "A Java service on GKE uses twice as much CPU as last month, although traffic is the same. You need to know which functions use the CPU in production, with little overhead. What should you use?",
    options: [
      "Cloud Trace",
      "Cloud Profiler",
      "Uptime checks",
      "Error Reporting"
    ],
    answer: 1,
    rationale: "Cloud Profiler continuously samples CPU and memory use in production and attributes it to functions, with very low overhead. Trace shows latency across services, Error Reporting groups exceptions, and uptime checks test availability."
  },
  {
    section: "section-6",
    domain: "Section 6.2 • Monitoring & Logging",
    prompt: "An application writes a log line each time a payment is declined. The business wants a chart of declines and an alert when they rise sharply. The code cannot be changed this month. What should you create?",
    options: [
      "An uptime check on the payment provider's website",
      "A log sink to Cloud Storage with a daily script",
      "A log-based metric with an alerting policy",
      "A custom metric written in the code"
    ],
    answer: 2,
    rationale: "A log-based metric counts matching log entries and can be charted and alerted on like any other metric, with no code change. A daily script is too slow, and a custom metric means changing the application."
  },
  {
    section: "section-6",
    domain: "Section 6.2 • Monitoring & Logging",
    prompt: "An operations team supports 30 projects and wants one dashboard and one set of alerting policies for all of them. What should you set up?",
    options: [
      "A scoping project whose metrics scope includes all 30 projects",
      "A Compute Engine VM that polls all 30 projects for their metrics",
      "A separate dashboard in each project, with links on a wiki page",
      "A single shared project into which all of the workloads are moved"
    ],
    answer: 0,
    rationale: "A metrics scope lets one project view and alert on metrics from many others. Separate dashboards don't give one view, a polling VM is one more thing to run, and merging projects breaks isolation."
  },
  {
    section: "section-6",
    domain: "Section 6.3 • Release Management",
    prompt: "A marketing launch needs a feature to go live at exactly 09:00. The code must be deployed to production days earlier, with no visible change for users. Which technique should you use?",
    options: [
      "Deploy as a canary to 10% of users, then to all at 09:00",
      "Deploy with the feature flag off, then turn it on at 09:00",
      "Deploy to a second region, then change DNS records at 09:00",
      "Deploy the code with a rolling update that starts at 08:55"
    ],
    answer: 1,
    rationale: "A feature flag separates deployment from release, so the code can be tested in place and switched on in an instant. Rolling updates and DNS changes take time to complete, and a canary shows the feature to some users early."
  },
  {
    section: "section-6",
    domain: "Section 6.3 • Rollback",
    prompt: "A new revision of a Cloud Run service returns errors. The previous revision was healthy. What is the fastest safe way to recover?",
    options: [
      "Rebuild the older source code and deploy it again",
      "Delete the service, and create it from Terraform",
      "Send all of the traffic to the previous revision",
      "Raise the memory limit on the new revision"
    ],
    answer: 2,
    rationale: "Cloud Run keeps earlier revisions, so moving traffic back takes effect within seconds and needs no build. Rebuilding is slower, deleting the service causes an outage, and more memory is only a guess."
  },
  {
    section: "section-6",
    domain: "Section 6.4 • Supporting Solutions",
    prompt: "Every week the support team spends ten hours restarting a service that slowly runs out of memory. What is the best response?",
    options: [
      "Add a support engineer to restart it more quickly",
      "Give the service much more memory, so that restarts are less common",
      "Document the restart steps, so that anyone in the team can do them",
      "Automate the restart now, and schedule a fix for the memory leak"
    ],
    answer: 3,
    rationale: "Repeated manual work is toil. Automating it relieves the team straight away, and fixing the leak removes the cause. More people, more documents or more memory keep the toil going."
  },
  {
    section: "section-6",
    domain: "Section 6.5 • Quality Control",
    prompt: "A team has doubled how often it deploys. Management wants to know whether quality has suffered. Which measure answers that best?",
    options: [
      "The number of commits per day",
      "The percentage of code with comments",
      "The change failure rate",
      "The open ticket count"
    ],
    answer: 2,
    rationale: "Change failure rate is the share of deployments that cause a failure in production, so it shows directly whether faster delivery has hurt quality. The other numbers measure activity or style."
  },
  {
    section: "section-6",
    domain: "Section 6.6 • Chaos Engineering",
    prompt: "A team wants to run its first chaos experiment on a production service. How should it begin?",
    options: [
      "Start with the most critical service at its busiest time of the day",
      "State the expected behavior, limit the scope, and set a stop condition",
      "Inject several different faults at once to save time on the tests",
      "Shut down a whole region without warning to get a realistic result"
    ],
    answer: 1,
    rationale: "A chaos experiment tests a hypothesis about steady state, with a small blast radius and a clear condition for stopping. Large, unannounced or combined faults put users at risk and make the result hard to interpret."
  },
  {
    section: "section-6",
    domain: "Section 6.6 • Load Testing",
    prompt: "A service passes a 20-minute load test at peak traffic, but in production it slows down after about three days without a restart. Which test would have found this?",
    options: [
      "A soak test at normal load over several days",
      "A spike test that doubles traffic in one minute",
      "A smoke test after each of the deployments",
      "A stress test that raises load until it breaks"
    ],
    answer: 0,
    rationale: "Soak tests hold a steady load for a long time and reveal slow problems such as memory leaks, growing queues and connections that are never closed. The others are all short."
  },
  {
    section: "section-6",
    domain: "Section 6.2 • Service Level Indicators",
    prompt: "You are defining an availability SLI for a web shop behind an Application Load Balancer. Which measurement best reflects what users experience?",
    options: [
      "The average CPU utilization of the backend VMs",
      "The share of load balancer requests that succeed",
      "The uptime reported by the VM operating systems",
      "The number of healthy VMs in the instance group"
    ],
    answer: 1,
    rationale: "A good SLI measures what users see, as close to them as possible. The ratio of successful requests at the load balancer does this. VMs can look healthy while users receive errors."
  },
  {
    section: "section-6",
    domain: "Section 6.2 • Monitoring & Logging",
    prompt: "Users in Asia report that a site is sometimes unreachable, yet all internal metrics look normal. What should you add to find such problems before users do?",
    options: [
      "A CPU dashboard for each backend VM",
      "More detailed application logs in the Asian region",
      "A weekly report of the errors that users have sent",
      "Uptime checks that run from several world regions"
    ],
    answer: 3,
    rationale: "Uptime checks test the site from outside, from several locations, so they catch network, DNS and routing problems that internal metrics miss. The other options look only at the inside or rely on users."
  },
  {
    section: "section-6",
    domain: "Section 6.3 • Deployment Strategy",
    prompt: "A blue/green release needs to rename a database column that both versions use. How do you keep rollback possible?",
    options: [
      "Give the new version its own empty copy of the whole database",
      "Rename the column, and restore a backup if a rollback is needed",
      "Rename the column just before switching traffic to the new version",
      "Add the new column, support both, and remove the old one later"
    ],
    answer: 3,
    rationale: "The expand-and-contract pattern keeps the schema compatible with both versions, so traffic can move back at any time. Renaming in one step breaks the old version, and restoring a backup loses recent writes."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-1",
    domain: "Altostrat Media • Media Search",
    prompt: "Altostrat Media wants editors to find moments in its video library with requests such as 'sunset interviews on a beach', although most files have no useful tags. The library already sits in Cloud Storage. What should you propose?",
    options: [
      "Extract metadata and embeddings with multimodal models, then use vector search",
      "Transcode each video to a smaller format, then list them by upload date",
      "Store file names in Cloud SQL, and search them with a full-text index",
      "Ask editors to tag the full archive by hand, then filter it with SQL queries"
    ],
    answer: 0,
    rationale: "Multimodal models can describe video and create embeddings, and vector search then matches by meaning. This also meets the case study's goal of generative AI metadata extraction. File names and dates do not describe the content."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-2",
    domain: "Altostrat Media • Archive Migration",
    prompt: "Altostrat Media must move 300 TB of on-premises archive files to Cloud Storage. A 10 Gbps Cloud Interconnect is already in place with plenty of spare capacity. The team wants checks on data integrity and little custom work. What should you use?",
    options: [
      "Datastream with the file server as its source",
      "Several Transfer Appliances shipped to the studio",
      "A custom upload script that runs on one server",
      "Storage Transfer Service with on-premises agents"
    ],
    answer: 3,
    rationale: "At 10 Gbps, 300 TB takes a few days, so an online transfer is practical. Storage Transfer Service agents run in parallel, verify checksums and retry. An appliance is best when bandwidth is limited, and Datastream handles databases."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-3",
    domain: "Altostrat Media • Staff Identity",
    prompt: "Altostrat Media's staff sign in with a third-party identity provider. They need access to Google Cloud resources, and the company does not want to create or sync separate Google accounts. What should you use?",
    options: [
      "Workforce Identity Federation",
      "Google Cloud Directory Sync",
      "Workload Identity Federation",
      "A service account for each team"
    ],
    answer: 0,
    rationale: "Workforce Identity Federation lets people sign in with an external identity provider, without syncing accounts. Workload Identity Federation is for applications, Directory Sync creates Google accounts, and shared service accounts hide who did what."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-4",
    domain: "Altostrat Media • Cost Management",
    prompt: "Cost management is a top priority for Altostrat Media, but nobody can say which content teams drive the storage and AI spending. What should you set up first?",
    options: [
      "A one-time audit of the invoices by an external consultant",
      "Labels for each team, with billing data exported to BigQuery",
      "A lower quota on AI requests for all of the content teams",
      "A three-year commitment that covers all current spending"
    ],
    answer: 1,
    rationale: "Labels and billing export show what each team spends, which is needed before any optimization or accountability. Quotas may block valuable work, an audit is only a snapshot, and committing before you understand usage is risky."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-5",
    domain: "Altostrat Media • Transcoding",
    prompt: "Altostrat Media transcodes videos in Cloud Run functions. Long recordings now hit the timeout, and engineers spend a lot of time on codec settings. What should you advise?",
    options: [
      "Move the functions to a large VM",
      "Limit uploads to videos that are under ten minutes",
      "Use the Transcoder API, started by an upload event",
      "Split the function into a chain of shorter functions"
    ],
    answer: 2,
    rationale: "The Transcoder API is a managed service for converting video, so long jobs and codec handling are no longer the team's problem. Chained functions add complexity, an always-on VM adds operations work, and limiting uploads fails the business."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-6",
    domain: "Altostrat Media • Observability",
    prompt: "Altostrat Media uses Prometheus for its Kubernetes clusters on premises and in the cloud, and alerts arrive by email. It wants one view and faster reactions, while keeping its existing PromQL queries. What should you recommend?",
    options: [
      "Managed Service for Prometheus, with alerts sent to a paging tool",
      "Cloud Trace on all of the services, with a daily summary by email",
      "A larger Prometheus server in each cluster, with more email groups",
      "Log-based metrics in place of Prometheus, with new dashboards"
    ],
    answer: 0,
    rationale: "Managed Service for Prometheus collects metrics from all clusters into Cloud Monitoring and still supports PromQL, and notification channels can page the person on call. Bigger separate servers keep the views apart, and email stays slow."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-1",
    domain: "Cymbal Retail • Database Targets",
    prompt: "Cymbal Retail is leaving its data center and wants managed services for its MongoDB and Redis databases, with as few application changes as possible. Which targets fit best?",
    options: [
      "Firestore with MongoDB compatibility, and Memorystore",
      "Bigtable for both, using a separate table for each",
      "Spanner for both, with the data model redesigned first",
      "Cloud SQL for PostgreSQL, and Cloud Storage for caching"
    ],
    answer: 0,
    rationale: "Firestore offers a MongoDB-compatible API, and Memorystore supports the Redis protocol, so existing drivers mostly keep working. The other targets need a new data model and rewritten code."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-2",
    domain: "Cymbal Retail • Catalog Generation",
    prompt: "Cymbal Retail must generate descriptions for four million catalog items with Gemini. The results are reviewed over the following weeks, so speed is not important, but cost is. How should you run it?",
    options: [
      "Reserve provisioned throughput for the whole year",
      "Submit batch prediction jobs to Gemini",
      "Send online requests from many parallel clients",
      "Host an open model on GPUs that are always running"
    ],
    answer: 1,
    rationale: "Batch prediction is discounted compared with online requests and suits large jobs with no latency needs. Provisioned throughput and always-on GPUs are for steady, time-sensitive traffic."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-3",
    domain: "Cymbal Retail • Customer Data",
    prompt: "Shoppers sometimes type credit card numbers into Cymbal Retail's new chat assistant. The chat transcripts are kept for quality checks. What should you add?",
    options: [
      "A message that asks shoppers not to enter card numbers",
      "Encryption of the transcripts with a customer-managed key",
      "Redaction with Sensitive Data Protection before storage",
      "A rule that deletes all of the transcripts after 90 days"
    ],
    answer: 2,
    rationale: "Redacting card numbers before the transcript is stored keeps them out of the system and reduces PCI scope. A warning is often ignored, encryption still stores the numbers, and deletion after 90 days leaves them there until then."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-4",
    domain: "Cymbal Retail • Human Review",
    prompt: "Cymbal Retail reviews every AI-generated product description by hand, and reviewers cannot keep up. Leaders want to know where less review would be safe. What should you do first?",
    options: [
      "Hire more reviewers until there is no backlog",
      "Measure rejection rates by product category",
      "Ask the model to rate its own descriptions",
      "Publish everything, and correct errors afterwards"
    ],
    answer: 1,
    rationale: "Rejection rates by category show where the output is reliable and where it is not, so the process can change based on evidence. Publishing everything breaks the case study's requirement for human review, and a model's rating of its own work is not reliable evidence."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-5",
    domain: "Cymbal Retail • Supplier Integration",
    prompt: "Cymbal Retail's larger suppliers can now call APIs and want to send product updates in real time in place of nightly SFTP files. Cymbal needs sign-up, keys, limits and usage reports for each supplier. What should you advise?",
    options: [
      "Expose the service through Apigee with a developer portal",
      "Publish the service's Cloud Run URL to all of the suppliers",
      "Give suppliers write access to a shared Pub/Sub topic",
      "Give each supplier a database user with insert permission"
    ],
    answer: 0,
    rationale: "Apigee provides a developer portal, API keys, quotas and analytics for each consumer. The other options expose internal systems directly and give no control or reporting for each supplier."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-6",
    domain: "Cymbal Retail • Search Rollout",
    prompt: "Cymbal Retail is replacing keyword search with conversational product search. It must prove that conversion improves, and limit the damage if it does not. How should you release it?",
    options: [
      "Launch it in the quietest week of the year for all shoppers",
      "Give it to a small share of shoppers, and compare conversion",
      "Launch it to all shoppers, and compare with the previous year",
      "Test it with employees for a month, then launch it to everyone"
    ],
    answer: 1,
    rationale: "A controlled experiment on a small share of traffic measures the effect and limits the risk. Year-on-year comparison mixes in other factors, and employees do not behave like shoppers."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-1",
    domain: "EHR Healthcare • Health Insights",
    prompt: "EHR Healthcare wants to analyze trends across providers that send records in HL7v2 and FHIR formats. What should the ingestion and analytics design use?",
    options: [
      "Cloud SQL, with one table for each provider",
      "Bigtable, with the patient name as the row key",
      "Cloud Healthcare API, with export to BigQuery",
      "Pub/Sub, with raw messages kept in Memorystore"
    ],
    answer: 2,
    rationale: "Cloud Healthcare API natively stores HL7v2 and FHIR data. FHIR resources can be exported or streamed to BigQuery, and HL7v2 messages can be mapped to FHIR or loaded through a pipeline. The other designs leave you to parse medical formats yourself, and a patient name in a row key exposes personal data."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-2",
    domain: "EHR Healthcare • Environment Provisioning",
    prompt: "EHR Healthcare needs to create new, identical environments quickly whenever demand grows. Today, engineers build each one by hand, and they all differ slightly. What should you implement?",
    options: [
      "One large environment shared by all customers",
      "A VM snapshot for each environment",
      "A checklist that engineers follow in the console",
      "Terraform modules applied through a pipeline"
    ],
    answer: 3,
    rationale: "Infrastructure as code run by a pipeline makes environments repeatable and quick to create. Checklists still depend on manual work, snapshots leave out networks and managed services, and one shared environment does not meet the need."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-3",
    domain: "EHR Healthcare • Analytics Privacy",
    prompt: "EHR Healthcare's data scientists want to study health trends. They do not need to know who the patients are. How should you give them access?",
    options: [
      "Provide the full data on encrypted laptops only",
      "Provide a de-identified copy of the data",
      "Provide the full data with audit logs turned on",
      "Provide the full data after they sign an NDA"
    ],
    answer: 1,
    rationale: "De-identification removes the identifiers the analysis does not need, which follows the principle of minimum necessary access. Logging, encryption and agreements are useful, but they still expose patient identities."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-4",
    domain: "EHR Healthcare • Migration Order",
    prompt: "One of EHR Healthcare's colocation leases ends in five months, while the others run for years. Legacy insurer integrations are staying on premises. How should the migration be ordered?",
    options: [
      "Start with the legacy insurer integrations in all of the sites",
      "Start with the applications in the site whose lease is ending",
      "Start all sites at once, so that everything finishes together",
      "Start with the largest databases, wherever they are hosted"
    ],
    answer: 1,
    rationale: "The lease date is the fixed business deadline, so that site sets the order. The insurer integrations are explicitly staying in place, and starting everything at once spreads the team too thinly to meet the deadline."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-5",
    domain: "EHR Healthcare • Insurer Onboarding",
    prompt: "EHR Healthcare takes months to connect each new insurance provider, because every integration is built from scratch. What should you advise the development team to do?",
    options: [
      "Offer a standard, documented API with reusable adapters",
      "Assign a dedicated developer to every new insurance provider",
      "Ask all insurers to install EHR Healthcare's own software",
      "Give each insurer direct database access"
    ],
    answer: 0,
    rationale: "A standard API with documentation and reusable adapters turns onboarding into configuration rather than custom development. Direct database access is insecure, and one developer for each insurer does not scale."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-6",
    domain: "EHR Healthcare • Consistent Logging",
    prompt: "EHR Healthcare must keep logs from its cloud and on-premises systems in one place, with the same retention rules. What should you set up?",
    options: [
      "Cloud Logging for cloud systems, and local files for the others",
      "Agents that send all logs to a central Cloud Logging bucket",
      "A shared folder in each site, with a different cleanup script",
      "A weekly upload of on-premises log files to an analyst's laptop"
    ],
    answer: 1,
    rationale: "Agents can send on-premises logs to Cloud Logging, where one log bucket applies the same retention and access rules to everything. The other options keep the logs apart or apply different rules to them."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-1",
    domain: "KnightMotives • Rural Connectivity",
    prompt: "KnightMotives vehicles often drive through rural areas with no signal. Driver assistance must keep working, and trip data must reach the cloud eventually. Which design fits?",
    options: [
      "Run critical functions in the car, and sync buffered data later",
      "Keep the trip data in the car until its next visit to a dealer",
      "Send all of the sensor data to the cloud, and wait for each reply",
      "Turn off driver assistance whenever the connection is not available"
    ],
    answer: 0,
    rationale: "Safety-related functions must run locally because the network cannot be relied on, and buffering lets data sync when a connection returns. Depending on the cloud for each decision fails with no signal, and dealer visits are far too rare."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-2",
    domain: "KnightMotives • Plant Connectivity",
    prompt: "KnightMotives has plants connected by a mix of Cloud Interconnect and HA VPN. The plants must also reach each other over Google's network, with central management. What should you configure?",
    options: [
      "Network Connectivity Center, with the links as spokes",
      "VPC Network Peering between each pair of the plants",
      "A separate VPN mesh built between all of the plants",
      "Cloud NAT gateways in the region nearest to each plant"
    ],
    answer: 0,
    rationale: "Network Connectivity Center uses a hub, with Interconnect and VPN connections as hybrid spokes, and supports site-to-site data transfer. Peering connects VPC networks rather than plants, and a full mesh is hard to operate."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-3",
    domain: "KnightMotives • Breach Prevention",
    prompt: "After its past breaches, KnightMotives wants to detect threats early and respond in an organized way. Which two actions should come first? (Choose two.)",
    options: [
      "Give the security team Owner on every project",
      "Keep the past breaches confidential from staff",
      "Move all of the applications to a single project",
      "Turn on Security Command Center for the organization",
      "Write an incident response plan and rehearse it"
    ],
    answer: [3, 4],
    rationale: "Central detection and a rehearsed response plan meet the case study's need for a security framework and incident response. A single project removes isolation, broad Owner rights add risk, and staff need to learn from past incidents."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-4",
    domain: "KnightMotives • Upskilling",
    prompt: "KnightMotives must upskill its staff and improve communication between business and IT during a five-year transformation. What should you recommend?",
    options: [
      "Joint business and IT teams, with training for each role",
      "A separate innovation team that works apart from the others",
      "A monthly IT newsletter on progress",
      "Outsourcing all of the cloud work for the full five years"
    ],
    answer: 0,
    rationale: "Mixed teams share goals and language, and training matched to each role builds lasting skills. A separate team or outsourcing keeps the knowledge away from staff, and a newsletter is one-way communication."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-5",
    domain: "KnightMotives • In-Vehicle Software",
    prompt: "KnightMotives has a different code base for each vehicle model, so every fix is repeated many times. What should you advise the development teams to do?",
    options: [
      "Let each model's team choose its own languages and tools",
      "Build shared, versioned components, tested in one pipeline",
      "Freeze all of the current code, and fix only safety defects",
      "Copy the newest model's code into all of the older models"
    ],
    answer: 1,
    rationale: "Shared components with versions and automated tests mean that a fix is made once and reused by every model. Copying code recreates the duplication, and freezing it does not reduce the technical debt."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-6",
    domain: "KnightMotives • Over-the-Air Updates",
    prompt: "KnightMotives is about to send a software update to two million vehicles. How should it reduce the risk of a faulty release?",
    options: [
      "Release to all vehicles at night, when few of them are in use",
      "Release to all vehicles, and offer a fix at dealers if needed",
      "Release only to new vehicles, and leave older ones unchanged",
      "Release in stages, with health checks and automatic stop rules"
    ],
    answer: 3,
    rationale: "A staged rollout limits how many vehicles a defect can reach, and stop rules based on health data halt it early. Releasing to everyone at once exposes the whole fleet, and skipping older cars leaves them without fixes."
  }
];
