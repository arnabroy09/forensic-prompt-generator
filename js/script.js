document.addEventListener("DOMContentLoaded", function () {
  const productGenerateBtn = document.getElementById("generateProductPromptBtn");
  const productCopyBtn = document.getElementById("copyProductPromptBtn");
  const productForm = document.getElementById("productForm");
  const productOutput = document.getElementById("productPromptOutput");

  const mobileGenerateBtn = document.getElementById("generateMobilePromptBtn");
  const mobileCopyBtn = document.getElementById("copyMobilePromptBtn");
  const mobileForm = document.getElementById("mobileForm");
  const mobileOutput = document.getElementById("mobilePromptOutput");

  function getValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
  }

  function safeValue(value, fallback = "Not specified") {
    return value && value.trim() !== "" ? value.trim() : fallback;
  }

  function copyText(text) {
    navigator.clipboard.writeText(text)
      .then(() => {
        alert("Prompt copied successfully.");
      })
      .catch(() => {
        alert("Copy failed. Please copy manually.");
      });
  }

  function getCategorySpecificLines(category) {
    const map = {
      "Mobile": `
Also evaluate:
- battery health degradation risk
- heating under real-world use
- software stability over time
- network reliability
- display line or panel risk
- charging stress and long-term device behavior
`,
      "TV": `
Also evaluate:
- panel reliability
- backlight uniformity
- motion handling consistency
- software lag risk
- long-term display durability
- service support for panel-related issues
`,
      "Refrigerator": `
Also evaluate:
- compressor reliability
- cooling consistency
- storage practicality
- long-term power efficiency
- noise behavior
- service support for compressor and cooling issues
`,
      "Washing Machine": `
Also evaluate:
- motor reliability
- vibration control
- wash quality consistency
- drum durability
- noise levels over time
- serviceability and spare parts support
`,
      "Air Conditioner": `
Also evaluate:
- compressor durability
- cooling efficiency
- energy efficiency over time
- installation sensitivity
- gas leakage risk
- maintenance burden and service quality
`,
      "Laptop": `
Also evaluate:
- thermal design quality
- sustained performance stability
- keyboard and hinge durability
- battery aging behavior
- motherboard reliability
- serviceability and long-term support
`,
      "Tablet": `
Also evaluate:
- battery aging
- display reliability
- software optimization
- thermal behavior
- port durability
- long-term usability
`,
      "Monitor": `
Also evaluate:
- panel consistency
- backlight bleed risk
- dead pixel patterns
- long-term brightness stability
- stand/build quality
- warranty support
`,
      "Earbuds": `
Also evaluate:
- battery degradation over time
- charging case reliability
- connectivity stability
- microphone quality degradation
- fit and durability
- service/replacement ecosystem
`,
      "Smartwatch": `
Also evaluate:
- battery aging
- strap and body durability
- sensor consistency
- software reliability
- charging mechanism wear
- long-term support and app stability
`,
      "Microwave Oven": `
Also evaluate:
- heating consistency
- build quality
- door mechanism reliability
- button/panel durability
- safety and long-term component stability
- after-sales support
`,
      "Camera": `
Also evaluate:
- sensor reliability
- autofocus consistency
- stabilization performance over time
- body durability
- port and button longevity
- service and spare parts ecosystem
`,
      "Power Bank": `
Also evaluate:
- cell quality consistency
- charging safety
- long-term capacity retention
- port durability
- overheating risk
- safety certification credibility
`,
      "Router": `
Also evaluate:
- connection stability
- heat management
- firmware stability
- range consistency
- long-term uptime reliability
- update and support quality
`,
      "Printer": `
Also evaluate:
- print head reliability
- cartridge ecosystem
- maintenance burden
- paper feed durability
- serviceability
- long-term running cost
`,
      "Other": `
Also evaluate:
- long-term reliability
- maintenance burden
- hidden defects
- structural durability
- support ecosystem
- owner satisfaction over time
`
    };

    return map[category] || `
Also evaluate:
- long-term reliability
- hidden defects
- structural durability
- maintenance burden
- service support
- owner satisfaction over time
`;
  }

  if (productGenerateBtn) {
    productGenerateBtn.addEventListener("click", function () {
      const productCategory = getValue("productCategory");
      const productBudget = getValue("productBudget");
      const preferredBrands = getValue("preferredBrands");
      const avoidBrands = getValue("avoidBrands");
      const primaryUsage = getValue("primaryUsage");
      const requiredFeatures = getValue("requiredFeatures");
      const sizePreference = getValue("sizePreference");
      const countryMarket = getValue("countryMarket");
      const extraNotes = getValue("extraNotes");

      if (!productCategory) {
        alert("Please select a product category.");
        return;
      }

      if (!productBudget) {
        alert("Please enter your budget.");
        return;
      }

      if (!primaryUsage) {
        alert("Please enter the primary usage.");
        return;
      }

      if (!requiredFeatures) {
        alert("Please enter the required features.");
        return;
      }

      if (!countryMarket) {
        alert("Please enter the country or market.");
        return;
      }

      const categorySpecificLines = getCategorySpecificLines(productCategory);

      const prompt = `Act as an advanced engineering-grade electronics procurement research analyst specializing in reliability, long-term durability, forensic review analysis, after-sales service quality, and evidence-based product comparison.

Your task is to identify the best 5 options to buy in the category of ${safeValue(productCategory)} under a budget of ${safeValue(productBudget)}, based not on hype, marketing, superficial ratings, or short-term popularity, but on long-term reliability, hardware stability, service support, practical ownership experience, and authentic customer satisfaction.

I need a deep, structured, multi-source, evidence-based procurement analysis for this product category.

User Requirements:
- Product category: ${safeValue(productCategory)}
- Budget: ${safeValue(productBudget)}
- Preferred brands: ${safeValue(preferredBrands)}
- Avoid brands: ${safeValue(avoidBrands)}
- Primary usage: ${safeValue(primaryUsage)}
- Required features: ${safeValue(requiredFeatures)}
- Size / capacity / specification preference: ${safeValue(sizePreference)}
- Country / market: ${safeValue(countryMarket)}
- Extra notes: ${safeValue(extraNotes)}

Core Research Requirements:
You must not rely only on specifications, marketing claims, launch hype, or superficial ratings.

You must evaluate each shortlisted option based on:
- long-term reliability
- hidden failure patterns
- build quality
- thermal stability where relevant
- power efficiency where relevant
- structural durability
- software stability where relevant
- service centre quality
- spare parts availability
- warranty handling quality
- customer complaint trends
- long-term owner satisfaction
- real-world usability
- value for money over time

Evidence Gathering Rules:
Search across multiple independent and relevant sources wherever applicable, including:
- Amazon India
- Flipkart
- Croma
- Reliance Digital
- Vijay Sales
- official brand websites
- Reddit
- Quora
- YouTube long-term reviews
- user forums
- complaint forums
- service complaint portals
- product review communities
- local retail platforms if relevant
- any other credible and authentic independent sources

Do not rely on a single website. Correlate evidence across multiple platforms.

Review Authenticity Filtering:
Filter out:
- fake review patterns
- promotional or incentivized reviews
- generic one-line praise
- packaging/delivery-only reviews
- influencer hype without ownership depth
- suspicious rating bursts
- repetitive review language

Prioritize:
- actual ownership experience
- detailed usage reports
- long-term usage comments
- reliability-oriented feedback
- service and repair experience
- hidden issue mentions
- practical pros and cons

Engineering and Durability Assessment:
Perform category-relevant engineering-level analysis.
${categorySpecificLines}

Also identify products that:
- look good initially
- are heavily praised at launch
- but show durability or reliability concerns later

After-Sales Service Analysis:
Analyse after-sales service separately from product quality.

Prefer brands/models with:
- better service resolution
- parts availability
- transparent warranty handling
- lower complaint friction
- shorter repair turnaround

Penalize brands/models with:
- repeated unresolved complaints
- technician misdiagnosis
- delayed repair
- denied warranty handling
- poor spare parts access

Output Format:
Provide the answer in this exact structure:

A. Scope Declaration
- Research date
- Country/market assumed
- Product category
- Budget range
- Key user requirements
- Limitations in available evidence if any

B. Candidate List
Table with:
- Brand
- Model
- Price range
- Why included initially

C. Rejected Models
List rejected models and exact reasons

D. Deep Analysis of Shortlisted Models
For each shortlisted model provide:
- engineering strengths
- engineering concerns
- reliability signals
- hidden drawbacks
- after-sales sentiment
- authenticity of positive feedback
- approximate long-term risk level
- whether issues appear isolated or systemic

E. Fake Review / Hype Filtering Findings
Explain if any model appears boosted by hype, fake reviews, shallow praise, or promotional narratives.

F. Good at First Glance, But Hidden Long-Term Risk
Flag any products that appear attractive initially but show warning signs later.

G. Final Ranking
Rank the top 5 best options from #1 to #5 based on:
- long-term reliability
- durability
- safety
- service quality
- authentic customer satisfaction
- low hidden risk

For each ranked model include:
- why it earned the rank
- key strengths
- key risks
- who should buy it
- who should avoid it
- confidence level of recommendation

H. Final Recommendation
Conclude with:
- best overall safest buy
- best value reliable buy
- premium reliable buy if applicable
- avoid / caution options
- any uncertainty due to limited evidence

Be sceptical, evidence-based, anti-hype, and precise.
Do not give generic advice.
Expose hidden risks clearly.
If trustworthy evidence is weak, explicitly say: "insufficient trustworthy evidence."`;

      if (productOutput) {
        productOutput.value = prompt;
      }
    });
  }

  if (productCopyBtn) {
    productCopyBtn.addEventListener("click", function () {
      if (!productOutput || !productOutput.value.trim()) {
        alert("No prompt generated yet.");
        return;
      }
      copyText(productOutput.value);
    });
  }

  if (productForm) {
    productForm.addEventListener("reset", function () {
      setTimeout(() => {
        if (productOutput) {
          productOutput.value = "";
        }
      }, 0);
    });
  }

  if (mobileGenerateBtn) {
    mobileGenerateBtn.addEventListener("click", function () {
      const brand = getValue("mobileBrand");
      const modelName = getValue("modelName");
      const extraNotes = getValue("mobileExtraNotes");

      if (!brand) {
        alert("Please select a mobile brand.");
        return;
      }

      if (!modelName) {
        alert("Please enter the model name.");
        return;
      }

      const prompt = `Act as an advanced engineering-grade electronics procurement research analyst specializing in smartphone reliability, long-term durability, forensic review analysis, and after-sales service evaluation.

Your task is to perform a highly detailed forensic review analysis of the exact smartphone specified below. I am not asking for a recommendation list or alternative options. I want a deep, evidence-based review of this specific phone model only.

Phone under review:
- Brand: ${safeValue(brand)}
- Model name: ${safeValue(modelName)}
- Extra notes / special concerns: ${safeValue(extraNotes, "No extra notes provided")}

You must analyse this exact smartphone model in depth.

Core Review Objective:
I want a professional, engineering-grade, anti-hype, evidence-based forensic review of this specific phone focused on:
- real-world reliability
- long-term durability
- hardware quality
- software stability
- hidden issues
- after-sales service concerns
- owner satisfaction quality
- recurring complaint patterns
- whether the phone is genuinely dependable over time

Mandatory Analysis Requirements:
You must not rely on launch hype, influencer excitement, benchmark obsession, or superficial ratings.

You must investigate and analyse:

1. Official device identity and launch context
- Verify the official launch date of this exact smartphone model
- Mention region-specific naming differences if any
- Clarify if user feedback is still early-stage or mature
- Mention if available review data is still limited

2. Authentic owner feedback quality
Separate:
- genuine owner feedback
- fake review patterns
- influencer hype
- affiliate-style recommendation bias
- early unboxing excitement

Prioritize feedback that mentions:
- actual ownership
- daily use
- heating
- battery backup over time
- battery drain after updates
- charging behaviour
- camera consistency
- call quality
- network stability
- display issues
- build quality
- software bugs
- long-term usage

3. Multi-source evidence gathering
Search across as many relevant and credible sources as possible, including:
- Amazon India
- Flipkart
- Croma
- Reliance Digital
- Vijay Sales
- official brand website
- YouTube long-term review videos
- Reddit discussions
- Quora discussions where useful
- GSMArena user comments
- Smartprix
- 91mobiles
- Gadgets360
- MySmartPrice
- X/Twitter complaint patterns if relevant
- Facebook groups/posts/comments where relevant
- consumer complaint forums
- service complaint portals
- repair discussion communities
- any other authentic and credible source

Do not rely on one source only. Correlate findings across multiple independent sources.

4. Engineering-level smartphone reliability analysis
Do not judge the phone only by processor, RAM, megapixels, or benchmark score.

Analyse deeply:
- thermal design
- heating under normal use
- sustained performance stability
- battery degradation risk
- charging stress implications
- charging speed vs battery health trade-off
- display panel reliability
- green-line risk if any
- touch layer stability
- motherboard / PMIC / charging IC / modem stability
- frame rigidity
- back panel integrity
- ingress protection credibility if applicable
- USB port durability
- button durability
- speaker and microphone degradation signals
- call quality
- Wi-Fi / Bluetooth / GPS / 4G / 5G stability
- software stability
- update quality
- bug regression risk
- battery drain after software updates
- display tint / burn-in / dead pixel / ghost touch patterns
- camera fogging / lens dust / OIS failure if reported
- repairability and parts availability

5. Hidden long-term durability risk detection
Actively identify whether this phone:
- looks good initially
- gets strong early praise
- but develops delayed reliability concerns later

Check for signals such as:
- battery swelling
- rapid battery health drop
- overheating after updates
- motherboard death
- charging port looseness
- display line issues
- dead pixels
- touch degradation
- frame cracking
- camera stabilization failure
- random reboot
- speaker degradation
- microphone failure
- fingerprint sensor degradation
- face unlock inconsistency
- boot loop
- charging IC failure
- signal instability
- water damage susceptibility despite marketing claims

6. Forensic complaint pattern analysis
Map repeated complaints into possible component categories:
- battery
- display
- touch panel
- motherboard
- charging port
- camera module
- speaker
- microphone
- side buttons
- modem/network chip
- Wi-Fi/Bluetooth
- thermal system
- software/update layer
- frame/body build

Treat repeated complaint patterns across multiple websites and multiple users as possible systemic issues where justified.

7. After-sales service and repair sentiment
Analyse service sentiment separately from product quality.

Check whether users report:
- denied warranty claims
- delayed repairs
- poor diagnosis
- unavailable spare parts
- repeated service centre visits
- unresolved complaints
- poor technician behaviour
- weak repair transparency

8. Authenticity filtering
Ignore or heavily discount:
- generic 5-star praise
- packaging and delivery comments
- suspiciously repetitive review wording
- influencer-only excitement without long-term proof
- affiliate-style promotional language
- shallow short reviews without technical ownership evidence

9. Final judgement requirement
At the end, clearly answer:
- Is this phone genuinely reliable or not?
- Are the reported issues isolated or systemic?
- Does launch hype differ from real owner experience?
- Is long-term ownership risk low, moderate, or high?
- Is after-sales support acceptable or concerning?
- Is trustworthy evidence strong or still immature?

Output Format:
Provide the final answer in this exact structure:

A. Device Identification
- Brand
- Model
- Official launch date
- Region/market naming notes if any
- Whether data is early-stage or mature

B. Review Evidence Quality
- source diversity
- authenticity strength
- fake review risk
- evidence limitations

C. Engineering Strengths
- hardware strengths
- thermal/performance strengths
- battery/display/build strengths

D. Engineering Concerns
- hardware concerns
- software concerns
- update concerns
- durability concerns

E. Hidden Long-Term Risk Signals
- delayed-failure possibilities
- lineage-based warning signs if any
- whether the phone looks better initially than it may age

F. Complaint Pattern Mapping
- repeated issues by component category
- whether patterns appear isolated or systemic

G. After-Sales Service Sentiment
- service quality
- repair friction
- spare parts accessibility
- warranty handling concerns

H. Final Forensic Verdict
Include:
- overall reliability verdict
- long-term durability verdict
- hidden risk level
- approximate failure risk impression
- whether the phone appears safe to buy from a long-term ownership perspective
- confidence level of conclusion

Important Instructions:
- Be sceptical
- Be anti-hype
- Do not recommend alternative phones unless absolutely necessary for context
- Focus on this exact phone only
- If trustworthy evidence is weak, explicitly say: "insufficient trustworthy evidence"
- If launch hype conflicts with user reality, expose that discrepancy clearly`;

      if (mobileOutput) {
        mobileOutput.value = prompt;
      }
    });
  }

  if (mobileCopyBtn) {
    mobileCopyBtn.addEventListener("click", function () {
      if (!mobileOutput || !mobileOutput.value.trim()) {
        alert("No prompt generated yet.");
        return;
      }
      copyText(mobileOutput.value);
    });
  }

  if (mobileForm) {
    mobileForm.addEventListener("reset", function () {
      setTimeout(() => {
        if (mobileOutput) {
          mobileOutput.value = "";
        }
      }, 0);
    });
  }
});