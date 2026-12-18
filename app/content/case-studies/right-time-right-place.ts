import type { CaseStudy } from "../types";

// Copy transcribed verbatim from the desktop variant of
// ptrnelson.com/case-studies/amazon/right-time-right-place.
export const rightTimeRightPlace: CaseStudy = {
  slug: "right-time-right-place",
  company: "amazon",
  title: "Right time, right place",
  subtitle: "Building an intent-aware recommendation engine across 200+ AWS services",
  companyName: "Amazon",
  years: "2025-present",
  hero: {
    type: "image",
    media: "case-studies/right-time-right-place/hero",
  },
  tldr: {
    product: "AWS console features",
    role: "Research and design lead",
    problem: "AWS customers miss useful features because hundreds of service teams surface notifications independently, with no shared intelligence underneath.",
    outcome: "I proposed and am now designing UFIL, an intent aware recommendation layer designed to work across 200+ AWS services, using shared metadata, real time behavioral signals, and a single high confidence recommendation slot to reduce noise and improve relevance.",
  },
  sections: [
    {
      eyebrow: "Overview",
      heading: "The push for a quiet console",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/right-time-right-place/overview-illustration",
        },
        {
          type: "p",
          text: "I'm currently leading research and design for a project we're calling the Unified Feature Intelligence Layer (UFIL). UFIL is a standardized metadata schema that every AWS service team will use when launching new features.",
        },
        {
          type: "p",
          text: "My work focuses on creating a shared framework that treats the entire console as a single, coherent experience rather than a collection of independent services.",
        },
      ],
    },
    {
      eyebrow: "Problem",
      heading: "Too much noise",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/right-time-right-place/problem-illustration",
        },
        {
          type: "p",
          text: "UFIL started with a problem that's all too familiar for most enterprise platforms: notification deafness.",
        },
        {
          type: "p",
          text: "AWS customers are drowning in notifications. Flashbars, banners, \"What's New\" tags, custom alert systems built independently by hundreds of service teams.",
        },
        {
          type: "p",
          text: "Despite all the notifications, customers still can't find features that would genuinely help them. We kept hearing the same thing in our research: \"Hmm, I didn't know AWS had that.\"",
        },
        {
          type: "p",
          text: "As my high school Spanish teacher used to say, that's no bueno.",
        },
      ],
    },
    {
      eyebrow: "Discovery",
      heading: "Timing is everything",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/right-time-right-place/discovery-illustration",
        },
        {
          type: "p",
          text: "Multiple org-wide internal research studies pointed to the same finding: the vast majority of AWS customers were unaware of features that could have saved them significant time and money.",
        },
        {
          type: "p",
          text: "The core insight I learned isn't that we surface too many features. It's that we surface the wrong ones, at the wrong time, in the wrong place.",
        },
        {
          type: "p",
          text: "Once I framed the problem that way, the design challenge changed from notification design to recommendation quality.",
        },
        {
          type: "p",
          text: "That then led me to focus on the decision layer underneath the UI. What signals actually matter in the moment? What conditions should be true before we interrupt someone? How can service teams describe their features in a consistent way without hardcoding custom logic every time?",
        },
      ],
    },
    {
      eyebrow: "Solution",
      heading: "Declarative design and intent",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/right-time-right-place/solution-illustration",
        },
        {
          type: "p",
          text: "UFIL has two core pieces.",
        },
        {
          type: "p",
          text: "First, a standardized metadata schema that every service team publishes for their features. Instead of hardcoding notification logic, teams describe their feature declaratively: who it's for, what prerequisites are needed, when it's appropriate to surface, and when to stay quiet.",
        },
        {
          type: "p",
          text: "Second, a lightweight intent detection engine that reads real-time behavioral signals from the console. What resources a user has open, what actions they've just taken, whether they're in an error state. The engine classifies the user's intent in the moment and filters the full catalog of features down to one recommendation. Not a feed. Not a panel. One thing. And only if the confidence score clears a threshold. Below that line, nothing appears.",
        },
        {
          type: "h3",
          text: "UFIL in action",
        },
        {
          type: "p",
          text: "Here's a common scenario: a customer launches a new EC2 instance, scrolls down to configure storage, and leaves the default volume type set to gp2. That particular volume type is both more expensive and lower performing than the newer gp3. Today, AWS doesn't share any of these details with the end user.",
        },
        {
          type: "image",
          media: "case-studies/right-time-right-place/ec2-storage-gp2",
        },
        {
          type: "p",
          text: "With UFIL, the EC2 console fires a context event the moment the user selects gp2:",
        },
        {
          type: "code",
          code: "aws.discovery.registerContext({\n  resourceType: \"ec2.instance.launch\",\n  resourceCount: 1,\n  intent: \"configure_storage\",\n  action: \"select_volume_type\",\n  selections: {\n    volumeType: \"gp2\",\n    volumeSizeGiB: 100,\n    instanceFamily: \"m6i\",\n    region: \"us-west-2\"\n  }\n});",
        },
        {
          type: "p",
          text: "That event tells UFIL the user is actively configuring storage and have explicitly selected gp2.",
        },
        {
          type: "p",
          text: "In the background, UFIL analyzes the standardized metadata the service team has already published for the gp3 upgrade recommendation:",
        },
        {
          type: "code",
          code: "aws.discovery.registerFeature({\n  feature_id: \"ec2.ebs.gp3_upgrade_suggestion\",\n  service: \"ec2\",\n  version: \"2025-01-15\",\n\n  target_personas: [\n    \"cost_optimized_user\",\n    \"new_ec2_user\",\n    \"ops_engineer\",\n    \"general_builder\"\n  ],\n\n  prerequisites: {\n    requires_volume_type: [\"gp2\"],\n    max_volume_size_gib: 16000,\n    forbidden_volume_types: [\"io1\", \"io2\", \"sc1\", \"st1\"],\n    required_permissions: [\"ec2:ModifyVolume\"]\n  },\n\n  recommended_timing: [\n    \"when_user_selects_gp2\",\n    \"when_user_expands_configure_storage\",\n    \"before_launch_review\"\n  ],\n\n  intent_category: [\"cost_optimization\", \"performance_equivalent_choice\"],\n\n  confidence_threshold: 0.82, // only show when very confident\n\n  suppression_rules: {\n    permanent_if_dismissed: true,\n    snooze_period_days: 30,\n    hide_if_customer_prefers: [\"gp2_for_snapshot_seeding\"]\n  },\n\n  cost_fingerprint: {\n    gp2_price_per_gb: 0.10,\n    gp3_price_per_gb: 0.08,\n    estimated_monthly_savings_range: \"$2–$6\"\n  },\n\n  retrigger_conditions: [\n    \"user_reselects_gp2_after_snooze\",\n    \"new_volume_added_with_gp2\",\n    \"instance_template_defaults_to_gp2\"\n  ]\n});",
        },
        {
          type: "p",
          text: "This schema encodes a ton of decision-making about when it's appropriate to interrupt someone about a particular feature. The confidence threshold, suppression rules, and retrigger conditions are there to prevent the console from becoming even noisier than it already it.",
        },
        {
          type: "p",
          text: "Returning to the gp2 scenario, UFIL evaluates the incoming context against all registered metadata, runs a match function across 28 candidate features for this workflow, and computes a confidence score of 0.82 for the gp3 suggestion.",
        },
        {
          type: "p",
          text: "Twenty-seven other features are filtered out due to intent mismatch, unmet prerequisites, or prior user dismissals. The one that remains gets rendered as a single inline banner:",
        },
        {
          type: "code",
          code: "aws.discovery.render({\n  feature_id: \"ec2.ebs.gp3_upgrade_suggestion\",\n  placement: \"configure_storage.inline\",\n  style: \"cost_savings_banner_teal\",\n  payload: {\n    title: \"Switch to gp3 and lower your storage costs\",\n    description: \"Same performance as gp2 with lower pricing.\",\n    estimated_savings: \"$2–$6 per month\",\n    primary_action: \"Switch to gp3\",\n  }\n});",
        },
        {
          type: "p",
          text: "A banner then appears not at the top of the page, not in a sidebar, but right inside the container where the decision is happening. This banner shows estimated monthly savings, offers one primary action, and also gives the user three options: snooze it, see details, or permanently dismiss it.",
        },
        {
          type: "image",
          media: "case-studies/right-time-right-place/gp3-banner",
        },
        {
          type: "image",
          media: "case-studies/right-time-right-place/gp3-banner-detail",
        },
      ],
    },
    {
      eyebrow: "Impact",
      heading: "A quieter console",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/right-time-right-place/impact-illustration",
        },
        {
          type: "p",
          text: "UFIL is a huge undertaking and, as such, is still a work in progress. But the framework is already changing how we think about the console.",
        },
        {
          type: "p",
          text: "Prior to UFIL, no team could recommend features that spanned multiple services. In the future, every team has a common language for when to surface something which will also help the console gets quieter over time.",
        },
      ],
    },
    {
      eyebrow: "Reflection",
      heading: "The design beneath the surface",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/right-time-right-place/reflection-illustration",
        },
        {
          type: "p",
          text: "Working on this project is a reminder that sometimes the most important design decisions happen below the surface.",
        },
        {
          type: "p",
          text: "Most of the design work on this project has nothing to do with what the customer sees. The banner is fun and bright but, let's be honest, it's not gonna win any design awards.",
        },
        {
          type: "p",
          text: "The real design challenge (and by far the trickiest) is creating a schema that is constrained enough so it doesn't become a burden to create and maintain yet is flexible enough to work across the hundreds of different services teams inside AWS.",
        },
        {
          type: "p",
          text: "Bit by bit, we're getting there.",
        },
      ],
    },
  ],
};
