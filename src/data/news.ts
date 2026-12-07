export type BrandKey = "pruning" | "home-trees" | "arborist-reports";

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ArticleFaq = {
  question: string;
  answer: string;
};

export type NewsArticle = {
  slug: string;
  brand: BrandKey;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  locationFocus: string;
  image: string;
  imageAlt: string;
  /** Concise direct-answer summary optimized for GEO / AI Overviews */
  keyTakeaway: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
  ctaHref: string;
};

export const NEWS_ARTICLES: Record<BrandKey, NewsArticle[]> = {
  pruning: [
    {
      slug: "as-4373-pruning-vs-tree-lopping-melbourne",
      brand: "pruning",
      category: "Pruning standards",
      title:
        "Why Tree Lopping Damages Eucalypts (And What AS 4373 Pruning Does Instead)",
      excerpt:
        "Lopping cuts branches back to stubs, triggering weak regrowth and long-term decay. Learn how Australian Standard AS 4373 pruning keeps mature Melbourne trees safe and healthy.",
      publishedAt: "2026-11-18",
      readTime: "4 min read",
      locationFocus: "Melbourne's North-East & Diamond Valley",
      image: "/assets/photo-compare-pruned.png",
      imageAlt: "Mature tree professionally pruned to Australian Standard AS 4373",
      keyTakeaway:
        "In Melbourne, lopping (heading branches back to indiscriminate stubs) stresses eucalypts, invites fungal decay, and produces weakly attached epicormic regrowth that is far more likely to drop in storms. Pruning to Australian Standard AS 4373 uses targeted collar cuts to reduce limb weight while preserving long-term structural stability.",
      sections: [
        {
          heading: "What happens when a mature tree is lopped",
          paragraphs: [
            "Many homeowners ask for a tree to be 'topped' or lopped when branches start overhanging a roof or blocking winter light. While lopping looks like a quick fix on day one, it removes too much photosynthetic canopy at once and leaves open stubs that cannot seal naturally.",
            "Eucalypts and large exotic trees respond to shock by pushing out clusters of fast-growing water shoots. Within two to three years the tree is often taller, denser and structurally weaker than before it was cut.",
          ],
          bullets: [
            "Open stubs allow moisture and wood-decay fungi directly into major limbs",
            "Weakly attached regrowth snaps much more easily in Melbourne spring winds",
            "Unauthorised lopping of protected trees can breach local council planning overlays",
          ],
        },
        {
          heading: "How AS 4373 pruning protects your tree and property",
          paragraphs: [
            "Qualified arborists prune to Australian Standard AS 4373 (Pruning of Amenity Trees). Every cut is placed back to an appropriate branch union so the tree's natural defence system closes over the wound cleanly.",
            "Depending on your site, this may involve selective deadwooding, crown lifting for roof and driveway clearance, or targeted weight reduction on over-extended limbs—without stripping the canopy.",
          ],
        },
        {
          heading: "Why an on-site arborist assessment matters first",
          paragraphs: [
            "No two mature trees respond the same way to pruning. Species, age, root-zone health and council overlays across Eltham, Diamond Creek, Greensborough and Warrandyte all determine how much canopy can safely be removed.",
            "Prestige Pruning walks your site first, checks applicable council rules, and gives you straight advice and a written quote before a single saw starts.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is tree lopping illegal in Melbourne?",
          answer:
            "In many Melbourne council areas with tree protection overlays (such as Banyule, Nillumbik and Manningham), lopping a protected tree is considered tree destruction and can attract council fines. Pruning to AS 4373 is the recognised standard.",
        },
        {
          question: "Can a previously lopped tree be restored?",
          answer:
            "Often yes, through staged formative pruning over several seasons to thin crowded regrowth and rebuild stronger branch attachments. An on-site inspection by a qualified arborist will confirm what is safe.",
        },
      ],
      ctaHeading: "Not sure whether your tree needs a prune or weight reduction?",
      ctaBody:
        "Have a qualified Prestige Pruning arborist inspect your tree and give you a plain recommendation and written quote.",
      ctaLabel: "Request an arborist quote",
      ctaHref: "/#quote-form",
    },
    {
      slug: "signs-large-gum-tree-needs-arborist-inspection",
      brand: "pruning",
      category: "Tree safety",
      title:
        "5 Warning Signs Your Mature Gum Tree Needs a Qualified Arborist Inspection",
      excerpt:
        "Sudden lean, fungal brackets, bark cracks and hanging deadwood are early warning signs. Here is what Melbourne homeowners should watch for before high winds arrive.",
      publishedAt: "2026-11-10",
      readTime: "4 min read",
      locationFocus: "Eltham, Diamond Creek & Warrandyte",
      image: "/assets/photo-work-1.png",
      imageAlt: "Mature eucalypt tree inspected and pruned near a Melbourne home",
      keyTakeaway:
        "Homeowners should book a qualified arborist inspection if a mature gum tree shows fresh soil heave at the base, fungal fruiting bodies on the trunk, deep vertical cracks, deadwood over roofs or driveways, or sudden canopy dieback. Early assessment often allows targeted pruning or bracing instead of full removal.",
      sections: [
        {
          heading: "Visual signs to look for from the ground",
          paragraphs: [
            "Mature eucalypts are resilient, but structural defects develop slowly over years before a storm exposes them. A quick walk around your garden after heavy rain or wind can reveal early clues.",
          ],
          bullets: [
            "Fungal brackets or mushrooms growing on the lower trunk or root flare",
            "Freshly lifted soil or cracking pavement on one side of the root zone",
            "Deep longitudinal splits, cavities, or tight V-shaped forks in main stems",
            "Large dead limbs ('widow-makers') suspended above roofs, decks or paths",
            "Sudden thinning or browning foliage on one section of the crown",
          ],
        },
        {
          heading: "Why visual checks alone aren't enough",
          paragraphs: [
            "Some trees that look intimidating are structurally sound, while others with healthy green leaves hide internal root decay. Guessing or attempting DIY cuts on large limbs puts both people and structures at risk.",
            "Our qualified arborists inspect from roots to crown, explain the real risk in plain English, and tell you honestly whether the tree can be pruned, braced or needs sectional removal.",
          ],
        },
      ],
      faqs: [
        {
          question: "How often should mature gum trees near a house be inspected?",
          answer:
            "Every 2 to 3 years is a practical rule of thumb for large eucalypts near homes, driveways or play areas, and immediately after severe windstorms or nearby excavation.",
        },
        {
          question: "Does a cracked or leaning tree always need to be removed?",
          answer:
            "Not always. Selective weight reduction, deadwood removal or dynamic cabling and bracing can often reduce risk enough to safely retain the tree.",
        },
      ],
      ctaHeading: "Worried about a large gum tree on your property?",
      ctaBody:
        "Send us a quick photo and your suburb—our qualified arborists will assess it honestly and walk you through your options.",
      ctaLabel: "Book a site assessment",
      ctaHref: "/#quote-form",
    },
    {
      slug: "storm-damaged-trees-melbourne-north-east-guide",
      brand: "pruning",
      category: "Storm response",
      title:
        "Storm-Damaged Trees in Melbourne's North-East: Safe Next Steps for Homeowners",
      excerpt:
        "Split trunks and hung-up limbs hold dangerous tension after Melbourne storms. Follow these safe steps before calling an insured arborist crew.",
      publishedAt: "2026-10-29",
      readTime: "3 min read",
      locationFocus: "Melbourne's North-East",
      image: "/assets/photo-path-remove.png",
      imageAlt: "Qualified arborist crew conducting a sectional tree removal with rigging",
      keyTakeaway:
        "After a storm, stay clear of hung-up branches, split stems and any tree near powerlines. Document damage with photos for insurance or council exemption records, and contact a fully insured, qualified arborist crew equipped with rigging and cranes for safe sectional removal.",
      sections: [
        {
          heading: "Immediate safety steps after wind or rain damage",
          paragraphs: [
            "High winds across the Diamond Valley and Melbourne's north-east frequently twist large limbs without fully detaching them. Broken branches under load can spring unpredictably if cut incorrectly.",
          ],
          bullets: [
            "Keep family and pets well away from hanging limbs or leaning trunks",
            "Treat any branch touching or near powerlines as live—call your electricity distributor first",
            "Take clear photos from a safe distance for your insurer and council records",
            "Avoid climbing ladders or using a chainsaw on tensioned timber",
          ],
        },
        {
          heading: "Emergency exemptions and council rules",
          paragraphs: [
            "Most Melbourne councils allow emergency make-safe work when a tree poses an immediate threat to life or property, provided photographic evidence is kept. Prestige Pruning works closely with local council rules and can document the damage properly while making your site safe.",
          ],
        },
        {
          heading: "Sectional removal with our own crew and gear",
          paragraphs: [
            "Because we run our own climbers, rigging systems, chippers and crane access, we lower storm-damaged sections piece by piece over roofs, fences and tight driveways—leaving lawns and paths raked clean.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do I need a council permit for an emergency storm-damaged tree?",
          answer:
            "When a tree presents an immediate safety hazard, councils generally provide an emergency make-safe exemption, but they expect clear photos and a qualified arborist's record. We guide you through what to keep.",
        },
      ],
      ctaHeading: "Need a storm-damaged tree made safe?",
      ctaBody:
        "Call Prestige Pruning directly on 0439 866 225 or send photos through our quote form for priority assessment.",
      ctaLabel: "Request urgent help",
      ctaHref: "/#quote-form",
    },
    {
      slug: "saving-mature-trees-habitat-hollows-bracing",
      brand: "pruning",
      category: "Habitat & Country",
      title:
        "Can an Ageing Native Tree Be Saved? Bracing, Deadwooding & Habitat Hollows",
      excerpt:
        "Natural tree hollows take over 100 years to form. Discover how habitat pruning, carved hollows and wildlife boxes turn declining gums into safe wildlife homes.",
      publishedAt: "2026-10-16",
      readTime: "4 min read",
      locationFocus: "Diamond Valley & Melbourne Bushland Suburbs",
      image: "/assets/photo-habitat.png",
      imageAlt: "Rainbow lorikeet perched at a carved tree hollow in a native gum",
      keyTakeaway:
        "Even when a mature gum tree is storm-damaged or declining, full removal is not always the only choice. By removing hazardous limbs, bracing sound stems, and carving bespoke habitat hollows or installing wildlife boxes, qualified arborists can keep a tree safe while creating vital shelter for native birds, bats and marsupials.",
      sections: [
        {
          heading: "Why mature hollows are irreplaceable",
          paragraphs: [
            "Across Melbourne's north-east, urban clearing has removed thousands of old hollow-bearing eucalypts. Because a natural hollow can take 100 years or more to form, native lorikeets, owls, microbats, gliders and possums compete fiercely for every remaining cavity.",
          ],
        },
        {
          heading: "Keeping a tree standing safely as a habitat tree",
          paragraphs: [
            "As an Indigenous-owned and operated arboriculture team, Prestige Pruning looks for ways to care for both the people under a tree and the wildlife living in it. Where a tree can safely be retained as a reduced habitat trunk, we can:",
          ],
          bullets: [
            "Remove hazardous deadwood and over-extended limbs above targets",
            "Install dynamic cabling and bracing to support sound co-dominant stems",
            "Carve species-specific habitat hollows directly into retained trunks",
            "Work alongside ecologists and councils to protect local scar trees and wildlife",
          ],
        },
      ],
      faqs: [
        {
          question: "How long does a carved habitat hollow last?",
          answer:
            "Carved hollows cut into sound heartwood by trained habitat arborists last for decades and are often occupied by native birds or marsupials within months.",
        },
      ],
      ctaHeading: "Want to explore habitat retention before removing a native tree?",
      ctaBody:
        "Talk to Luke and the Prestige Pruning team about habitat pruning, carved hollows and wildlife boxes.",
      ctaLabel: "Talk to our arborists",
      ctaHref: "/#quote-form",
    },
    {
      slug: "tree-management-plans-schools-councils-melbourne",
      brand: "pruning",
      category: "Commercial & Councils",
      title:
        "Tree Risk Audits & Management Plans for Melbourne Schools, Aged Care & Councils",
      excerpt:
        "Duty of care around mature trees requires documented inspections, SWMS and scheduled maintenance. Here is how institutional site managers stay compliant.",
      publishedAt: "2026-10-04",
      readTime: "4 min read",
      locationFocus: "Metropolitan Melbourne",
      image: "/assets/photo-path-report.png",
      imageAlt: "Arborist conducting a documented tree audit on institutional grounds",
      keyTakeaway:
        "Schools, aged care facilities, body corporates and local councils meet their duty of care by maintaining a regular tree risk audit schedule, prioritised pruning works to AS 4373, and contractors with full public liability insurance, WorkCover, SWMS and traffic control.",
      sections: [
        {
          heading: "Proactive risk management beats reactive call-outs",
          paragraphs: [
            "Playgrounds, footpaths, car parks and resident gardens sit directly beneath mature canopy trees. Waiting for a branch failure exposes facilities to avoidable safety incidents and emergency costs.",
            "A structured tree management plan maps every significant tree on site, assigns clear risk ratings, and schedules pruning works during school holidays or low-traffic windows.",
          ],
        },
        {
          heading: "What site managers should verify before hiring a tree contractor",
          paragraphs: [
            "Choosing a council-standard arborist team keeps compliance straightforward for facilities managers and procurement teams:",
          ],
          bullets: [
            "Current public liability insurance and WorkCover certificates of currency",
            "Documented Safe Work Method Statements (SWMS) and traffic management",
            "Qualified arborists (AQF Level 3+ climbers and Level 5 consulting support)",
            "VTIO membership and adherence to Australian Standard AS 4373",
          ],
        },
      ],
      faqs: [
        {
          question: "Can Prestige Pruning schedule works during school holidays?",
          answer:
            "Yes. We regularly program tree audits, deadwooding and removals for Melbourne schools and aged care grounds during holiday periods or quiet site windows.",
        },
      ],
      ctaHeading: "Need a documented tree audit or maintenance quote for your site?",
      ctaBody:
        "Request a site walk-through and certificates of currency from our commercial and council team.",
      ctaLabel: "Request commercial quote",
      ctaHref: "/#quote-form",
    },
  ],

  "home-trees": [
    {
      slug: "when-to-trim-hedges-melbourne-seasons",
      brand: "home-trees",
      category: "Seasonal care",
      title:
        "When to Trim Hedges in Melbourne: A Seasonal Guide for Lilly Pilly, Pittosporum & Viburnum",
      excerpt:
        "Timing your hedge trims around Melbourne's growth flushes keeps privacy screens dense from top to bottom. Here is what works best across the four seasons.",
      publishedAt: "2026-11-20",
      readTime: "4 min read",
      locationFocus: "Metropolitan Melbourne",
      image: "/assets/home-trees/photo-hedges-trim.png",
      imageAlt: "Arborist trimming a dense residential hedge in Melbourne",
      keyTakeaway:
        "Most Melbourne privacy hedges—including lilly pilly, pittosporum, viburnum and photinia—stay sharpest with 3 to 4 trims a year: late spring after the main flush, mid-to-late summer, autumn to tidy before winter, and an optional light winter shape.",
      sections: [
        {
          heading: "Why Melbourne's seasons matter for hedge density",
          paragraphs: [
            "Fast-growing hedges put on bursts of soft growth in spring and early autumn. Leaving a hedge too long between trims forces you to cut back into older bare wood, leaving brown patches that take months to recover.",
            "Regular, lighter trims encourage tight branching right down to the base so your privacy screen stays thick, green and crisp.",
          ],
          bullets: [
            "Spring (Oct–Nov): Main shape-up once the first flush hardens off",
            "Summer (Jan–Feb): Tidy sides and top without scorching inner foliage on 35°C+ days",
            "Autumn (Apr–May): Clean edges before winter slows growth",
            "Winter (Jun–Aug): Ideal window for deciduous fruit trees and structural pruning",
          ],
        },
        {
          heading: "Get a set price from a quick photo",
          paragraphs: [
            "Not sure if your hedge is ready for a trim or needs a heavier reset? Snap a photo, tell us roughly how long and tall it is, and Prestige Home Trees will reply with a set price—including green waste removal.",
          ],
        },
      ],
      faqs: [
        {
          question: "How many times a year should a lilly pilly hedge be trimmed?",
          answer:
            "Three to four times per year keeps lilly pilly screens crisp and compact without letting them encroach on driveways or paths.",
        },
      ],
      ctaHeading: "Ready to get your hedge looking sharp?",
      ctaBody:
        "Send a quick photo and rough length/height—we reply with a set price, usually without needing a site visit.",
      ctaLabel: "Get a set price",
      ctaHref: "/home-trees#quote-form",
    },
    {
      slug: "how-much-does-hedge-trimming-cost-melbourne",
      brand: "home-trees",
      category: "Pricing guide",
      title:
        "What Affects Hedge Trimming & Small Tree Pruning Prices in Melbourne?",
      excerpt:
        "Wondering what goes into a hedge or small tree quote? Understand the key factors—height, access, overgrowth and green waste—so you get a fair set price.",
      publishedAt: "2026-11-12",
      readTime: "3 min read",
      locationFocus: "Eltham, Montmorency & Melbourne",
      image: "/assets/home-trees/photo-hedges-maintain.png",
      imageAlt: "Cleanly trimmed residential hedge along a Melbourne street",
      keyTakeaway:
        "Hedge trimming and small tree pruning prices in Melbourne typically start from $240 for a one-off visit (or from $185 per visit on a seasonal round) and depend on hedge length, height above 2 metres, access around pools or slopes, how overgrown the foliage is, and green waste volume.",
      sections: [
        {
          heading: "The five factors that shape a set price",
          paragraphs: [
            "Unlike hourly billing where you don't know the final total until the truck leaves, set-price quoting lets you approve the exact figure up front. Here is what our team looks at in your photo:",
          ],
          bullets: [
            "Total length and height (tall screens over 2.5m require tripod ladders or pole gear)",
            "Time since last trim (light maintenance vs heavy height reduction)",
            "Access and obstacles such as pools, glass balustrades, retaining walls or steep slopes",
            "Volume of green waste to be chipped or bagged and taken away",
            "Whether it is a one-off reset or part of a lower-cost seasonal round",
          ],
        },
        {
          heading: "Why photo quoting saves you waiting around",
          paragraphs: [
            "For most hedges and small garden trees, a clear photo plus rough metres of length and height gives our qualified team everything needed to provide a firm set price the same day.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does your price include taking the green waste away?",
          answer:
            "Yes. Every Prestige Home Trees visit includes chipping or bagging all clippings and raking and blowing paths clean before we leave.",
        },
      ],
      ctaHeading: "Want a firm price for your hedge or small tree today?",
      ctaBody:
        "Upload a photo with your suburb and rough measurements—no hourly surprises.",
      ctaLabel: "Send a photo for a price",
      ctaHref: "/home-trees#quote-form",
    },
    {
      slug: "overgrown-privacy-hedge-recovery-melbourne",
      brand: "home-trees",
      category: "Hedge care",
      title:
        "Bringing Back an Overgrown Privacy Hedge Without Killing the Screen",
      excerpt:
        "Cutting an overgrown hedge too hard in one go can leave bare brown sticks. Learn how qualified arborists reduce height and width safely.",
      publishedAt: "2026-10-27",
      readTime: "4 min read",
      locationFocus: "Melbourne Suburbs",
      image: "/assets/home-trees/photo-hedges-beforeafter.png",
      imageAlt: "Before and after comparison of an overgrown hedge professionally trimmed",
      keyTakeaway:
        "Different hedge species tolerate hard reduction very differently. Lilly pilly and viburnum generally reshoot well from older wood, whereas conifers and cypress will not regrow from bare brown stems. Having a qualified arborist assess the species first prevents permanent bald patches.",
      sections: [
        {
          heading: "Why species knowledge matters before a heavy cut",
          paragraphs: [
            "When a privacy hedge has been left untrimmed for a year or two, it is tempting to slash half a metre off the sides and a metre off the top. For broad-leaf screens like lilly pilly or privet, a staged reduction timed with warmer weather produces dense new shoots.",
            "For conifers, thuja or cypress hedges, cutting past the green foliage zone into bare brown wood leaves dead gaps that never fill back in.",
          ],
        },
        {
          heading: "Clean lines, tapered sides and zero mess",
          paragraphs: [
            "Our two-person crews cut slightly narrower at the top than the base so sunlight reaches lower leaves, shape dead-straight lines, and remove every branch and clipping from garden beds and driveways.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can you reduce a hedge that has grown over 3 metres tall?",
          answer:
            "Yes. We bring specialised hedge trimmers and safe orchard tripod ladders to bring tall residential screens back to a manageable height.",
        },
      ],
      ctaHeading: "Has your hedge outgrown the yard?",
      ctaBody:
        "Send us a photo of the hedge and let our qualified crew bring it back into crisp shape.",
      ctaLabel: "Price my hedge",
      ctaHref: "/home-trees#quote-form",
    },
    {
      slug: "small-garden-tree-pruning-roof-fence-clearance",
      brand: "home-trees",
      category: "Small trees",
      title:
        "Small Garden Trees Near Roofs, Fences & Driveways: Keeping Clearance Tidy",
      excerpt:
        "Ornamental pears, magnolias, citrus and Japanese maples need careful formative pruning—not flat shearing—to stay clear of gutters and fences.",
      publishedAt: "2026-10-14",
      readTime: "3 min read",
      locationFocus: "Diamond Valley & Greater Melbourne",
      image: "/assets/home-trees/photo-hedges-shape.png",
      imageAlt: "Qualified arborist carefully pruning a small residential garden tree",
      keyTakeaway:
        "Small garden trees under 6 metres—such as ornamental pears, magnolias, crepe myrtles and fruit trees—should be selectively pruned to AS 4373 rather than sheared flat. Proper clearance pruning protects gutters, solar panels and driveways while keeping the tree's natural shape.",
      sections: [
        {
          heading: "Common small-tree headaches around Melbourne homes",
          paragraphs: [
            "Small trees planted near boundaries and eaves grow fast once established. Left unchecked, rubbing branches scratch paintwork, block gutters with leaves and shade out solar panels.",
          ],
          bullets: [
            "Maintaining 1 to 1.5 metres of clearance from rooflines and gutters",
            "Lifting lower canopies over footpaths, driveways and parked cars",
            "Thinning crowded crossing branches in fruit trees for better light and airflow",
            "Removing deadwood cleanly back to branch collars",
          ],
        },
        {
          heading: "Arborist standards on small residential jobs",
          paragraphs: [
            "Prestige Home Trees is part of the Prestige Pruning group, meaning even your smaller courtyard and front-yard trees get genuine arborist cuts—not rough garden-shearing hacks.",
          ],
        },
      ],
      faqs: [
        {
          question: "What if my tree is too large for a two-person small-tree crew?",
          answer:
            "If your tree needs climbing ropes, rigging or a crane, our sister team Prestige Pruning steps in seamlessly with larger equipment.",
        },
      ],
      ctaHeading: "Need branches cleared from your roof, fence or driveway?",
      ctaBody:
        "Send a quick photo of your small trees and we'll reply with a clear set price.",
      ctaLabel: "Price my tree",
      ctaHref: "/home-trees#quote-form",
    },
    {
      slug: "seasonal-hedge-maintenance-rounds-vs-one-off",
      brand: "home-trees",
      category: "Maintenance plans",
      title:
        "One-Off Trim vs Seasonal Maintenance Round: Which Keeps Your Garden Sharper?",
      excerpt:
        "Compare a single reset visit against four scheduled trims a year—and see why most Melbourne homeowners switch to a set-and-forget round.",
      publishedAt: "2026-10-02",
      readTime: "3 min read",
      locationFocus: "Melbourne's North-East & Metro",
      image: "/assets/home-trees/photo-hero.png",
      imageAlt: "Neatly maintained residential hedge cared for on a seasonal schedule",
      keyTakeaway:
        "A one-off visit is ideal to reset an overgrown garden, while a Seasonal Round (four scheduled visits per year from $185 per visit) lowers your cost per visit, prevents overgrown wood, and keeps hedges crisp year-round without you ever having to chase quotes.",
      sections: [
        {
          heading: "Why regular rounds cost less per visit",
          paragraphs: [
            "When a hedge is trimmed before it bolts, each visit takes less time and produces less heavy woody waste—allowing us to pass that efficiency on as a lower per-visit rate.",
            "We book your four seasonal visits automatically, text ahead before arriving, and let you pause or adjust the schedule whenever you like.",
          ],
          bullets: [
            "Consistent street appeal and crisp edges all four seasons",
            "Lower per-visit pricing than ad-hoc overdue resets",
            "No need to be home when clear side-gate access is available",
            "Flexible—change or pause your round any time",
          ],
        },
      ],
      faqs: [
        {
          question: "Am I locked into a long-term contract on a seasonal round?",
          answer:
            "No. You can change the frequency or stop your round whenever you need to.",
        },
      ],
      ctaHeading: "Start with one visit or put your garden on a round",
      ctaBody:
        "Send a photo of your hedges and we'll give you both a one-off price and a seasonal round rate.",
      ctaLabel: "See plans & get a price",
      ctaHref: "/home-trees#plans",
    },
  ],

  "arborist-reports": [
    {
      slug: "how-to-apply-tree-removal-permit-melbourne-council",
      brand: "arborist-reports",
      category: "Council permits",
      title:
        "How to Apply for a Tree Removal Permit in Melbourne: Step-by-Step Council Guide",
      excerpt:
        "Removing or heavily pruning a protected tree in Melbourne requires a clear council permit process. Follow these steps—starting with an independent arborist report.",
      publishedAt: "2026-11-22",
      readTime: "5 min read",
      locationFocus: "Melbourne Councils (Banyule, Nillumbik, Manningham & Metro)",
      image: "/assets/arborist-reports/photo-hero.png",
      imageAlt: "Consulting arborist inspecting a mature tree with a Melbourne homeowner",
      keyTakeaway:
        "To apply for a tree removal permit in Melbourne: (1) check your property's local laws and planning overlays, (2) book a qualified AQF Level 5 consulting arborist to inspect the tree and write a council-format report, (3) lodge the permit application and report via your council's portal, and (4) wait for written approval before engaging a tree crew.",
      sections: [
        {
          heading: "Step 1: Check whether your tree is protected",
          paragraphs: [
            "Across metropolitan Melbourne, trees are protected by two separate layers of rules: planning scheme overlays (such as VPO, SLO and ESO) and council local laws (which often protect any tree over a specific trunk circumference or height, even on private residential land).",
            "Because rules vary street by street across Banyule, Nillumbik, Manningham, Boroondara and Whitehorse, guessing can lead to costly enforcement notices.",
          ],
        },
        {
          heading: "Step 2: Book an independent arborist report",
          paragraphs: [
            "Most Melbourne councils will not assess a tree removal or major pruning permit without a formal report from a qualified consulting arborist. A council-ready report documents species, dimensions, health, structural defects, risk rating, photos, a site location plan and clear arboricultural reasoning.",
            "With Prestige Arborist Reports, you see our set fee up front ($380 for a single tree, $620 for two to five trees)—no hourly billing, and our findings never depend on who performs the work.",
          ],
        },
        {
          heading: "Step 3: Lodge with council and review alternatives",
          paragraphs: [
            "Alongside the formal report, we give you a plain-English summary of what council is likely to approve. If a healthy protected tree is unlikely to be approved for full removal, we outline practical alternatives such as crown reduction or staged pruning before you pay council lodgement fees.",
          ],
        },
        {
          heading: "Step 4: Receive approval and arrange qualified works",
          paragraphs: [
            "Once your written permit arrives, you are free to use any insured arborist contractor—or we can introduce you directly to our sister crew at Prestige Pruning to carry out the approved work to AS 4373.",
          ],
        },
      ],
      faqs: [
        {
          question: "How long do Melbourne councils take to decide a tree permit?",
          answer:
            "Local law tree permits typically take 2 to 4 weeks, while planning permit applications under VPO/SLO overlays can take 4 to 8 weeks depending on council workload.",
        },
        {
          question: "How much does a single-tree council arborist report cost?",
          answer:
            "Prestige Arborist Reports charges a transparent set fee of $380 for a single-tree permit report, agreed before we visit. Council application fees are paid separately to council.",
        },
      ],
      ctaHeading: "Need a council-ready arborist report for your permit?",
      ctaBody:
        "Tell us your address, council and what you want to do—we confirm your set fee before you pay and book the inspection.",
      ctaLabel: "Book a report",
      ctaHref: "/arborist-reports#booking-form",
    },
    {
      slug: "melbourne-tree-overlays-vpo-slo-eso-explained",
      brand: "arborist-reports",
      category: "Planning controls",
      title:
        "VPO, SLO & ESO Overlays Explained: When You Need a Council Tree Permit in Victoria",
      excerpt:
        "Confused by Vegetation Protection, Significant Landscape and Environmental Significance Overlays? Here is what each code means for trees on your property.",
      publishedAt: "2026-11-14",
      readTime: "4 min read",
      locationFocus: "Victoria & Metropolitan Melbourne",
      image: "/assets/arborist-reports/photo-reports-document.png",
      imageAlt: "Open arborist report detailing tree data and Melbourne planning controls",
      keyTakeaway:
        "In Victoria, VPO (Vegetation Protection Overlay), SLO (Significant Landscape Overlay) and ESO (Environmental Significance Overlay) are planning controls that require a council permit before removing, destroying or lopping covered trees. Even without an overlay, municipal Local Laws frequently protect large trees on private land.",
      sections: [
        {
          heading: "What the three common Melbourne tree overlays mean",
          paragraphs: [
            "Many homeowners only discover a tree overlay when they plan a renovation or call a tree crew. Understanding which control applies determines the exact report format your council planner expects.",
          ],
          bullets: [
            "VPO (Vegetation Protection Overlay): Protects native or significant canopy vegetation—very common in Eltham, Greensborough and Warrandyte.",
            "SLO (Significant Landscape Overlay): Preserves the leafy character and skyline of established suburbs across Banyule, Manningham and Boroondara.",
            "ESO (Environmental Significance Overlay): Protects creek corridors, habitat trees and sensitive bushland zones.",
            "Local Law Tree Protection: Applies separately to planning overlays based on trunk circumference, height or species.",
          ],
        },
        {
          heading: "We check your property's exact controls for you",
          paragraphs: [
            "You don't have to decode Victorian planning schedules on your own. When you book a report with Prestige Arborist Reports, we pull the exact overlays and local laws for your address and write the assessment directly to your council's criteria.",
          ],
        },
      ],
      faqs: [
        {
          question: "Are dead or exotic trees always exempt from overlays?",
          answer:
            "Not always. Some overlays protect specific exotic canopy trees, and even dead trees can require written council verification or habitat checks before removal.",
        },
      ],
      ctaHeading: "Not sure which overlays apply to your address?",
      ctaBody:
        "Send us your property address and council—we'll check the controls and let you know whether you need a report.",
      ctaLabel: "Ask before you book",
      ctaHref: "/arborist-reports#booking-form",
    },
    {
      slug: "arborist-impact-assessment-building-near-trees-as-4970",
      brand: "arborist-reports",
      category: "Building & development",
      title:
        "Building Near a Protected Tree? What Councils Require Under AS 4970",
      excerpt:
        "Planning an extension, pool, garage or subdivision near mature trees? Learn how TPZ/SRZ calculations and Tree Protection Plans keep your planning permit moving.",
      publishedAt: "2026-10-30",
      readTime: "4 min read",
      locationFocus: "Melbourne Planning Permits",
      image: "/assets/arborist-reports/photo-reports-document.png",
      imageAlt: "Arboricultural impact assessment and tree protection plan on a desk",
      keyTakeaway:
        "When building an extension, pool, driveway or new home near protected or neighbouring trees in Melbourne, councils typically require an Arboricultural Impact Assessment (AIA) and Tree Protection Plan (TPP) prepared to Australian Standard AS 4970, calculating each tree's Tree Protection Zone (TPZ) and Structural Root Zone (SRZ).",
      sections: [
        {
          heading: "Why council asks for an AS 4970 report early",
          paragraphs: [
            "Excavation, slab footings and underground services can sever structural roots even several metres from a trunk—including trees located on a neighbour's block or the council nature strip.",
            "Engaging a consulting arborist while plans are still being finalised avoids costly RFIs (Requests for Further Information) and last-minute redesigns during town planning.",
          ],
          bullets: [
            "Tree Protection Zone (TPZ) and Structural Root Zone (SRZ) mapped to AS 4970",
            "Encroachment percentage calculations for proposed footings, pools and driveways",
            "Practical construction solutions such as pier-and-beam footings or permeable paving",
            "Site Tree Protection Plan (fencing, ground protection and hold-point inspections)",
          ],
        },
        {
          heading: "Direct coordination with your designer or builder",
          paragraphs: [
            "Prestige Arborist Reports works directly alongside Melbourne architects, draftspeople and builders so your planning application goes in complete the first time.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do neighbouring trees count in a building arborist report?",
          answer:
            "Yes. Councils require assessment of neighbouring and street trees whose Tree Protection Zone extends onto your building site.",
        },
      ],
      ctaHeading: "Preparing a planning permit for an extension, pool or new build?",
      ctaBody:
        "Request a set quote for an AS 4970 Arboricultural Impact Assessment and Tree Protection Plan.",
      ctaLabel: "Request a building report quote",
      ctaHref: "/arborist-reports#booking-form",
    },
    {
      slug: "what-makes-council-approve-tree-removal-application",
      brand: "arborist-reports",
      category: "Straight answers",
      title:
        "What Melbourne Councils Look for in an Arborist Report Before Approving a Permit",
      excerpt:
        "Why do some tree permit applications sail through while others get rejected? Understand the exact evidence council tree officers assess.",
      publishedAt: "2026-10-18",
      readTime: "4 min read",
      locationFocus: "Metropolitan Melbourne",
      image: "/assets/arborist-reports/photo-hero.png",
      imageAlt: "Qualified consulting arborist evaluating a tree crown and trunk structure",
      keyTakeaway:
        "Melbourne council arborists look for objective, verifiable evidence: botanical identification, accurate trunk/canopy measurements, photographs of structural defects or decay, a recognised risk assessment, and honest evaluation of whether pruning can resolve the issue before removal is considered.",
      sections: [
        {
          heading: "Why 'rubber-stamp' reports get knocked back",
          paragraphs: [
            "Council tree officers read hundreds of reports a year and quickly spot generic letters that claim every healthy tree is 'dangerous'. Poorly evidenced reports delay permits and waste lodgement fees.",
            "Independent, honest findings carry far more weight with council planners—and save you from lodging an application that has no realistic chance of approval.",
          ],
          bullets: [
            "Accurate botanical species, DBH (diameter at breast height) and Useful Life Expectancy (ULE)",
            "Clear photographic evidence of decay, root heave, structural cracks or infrastructure conflict",
            "Documented consideration of retention alternatives (pruning, bracing, root barriers)",
            "Preparation by a genuinely qualified AQF Level 5 consulting arborist",
          ],
        },
        {
          heading: "Honest advice before you lodge",
          paragraphs: [
            "At Prestige Arborist Reports, our fee is fixed regardless of the finding. If a tree is healthy and protected, we tell you straight and outline the pruning or staged options council is far more likely to approve.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do I have to use Prestige Pruning if my permit is approved?",
          answer:
            "Never. Our report fee and findings are completely independent—you are free to obtain quotes from any contractor you choose.",
        },
      ],
      ctaHeading: "Want an honest, council-ready assessment?",
      ctaBody:
        "Book a fixed-fee inspection with a qualified consulting arborist who tells you straight.",
      ctaLabel: "Book a report",
      ctaHref: "/arborist-reports#booking-form",
    },
    {
      slug: "independent-tree-risk-assessment-neighbours-insurers",
      brand: "arborist-reports",
      category: "Risk assessments",
      title:
        "Concerned About a Leaning or Cracked Tree? Written Risk Reports for Owners & Insurers",
      excerpt:
        "Whether you are dealing with an insurer, a boundary tree dispute or your own peace of mind, a formal risk assessment puts clear facts in writing.",
      publishedAt: "2026-10-05",
      readTime: "3 min read",
      locationFocus: "Metropolitan Melbourne",
      image: "/assets/arborist-reports/photo-pruning-crew.png",
      imageAlt: "Qualified arborists managing a high-risk urban tree safely",
      keyTakeaway:
        "A written Tree Risk Assessment from a qualified consulting arborist provides an independent record of structural condition, likelihood of failure, target exposure and recommended mitigation—giving homeowners, neighbours, body corporates and insurers clear facts to act on.",
      sections: [
        {
          heading: "When a formal risk report helps most",
          paragraphs: [
            "Verbal opinions rarely resolve concerns with insurers, strata committees or neighbours. A structured written assessment documents exactly what was inspected and what action is proportionate.",
          ],
          bullets: [
            "Trees leaning over boundary fences, sheds, garages or neighbour roofs",
            "Insurance queries following storm damage or subsidence concerns",
            "Pre-purchase property checks when buying a leafy block",
            "Peace of mind for families living beneath large mature eucalypts",
          ],
        },
        {
          heading: "Clear recommendations with no sales pressure",
          paragraphs: [
            "You receive a concise written risk assessment with photos and practical next steps—whether that is simple monitoring, targeted deadwood removal, bracing or a permit-backed removal.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can a risk report be used for both insurance and council permits?",
          answer:
            "Yes. Let us know when booking if you need the report formatted for both your insurer and a council permit application.",
        },
      ],
      ctaHeading: "Need a clear written risk assessment for a worrying tree?",
      ctaBody:
        "Book a fixed-fee inspection with Prestige Arborist Reports and get straight answers in writing.",
      ctaLabel: "Book a risk assessment",
      ctaHref: "/arborist-reports#booking-form",
    },
  ],
};

export function getArticlesByBrand(brand: BrandKey): NewsArticle[] {
  return NEWS_ARTICLES[brand];
}

export function getArticleBySlug(
  brand: BrandKey,
  slug: string
): NewsArticle | undefined {
  return NEWS_ARTICLES[brand].find((article) => article.slug === slug);
}

export function getArticleHref(brand: BrandKey, slug: string): string {
  if (brand === "pruning") return `/news/${slug}`;
  if (brand === "home-trees") return `/home-trees/news/${slug}`;
  return `/arborist-reports/news/${slug}`;
}
