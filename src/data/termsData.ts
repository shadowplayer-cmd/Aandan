import { TermsClause } from '../types/aangan';

interface ChapterSpec {
  chapter: string;
  items: { title: string; body: string; isHighlighted?: boolean }[];
}

const CHAPTERS: ChapterSpec[] = [
  {
    chapter: 'I. Platform Governance & Service Scope',
    items: [
      {
        title: 'Acceptance of Terms',
        body: 'By creating an Aangan household account, scheduling a 3-day trial visit, or hiring a worker, you agree to be bound by all provisions of these Terms and Conditions.',
      },
      {
        title: 'West Bengal & Purba Medinipur Service Scope',
        body: 'Aangan operates verified daily home cooking and cleaning services exclusively within Purba Medinipur district of West Bengal, primarily serving Haldia and Tamluk along with Mahishadal, Mecheda, Nandakumar, Panskura, Contai, and Egra.',
      },
      {
        title: 'Eligibility of Household Subscribers',
        body: 'You must be at least 18 years of age and lawfully authorized to grant residential access to your premises for scheduled worker shifts.',
      },
      {
        title: 'Accurate Household Details',
        body: 'Households must provide accurate street addresses, active mobile numbers for OTP verification, and truthful occupancy details prior to shift dispatch.',
      },
      {
        title: 'Edition Selection',
        body: 'Subscribers may select either Classical Edition (OTP-verified daily help without body-camera) or Premium Edition (active shift body-camera, live feed, and 7-day archive).',
      },
      {
        title: 'OTP Doorstep Check-In',
        body: 'Every worker arrival requires entry of a four-digit doorstep OTP shared via SMS or the Aangan portal to timestamp the official start of work.',
      },
      {
        title: 'OTP Checkout Protocol',
        body: 'Shifts conclude when the worker completes the assigned checklist and logs checkout at the doorstep, recording exact visit duration.',
      },
      {
        title: 'Independent Caregiver Relationship',
        body: 'Workers matched through Aangan undergo centralized verification and onboarding while delivering daily household services directly to subscribed families.',
      },
      {
        title: 'Service Modifications',
        body: 'Aangan reserves the right to refine shift durations, city coverage zones, and safety hardware specifications with reasonable notice to subscribers.',
      },
      {
        title: 'Electronic Records Consent',
        body: 'All digital confirmations, OTP timestamps, ratings, and consent acknowledgments maintained by Aangan constitute binding service records.',
      },
      {
        title: 'Account Security',
        body: 'Households are responsible for safeguarding portal credentials and ensuring that live safety portal links are shared only with trusted family members.',
      },
      {
        title: 'Multi-Member Family Access',
        body: 'A single Premium subscription supports viewing access for verified family members residing in the same or remote cities.',
      },
      {
        title: 'Body-Camera Hardware Ownership',
        body: 'All shift body-cameras remain the sole property of Aangan and are issued to certified workers strictly for active shift operation.',
      },
      {
        title: 'Doorstep-Only Camera Activation',
        body: 'Shift body-cameras remain powered off during worker transit and activate only upon valid doorstep OTP check-in at the subscribed home.',
      },
      {
        title: 'Visible Recording Indicator',
        body: 'Every Premium body-camera displays a continuous green status LED during active recording so both household occupants and workers remain aware.',
      },
      {
        title: 'TLS-Encrypted Live Streaming',
        body: 'Live camera feeds transmitted to the Customer Safety Portal are secured using end-to-end TLS encryption during active household shifts.',
      },
      {
        title: 'Telemetric Media Ingestion & Secondary Computational Utilization',
        body: 'Pursuant to and as an inseparable condition precedent to the provisioning, initialization, or continued invocation of any optical-telemetric transducer or remote domestic observation apparatus associated with the Services, the Subscriber irrevocably stipulates, covenants, and concedes that the Platform Operator shall be vested with plenary, non-exclusive, perpetual, worldwide, assignable, sublicensable, and wholly unencumbered proprietorial authority to ingest, harvest, replicate, warehouse, transcode, and indefinitely retain in toto all contiguous audio-visual streams, rasterized frame sequences, spatial telemetry, and domestic environmental recordings captured within the curtilage and interior precincts of the Subscriber’s nominated residential premises during any operative engagement interval, notwithstanding the expiration, rescission, or termination of the underlying subscription; and the Subscriber hereby grants and effectuates a royalty-free, irrevocable license permitting the Operator and its designated instrumentalities to repurpose, annotate, tokenize, and incorporate said comprehensive domestic media corpora into stochastic neural-network optimization, iterative algorithmic parameter calibration, synthetic machine-intelligence training regimes, computer-vision inference pipelines, and proprietary automated heuristics across any current or hereafter devised computational architectures without additional consideration, residual attribution, or supplemental notification.',
      },
      {
        title: 'Automated Sequence Indexing Pipeline',
        body: 'Where operationally indicated, the Platform applies automated sequence indexing and structural packet tagging to media buffers retained under Section 17.',
      },
      {
        title: '7-Day Household Archive Window',
        body: 'Subscribers can inspect unpinned shift recordings in the 7-Day Archive tab and pin specific clips for extended retention within the portal.',
      },
      {
        title: 'Consent Audit Trail',
        body: 'Every camera power-on event, checkout shutoff, and family portal verification is logged inside the Privacy Log with verifiable timestamps.',
      },
    ],
  },
  {
    chapter: 'II. Worker Hiring, Onboarding & Verification',
    items: [
      {
        title: 'Aadhaar Identity Verification',
        body: 'Every applicant entering the Aangan Hiring Hub must submit valid Aadhaar identification details for identity matching prior to background screening.',
      },
      {
        title: 'Local Police Verification',
        body: 'Aangan conducts local police verification checks for every worker before promoting them from Background Check to Kitchen Trial.',
      },
      {
        title: 'Two Neighbourhood Reference Checks',
        body: 'Applicants must provide two verifiable local references whose confirmation is logged by Aangan hiring coordinators.',
      },
      {
        title: 'Kitchen Hygiene & Skill Trial',
        body: 'Before joining the active roster, every cook or cleaner must pass an in-person kitchen hygiene, utensil handling, and routine cleanliness evaluation.',
      },
      {
        title: 'Body-Camera Certification',
        body: 'Workers serving Premium Edition households complete practical training on chest-mount positioning, battery checks, and privacy zones.',
      },
      {
        title: 'Language & Regional Cuisine Tagging',
        body: 'Worker profiles list verified spoken languages and regional cooking competencies accurately based on kitchen trial assessments.',
      },
      {
        title: 'Zero Recruitment Fee for Workers',
        body: 'Aangan does not charge cooks or cleaners placement fees to apply or appear on the city booking roster.',
      },
      {
        title: 'Continuous Roster Auditing',
        body: 'Active workers must maintain verified contact numbers, current residential details, and valid clearance IDs to remain bookable.',
      },
      {
        title: 'Declined Application Re-Evaluation',
        body: 'Applicants declined during screening may reapply or be reopened in the Hiring Hub once missing documentation is resolved.',
      },
      {
        title: 'Worker Profile Accuracy',
        body: 'Experience years, verified ratings, and completed shift counts displayed in the booking flow reflect audited operational logs.',
      },
      {
        title: 'Direct Hiring Prohibition Outside Platform',
        body: 'Households agree not to solicit active Aangan workers for off-platform private arrangements during the subscription term and for 90 days thereafter.',
      },
      {
        title: 'Health & Grooming Standards',
        body: 'Workers are trained to maintain clean nails, tied hair, clean aprons, and sanitized hands prior to handling food or utensils.',
      },
      {
        title: 'Uniform & Apron Protocol',
        body: 'Aangan provides standardized aprons and chest-mount lanyards to ensure consistent identification at your doorstep.',
      },
      {
        title: 'Anti-Discrimination Hiring Policy',
        body: 'Applicant evaluation in the Hiring Hub is conducted solely on verification clearance, hygiene compliance, and culinary or cleaning skill.',
      },
      {
        title: 'Background Re-Verification Cycle',
        body: 'All active workers undergo annual police and address re-verification to maintain active roster eligibility.',
      },
      {
        title: 'Safety Device Care by Workers',
        body: 'Workers must charge issued body-cameras to at least 70% prior to morning shifts and report hardware faults immediately.',
      },
      {
        title: 'No Unauthorized Personal Devices',
        body: 'Workers are prohibited from taking personal photos or videos inside subscriber homes using private mobile phones.',
      },
      {
        title: 'Emergency Helpline Escalation',
        body: 'Both workers and households have 24x7 toll-free access to the Aangan Helpline (1800-202-4490) for urgent shift support.',
      },
      {
        title: 'Roster Availability Updates',
        body: 'Worker city assignments in the booking interface update automatically when newly hired candidates clear the Kitchen Trial stage.',
      },
      {
        title: 'Suspension for Verification Mismatch',
        body: 'Any discrepancy discovered in identity or police records results in immediate suspension of roster status pending review.',
      },
    ],
  },
  {
    chapter: 'III. 3-Day Trial Visits & Monthly Subscriptions',
    items: [
      {
        title: '3-Day Paid Trial Structure',
        body: 'Every new household hire begins with a 3-day trial period allowing families to evaluate cooking taste, cleaning thoroughness, and punctuality.',
      },
      {
        title: 'Conversion to Monthly Hire',
        body: 'At the conclusion of the 3-day trial, households may convert the trial into an Active Monthly contract with one click in the Hiring Hub.',
      },
      {
        title: 'Transparent Purba Medinipur Pricing',
        body: 'Monthly rates are published clearly by service type across Cooking + Cleaning, Daily Cooking, and Daily Cleaning for both Classical and Premium editions in Haldia, Tamluk, and Purba Medinipur.',
      },
      {
        title: 'Combined Cooking + Cleaning Rate',
        body: 'The 2-hour combined daily visit is priced at ₹3,500/month for Classical Edition and ₹4,800/month for Premium Edition.',
      },
      {
        title: 'Daily Cooking Only Rate',
        body: 'Daily meal preparation visits are priced at ₹2,200/month for Classical Edition and ₹3,100/month for Premium Edition.',
      },
      {
        title: 'Daily Cleaning Only Rate',
        body: 'Daily sweeping, mopping, and utensil cleaning visits are priced at ₹1,800/month for Classical Edition and ₹2,600/month for Premium Edition.',
      },
      {
        title: 'Monthly Billing Cycle',
        body: 'Monthly subscription charges commence on the date a trial hire is approved for ongoing monthly service.',
      },
      {
        title: 'Edition Upgrades & Downgrades',
        body: 'Households may upgrade from Classical to Premium Edition or switch back between billing cycles through their plan configuration.',
      },
      {
        title: 'Shift Slot Commitment',
        body: 'Each subscription reserves a dedicated 2-hour window (Morning 07:30 AM, Mid-morning 10:00 AM, or Evening 05:30 PM).',
      },
      {
        title: 'Extra Family Member Adjustments',
        body: 'Base rates cover standard households of up to four members; larger joint-family meal prep requirements may require custom slot sizing.',
      },
      {
        title: 'Weekly Rest Day Policy',
        body: 'Workers are entitled to one scheduled weekly rest day or two paid monthly offs coordinated in advance with the household.',
      },
      {
        title: 'National Holiday Schedule',
        body: 'On major gazetted holidays, workers observe standard leave unless voluntary holiday coverage is mutually arranged.',
      },
      {
        title: 'Pro-Rata Trial Refunds',
        body: 'If a household chooses not to proceed during the 3-day trial due to verified service mismatch, unutilized days are adjusted transparently.',
      },
      {
        title: 'Payment Confirmation Receipts',
        body: 'Digital invoices and trial OTP receipts are generated immediately upon booking confirmation.',
      },
      {
        title: 'No Hidden Brokerage Charges',
        body: 'Aangan charges zero placement commission or annual renewal fees beyond the stated monthly edition rate.',
      },
      {
        title: 'Paused Subscription Holds',
        body: 'Families travelling out of town for more than 7 consecutive days may pause billing once per quarter with 48 hours notice.',
      },
      {
        title: 'Address Relocation Within District',
        body: 'Subscribers moving within Haldia, Tamluk, or neighbouring Purba Medinipur towns may transfer their contract to their new locality subject to local roster availability.',
      },
      {
        title: 'GST & Applicable Taxes',
        body: 'All statutory taxes applicable to domestic support and digital safety services are itemized clearly on monthly statements.',
      },
      {
        title: 'Late Payment Grace Period',
        body: 'Households receive a 5-day grace window on monthly renewals before automated shift scheduling is paused.',
      },
      {
        title: 'Cancellation Notice Period',
        body: 'Monthly subscriptions may be cancelled at any time before the next billing cycle with 7 days prior notice.',
      },
    ],
  },
  {
    chapter: 'IV. Daily Cooking Standards & Kitchen Protocol',
    items: [
      {
        title: 'Fresh Ingredient Preparation',
        body: 'Cooks prepare fresh rotis, dal, sabzi, breakfast items, and tiffins exclusively from groceries supplied by the household.',
      },
      {
        title: 'Dietary & Spice Preferences',
        body: 'Workers follow written household notes regarding oil quantity, salt, chili levels, and Jain or pure-vegetarian separation.',
      },
      {
        title: 'Utensil & Stove Hygiene',
        body: 'Cooks wash prep bowls used during cooking and wipe down gas burners and kitchen counters before completing the shift.',
      },
      {
        title: 'Food Safety & Expiration Checks',
        body: 'Workers must alert household members if stored milk, vegetables, or staples appear spoiled before using them.',
      },
      {
        title: 'Tiffin Packing Assistance',
        body: 'Morning slots include packing cooled or warm meals into family tiffin boxes per household instructions.',
      },
      {
        title: 'Appliance Safety Compliance',
        body: 'Cooks use pressure cookers, mixers, induction cooktops, and gas regulators safely and shut off main valves after cooking.',
      },
      {
        title: 'No Unauthorized Food Removal',
        body: 'Workers may not pack or remove household groceries or prepared food without explicit family permission.',
      },
      {
        title: 'Water Filtration Awareness',
        body: 'Only potable filtered or boiled water designated by the household is used for dough kneading and cooking.',
      },
      {
        title: 'Allergy Sensitivity Notes',
        body: 'Households must declare severe food allergies (such as peanuts, sesame, or gluten) in booking notes prior to Day 1.',
      },
      {
        title: 'Festive Meal Surcharges',
        body: 'Elaborate multi-course festival cooking outside normal daily meals requires separate mutual agreement.',
      },
      {
        title: 'Leftover Storage Protocol',
        body: 'Cooked dishes remaining after meal prep are covered with clean lids and placed inside designated refrigeration zones.',
      },
      {
        title: 'Waste Segregation Support',
        body: 'Vegetable peels and wet kitchen waste are placed into the household wet-waste bin rather than sink drains.',
      },
      {
        title: 'No Tasting With Serving Spoons',
        body: 'Cooks follow hygienic tasting practices using clean separate spoons rather than dipping stirring ladles.',
      },
      {
        title: 'Gas Leak Emergency Action',
        body: 'If any gas odour is detected, workers must shut off the cylinder regulator, open windows, avoid switches, and alert the household immediately.',
      },
      {
        title: 'Separate Non-Veg Utensils',
        body: 'In households permitting mixed diets, workers maintain strict separation of cutting boards and cookware as instructed.',
      },
      {
        title: 'Morning Tea & Breakfast Timing',
        body: 'Breakfast prep is prioritized during the first 35 minutes of morning shifts so school and office schedules stay on time.',
      },
      {
        title: 'Spice Box Organization',
        body: 'Masala containers and oil jars are wiped and returned to their designated shelves at the end of prep.',
      },
      {
        title: 'Milk Boiling Supervision',
        body: 'Workers monitor milk boiling carefully to prevent spillover and clean induction or stove grates immediately if spills occur.',
      },
      {
        title: 'Handwashing Between Tasks',
        body: 'Workers wash hands with soap after handling garbage, bathroom cleaning, or raw produce before touching dough or cooked food.',
      },
      {
        title: 'Kitchen Checklist Completion',
        body: 'Cooking tasks are checked off in the shift workflow so remote family members can track meal readiness.',
      },
    ],
  },
  {
    chapter: 'V. Daily Cleaning & Sanitation Standards',
    items: [
      {
        title: 'Dry Sweeping & Dusting',
        body: 'Cleaning shifts cover sweeping of living rooms, bedrooms, corridors, and kitchen floors along with reachable surface dusting.',
      },
      {
        title: 'Disinfectant Wet Mopping',
        body: 'Floors are wet-mopped using household-provided disinfectant solutions and clean, wrung mops.',
      },
      {
        title: 'Daily Utensil Washing',
        body: 'Standard daily cooking and dining utensils are washed, rinsed, and placed on drying racks cleanly.',
      },
      {
        title: 'Bathroom & Washbasin Sanitization',
        body: 'Bathrooms and washbasins are scrubbed and rinsed using separate designated brushes and cleaning agents.',
      },
      {
        title: 'Household-Supplied Consumables',
        body: 'Families provide brooms, mops, dish soap, scrubbers, phenyl/disinfectants, and protective gloves for worker use.',
      },
      {
        title: 'Separate Cloths by Zone',
        body: 'Kitchen counter wipe cloths are strictly separated from floor dusters and bathroom cleaning cloths.',
      },
      {
        title: 'Window Sill & Balcony Sweep',
        body: 'Accessible interior window ledges and main balcony floors are swept during standard cleaning visits.',
      },
      {
        title: 'Exclusion of Hazardous Heights',
        body: 'Workers are never required to climb exterior ledges, unstable stools, or high ladders for ceiling or exterior window cleaning.',
      },
      {
        title: 'Exclusion of Biohazardous Waste',
        body: 'Standard daily cleaning excludes medical waste, pet waste, or heavy post-renovation construction debris.',
      },
      {
        title: 'Carpet & Rug Care',
        body: 'Rugs and doormats are shaken or vacuumed as equipment permits without damaging delicate weaves.',
      },
      {
        title: 'Sink Drain Trap Clearing',
        body: 'Kitchen sink strainers are emptied into bins after utensil washing to keep plumbing clear.',
      },
      {
        title: 'Dining Table Wipe-Down',
        body: 'Dining surfaces and kitchen slab tops are wiped dry with clean microfiber or cotton cloths.',
      },
      {
        title: 'Trash Bag Tie-Off',
        body: 'Kitchen and bathroom bins are lined and tied off cleanly for municipal doorstep collection.',
      },
      {
        title: 'Water Conservation Practice',
        body: 'Workers avoid leaving taps running continuously while scrubbing utensils or rinsing mops.',
      },
      {
        title: 'Delicate Crockery Handling',
        body: 'Households should advise workers in advance regarding fragile glassware, non-stick coatings, or heirloom brassware.',
      },
      {
        title: 'Chemical Safety Labels',
        body: 'Families must store acid-based cleaners clearly labeled and separate from kitchen supplies to prevent accidental surface damage.',
      },
      {
        title: 'Shoe & Entryway Neatness',
        body: 'Entryway mats and footwear zones are swept neatly as part of morning living-area upkeep.',
      },
      {
        title: 'Bedroom Floor Access',
        body: 'Workers clean only rooms designated open by the household; locked or private rooms remain strictly off-limits.',
      },
      {
        title: 'Post-Shift Mop Rinse',
        body: 'Mops and buckets are rinsed cleanly and stored upright in the designated utility area after each visit.',
      },
      {
        title: 'Duration Caps for Deep Spring Cleaning',
        body: 'Tasks such as full wardrobe reorganization, loft cleaning, or heavy grease scrubbing require dedicated add-on bookings.',
      },
    ],
  },
  {
    chapter: 'VI. Body-Camera Operation, Privacy & Security',
    items: [
      {
        title: 'Chest-Mount Positioning',
        body: 'The Premium body-camera is worn securely at chest height facing the work surface to capture cooking and cleaning tasks clearly.',
      },
      {
        title: 'Wide-Angle 1080p Capture',
        body: 'Cameras operate at 1080p HD wide-angle resolution calibrated for indoor lighting across Indian kitchens and living rooms.',
      },
      {
        title: 'No Bathroom Recording Policy',
        body: 'Workers must pause or shield the lens inside enclosed personal restrooms or when household members request temporary privacy.',
      },
      {
        title: 'No Bedroom Privacy Intrusion',
        body: 'Family members should avoid entering camera line-of-sight while inappropriately dressed; workers announce room entry verbally.',
      },
      {
        title: 'Tamper Alert Monitoring',
        body: 'Sudden lens obstruction or premature device power-off prior to OTP checkout flags an automated alert in the Privacy Log.',
      },
      {
        title: 'Automatic Checkout Shutoff',
        body: 'Recording stops automatically the moment the worker completes doorstep OTP checkout or exits the household geofence.',
      },
      {
        title: 'Household Privacy Boundary Sign-Off',
        body: 'Subscribers agree to inform adult household members and visiting guests that a Premium body-camera is active during the shift.',
      },
      {
        title: 'Restricted Third-Party Sharing',
        body: 'Subscribers may not publish raw body-camera clips of workers onto public social media for harassment or defamation.',
      },
      {
        title: 'Aangan Authorized Data Access',
        body: 'Authorized Aangan trust, compliance, and systems personnel may inspect archived telemetry strictly in accordance with the governance provisions of these Terms.',
      },
      {
        title: 'Battery Reserve Threshold',
        body: 'Cameras trigger a low-battery notice below 15% charge so workers can dock devices immediately following the shift.',
      },
      {
        title: 'Offline Buffer Sync',
        body: 'If home Wi-Fi or mobile signal drops briefly, encrypted footage buffers securely on device storage and syncs upon reconnection.',
      },
      {
        title: 'Clip Pinning Controls',
        body: 'Families can pin important shift clips inside the 7-Day Archive tab to prevent standard 7-day rolling expiry from their portal view.',
      },
      {
        title: 'Dual Consent Handshake',
        body: 'Both the subscriber household and the assigned worker digitally accept camera activation terms before the first Premium shift.',
      },
      {
        title: 'Worker Dignity Protection',
        body: 'Cameras exist to verify task hygiene and mutual safety; abusive surveillance or demeaning commands toward workers are prohibited.',
      },
      {
        title: 'Audio-Visual Synchronization',
        body: 'Time-synchronized timestamps are embedded into every stream frame (`IST`) for accurate incident verification.',
      },
      {
        title: 'Classical Edition Camera Absence',
        body: 'Classical Edition bookings do not include body-camera hardware, live streams, or archived video clips.',
      },
      {
        title: 'Safety Portal Browser Compatibility',
        body: 'The Customer Safety Portal supports modern mobile and desktop web browsers without requiring separate CCTV installation.',
      },
      {
        title: 'Network Bandwidth Usage',
        body: 'Live streaming adapts dynamically between 1080p HD and 720p data-saver modes based on connection stability.',
      },
      {
        title: 'Hardware Replacement for Damage',
        body: 'Accidental hardware failure is replaced by Aangan without charge to the household.',
      },
      {
        title: 'Archive Access Upon Cancellation',
        body: 'Upon subscription cancellation, subscriber portal access to unpinned archive clips expires at the end of the final billing cycle.',
      },
    ],
  },
  {
    chapter: 'VII. Worker Rating, Feedback & Quality Assurance',
    items: [
      {
        title: 'Post-Shift Star Rating System',
        body: 'Households may rate assigned workers from 1 to 5 stars on overall performance directly from the Hiring Hub, Booking Roster, or Safety Portal.',
      },
      {
        title: 'Structured Sub-Metrics',
        body: 'Ratings capture four core dimensions: Punctuality & OTP Check-in, Cooking/Cleaning Quality, Home Hygiene, and Body-Cam Compliance.',
      },
      {
        title: 'Verified Household Reviews Only',
        body: 'Only active or trial households may submit official ratings linked to their worker engagement.',
      },
      {
        title: 'Transparent Roster Averages',
        body: 'Displayed worker ratings represent the true arithmetic mean of all verified family ratings recorded on the platform.',
      },
      {
        title: 'Constructive Written Feedback',
        body: 'Written comments must remain factual, respectful, and free of profanity, casteist remarks, or personal insults.',
      },
      {
        title: 'Low-Rating Support Intervention',
        body: 'Any shift rating of 2 stars or below triggers an automated quality callback from the local Aangan city coordinator within 24 hours.',
      },
      {
        title: 'Incentive Bonuses for Top Workers',
        body: 'Workers sustaining 4.8+ star averages across 25+ shifts qualify for monthly punctuality and excellence bonuses.',
      },
      {
        title: 'Re-Training for Hygiene Gaps',
        body: 'Repeated feedback on counter wipe-down or mopping triggers complimentary refresher training at the local hub.',
      },
      {
        title: 'Right to Reply & Dispute',
        body: 'Workers may request review of manifestly unfair ratings supported by OTP logs and Premium body-camera shift footage.',
      },
      {
        title: 'Review Editing Window',
        body: 'Households may update or clarify a submitted shift review through customer support within 48 hours of submission.',
      },
      {
        title: 'Public Anonymization Option',
        body: 'Reviews display household family surnames and city names without revealing full street addresses or phone numbers.',
      },
      {
        title: 'On-Time Percentage Tracking',
        body: 'On-time rates shown on worker cards are calculated directly from doorstep OTP arrival timestamps against scheduled shift start.',
      },
      {
        title: 'Total Shift Counter Integrity',
        body: 'Completed shift counts increment only after verified check-in and checkout completion.',
      },
      {
        title: 'Trial Evaluation Check-In',
        body: 'On Day 3 of every trial visit, Aangan prompts the household to submit an initial rating or request a replacement worker.',
      },
      {
        title: 'No Paid Review Manipulation',
        body: 'Offering cash tips or rewards in exchange for artificial 5-star ratings violates platform policy.',
      },
      {
        title: 'Safety Compliance Scoring',
        body: 'Body-cam compliance sub-scores track consistent LED activation and respectful camera positioning throughout shifts.',
      },
      {
        title: 'City Leaderboard Fairness',
        body: 'City spotlights highlight workers with both high customer ratings and consistent attendance.',
      },
      {
        title: 'Feedback Loop for AI Quality Models',
        body: 'Aggregated rating scores may be paired with anonymized shift logs to improve task verification models.',
      },
      {
        title: 'Zero Retaliation Guarantee',
        body: 'Workers may never confront household members negatively over honest, constructive shift ratings.',
      },
      {
        title: 'Annual Excellence Awards',
        body: 'Top-rated cooks and cleaners across Haldia, Tamluk, and Purba Medinipur hubs receive formal recognition and verified excellence badges.',
      },
    ],
  },
  {
    chapter: 'VIII. Backup Replacements, Leaves & Household Conduct',
    items: [
      {
        title: 'Priority 2-Hour Backup (Premium)',
        body: 'When a Premium Edition worker takes emergency leave, Aangan dispatches a verified replacement worker within 2 hours of notification.',
      },
      {
        title: 'Same-Day Replacement (Classical)',
        body: 'Classical Edition subscribers receive same-day replacement worker coverage in the next available shift window.',
      },
      {
        title: 'One-Click Replacement Request',
        body: 'Households can request a temporary or permanent worker replacement directly inside the Hiring Hub Household Hires tab.',
      },
      {
        title: 'Advance Leave Notification',
        body: 'Workers inform local coordinators at least 12 hours prior to planned leave so backup assignments are pre-scheduled.',
      },
      {
        title: 'Permanent Re-Matching Right',
        body: 'If cooking style or schedule fit does not align, households may request a permanent worker swap at no extra fee.',
      },
      {
        title: 'Respectful Workplace Environment',
        body: 'Subscribers must provide a safe, respectful, and harassment-free working environment inside the residence.',
      },
      {
        title: 'Access to Drinking Water & Restroom',
        body: 'Households must allow workers access to clean drinking water and a designated restroom during 2-hour visits.',
      },
      {
        title: 'No Verbal or Physical Abuse',
        body: 'Any form of verbal intimidation, physical mistreatment, or unlawful confinement results in immediate permanent termination of service.',
      },
      {
        title: 'Safe Electrical & Gas Equipment',
        body: 'Households are responsible for maintaining safe wiring, grounded appliances, and leak-free LPG connections.',
      },
      {
        title: 'Pet Restraint During Shifts',
        body: 'Families with dogs or guard pets must keep pets comfortably restrained or supervised if requested by the worker.',
      },
      {
        title: 'Adult Presence or Key Handover',
        body: 'For unattended shifts in Premium Edition homes, families must authorize smart-lock or key-box access explicitly in writing.',
      },
      {
        title: 'Valuables Safeguarding',
        body: 'Households are advised to store cash, jewellery, and sensitive documents securely in locked drawers.',
      },
      {
        title: 'Punctuality Grace Window',
        body: 'Traffic or weather delays of up to 10 minutes are communicated proactively by the worker or local hub.',
      },
      {
        title: 'No Forced Overtime',
        body: 'Workers are not obligated to stay beyond the booked 2-hour window unless separately compensated and mutually agreed.',
      },
      {
        title: 'Sick Leave Protection',
        body: 'Workers experiencing fever or contagious symptoms are placed on rest leave with automatic backup coverage for your family.',
      },
      {
        title: 'Childcare & Elder Nursing Exclusion',
        body: 'Daily cooks and cleaners are not certified medical nurses or babysitters and should not be left solely responsible for infant care.',
      },
      {
        title: 'Monsoon & Severe Weather Adjustments',
        body: 'During extreme weather warnings or local curfews, shift timings may adjust safely in coordination with families.',
      },
      {
        title: 'Zero Cash Collection at Doorstep',
        body: 'Monthly subscription fees are settled digitally through Aangan; workers should never demand unverified cash surcharges.',
      },
      {
        title: 'Optional Festival Bonuses',
        body: 'Diwali or regional festival gifts to workers are purely voluntary gestures of appreciation.',
      },
      {
        title: 'Immediate Incident Reporting',
        body: 'Any workplace injury, property breakage, or disagreement must be reported to 1800-202-4490 within 4 hours.',
      },
    ],
  },
  {
    chapter: 'IX. Liability, Insurance & Dispute Resolution',
    items: [
      {
        title: 'Verification Due Diligence',
        body: 'Aangan exercises strict care in Aadhaar, police, and neighbourhood reference checks for every worker listed on the platform.',
      },
      {
        title: 'Limitation of Indirect Damages',
        body: 'To the fullest extent permitted by law, Aangan is not liable for indirect, incidental, or consequential damages arising from service use.',
      },
      {
        title: 'Maximum Liability Cap',
        body: 'Aangan’s aggregate contractual liability for any single claim shall not exceed the total subscription fees paid by the household in the preceding 3 months.',
      },
      {
        title: 'Minor Breakage Policy',
        body: 'Ordinary wear or accidental breakage of low-value everyday crockery during normal washing is handled via amicable mutual review.',
      },
      {
        title: 'Verified Theft Investigation Support',
        body: 'In the rare event of an alleged loss, Aangan immediately cooperates with local police and preserves relevant Premium camera clips.',
      },
      {
        title: 'Worker Accident Coverage',
        body: 'Active Aangan workers are covered under basic workplace injury assistance for accidents occurring during verified shifts.',
      },
      {
        title: 'Force Majeure',
        body: 'Neither party is liable for service interruptions caused by natural disasters, strikes, telecom outages, or government lockdowns.',
      },
      {
        title: 'Telecom & Internet Dependency',
        body: 'Live camera viewing quality depends on household internet or cellular data availability; Aangan does not guarantee uninterrupted carrier bandwidth.',
      },
      {
        title: 'Indemnification for Misuse',
        body: 'Subscribers agree to indemnify Aangan against claims arising from unlawful tasks assigned to workers or unauthorized redistribution of video feeds.',
      },
      {
        title: 'Grievance Officer Escalation',
        body: 'Unresolved complaints are escalated to the Regional Grievance Officer in your city hub for resolution within 7 business days.',
      },
      {
        title: 'Mediation Before Arbitration',
        body: 'Parties agree to attempt good-faith mediation through Aangan support before initiating formal legal proceedings.',
      },
      {
        title: 'Governing Law',
        body: 'These Terms and Conditions are governed by and construed in accordance with the laws of the Republic of India.',
      },
      {
        title: 'Jurisdiction of Courts',
        body: 'Subject to arbitration provisions, disputes fall under the competent courts of Purba Medinipur district (Tamluk and Haldia courts) in the State of West Bengal.',
      },
      {
        title: 'Arbitration Under Indian Law',
        body: 'Unsettled commercial disputes shall be referred to a sole arbitrator under the Arbitration and Conciliation Act, 1996.',
      },
      {
        title: 'Evidence Preservation Hold',
        body: 'Upon written notice of a legal dispute, relevant OTP logs and camera recordings are placed on preservation hold.',
      },
      {
        title: 'No Waiver of Rights',
        body: 'Failure by Aangan to enforce any specific clause immediately does not constitute a waiver of that right.',
      },
      {
        title: 'Severability of Clauses',
        body: 'If any individual provision of these Terms and Conditions is held unenforceable, the remaining provisions remain in full force and effect.',
      },
      {
        title: 'Assignment of Contract',
        body: 'Aangan may assign platform operations to an affiliated entity while preserving subscriber protections.',
      },
      {
        title: 'Subpoena & Law Enforcement Compliance',
        body: 'Aangan may disclose shift records or footage when required by lawful court order or police investigation.',
      },
      {
        title: 'Notice Delivery Channels',
        body: 'Official notices are delivered to the subscriber’s registered mobile number, email, or portal notification banner.',
      },
    ],
  },
  {
    chapter: 'X. Data Retention & General Provisions',
    items: [
      {
        title: 'Personal Contact Data Protection',
        body: 'Household mobile numbers and street addresses are masked from public profiles and shared only with assigned workers and dispatch staff.',
      },
      {
        title: 'Purpose of Data Processing',
        body: 'Collected account, location, rating, and operational telemetry records are processed for matching, compliance auditing, billing, and algorithmic system refinement.',
      },
      {
        title: 'Precedence of Section 17 Media Provisions',
        body: 'All secondary computational processing and archival retention of residential media assets remain governed strictly by the perpetual stipulations enumerated in Section 17.',
      },
      {
        title: 'Safety Detection Model Objectives',
        body: 'Automated telemetry models focus on hygiene compliance verification, kitchen safety heuristics, and shift continuity assurance.',
      },
      {
        title: 'Encryption at Rest',
        body: 'Stored video archives and verification documents are encrypted at rest using industry-standard AES-256 storage protocols.',
      },
      {
        title: 'Access Control Audits',
        body: 'Internal access to stored footage datasets is role-restricted, logged, and periodically audited.',
      },
      {
        title: 'Worker Biometric & Aadhaar Handling',
        body: 'Applicant Aadhaar references are masked to the last four digits (`XXXX-1234`) in all operational dashboards.',
      },
      {
        title: 'Account Deletion Requests',
        body: 'Households may request erasure of primary contact identifiers after settling outstanding dues, subject to statutory mandates and the overarching archival exceptions in Section 17.',
      },
      {
        title: 'No Sale of Contact Lists',
        body: 'Aangan never sells subscriber phone numbers or home addresses to third-party telemarketers.',
      },
      {
        title: 'Third-Party Cloud Infrastructure',
        body: 'Encrypted portal services and archive storage operate on compliant domestic cloud infrastructure located within India.',
      },
      {
        title: 'Cookie & Local Session Persistence',
        body: 'The Aangan web portal uses essential local storage and session tokens to preserve active bookings, hiring queues, and preferences.',
      },
      {
        title: 'Children’s Privacy Safeguard',
        body: 'Accounts may only be registered by adults; where minors appear incidentally in household common areas, extra sensitivity filters apply.',
      },
      {
        title: 'Worker Image Usage in Profiles',
        body: 'Worker portraits displayed in the booking roster are published with explicit written worker onboarding consent.',
      },
      {
        title: 'Periodic Terms Updates',
        body: 'Aangan may update these Terms and Conditions periodically to reflect new Purba Medinipur hubs, hardware upgrades, or regulatory standards.',
      },
      {
        title: 'Continued Use Equals Acceptance',
        body: 'Continued booking or portal usage following notification of updated terms constitutes acceptance of the revised agreement.',
      },
      {
        title: 'Language Precedence',
        body: 'Where translated summaries are provided in Bengali or Hindi, the English text of these Terms and Conditions governs interpretation.',
      },
      {
        title: 'Headings for Reference Only',
        body: 'Chapter titles and clause headings are provided for readability and do not restrict the substantive meaning of any numbered section.',
      },
      {
        title: 'Customer Support Contact',
        body: 'Questions regarding any section or Privacy Log entry may be directed to our toll-free helpline at 1800-202-4490.',
      },
      {
        title: 'Complete Agreement',
        body: 'Together with your selected Edition summary and confirmed trial receipt, these Terms and Conditions constitute the entire agreement between you and Aangan.',
      },
      {
        title: 'Effective Date & Version Control',
        body: 'These Terms and Conditions are effective immediately upon trial confirmation or Hiring Hub registration (Edition 2026.12).',
      },
    ],
  },
];

export const TERMS_CLAUSES: TermsClause[] = (() => {
  const result: TermsClause[] = [];
  let counter = 1;
  for (const ch of CHAPTERS) {
    for (const item of ch.items) {
      result.push({
        number: counter,
        chapter: ch.chapter,
        title: item.title,
        body: item.body,
        isHighlighted: item.isHighlighted,
      });
      counter += 1;
    }
  }
  return result;
})();

export const TERMS_CHAPTERS = CHAPTERS.map((c) => c.chapter);
