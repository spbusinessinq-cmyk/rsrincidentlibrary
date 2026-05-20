import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import {
  ShieldAlert, BookOpen, Eye, FileSearch, AlertTriangle, Lock,
  TrendingUp, Database, MessageSquare, Layers, GitBranch, Archive,
  ChevronDown, ChevronRight
} from 'lucide-react';

type SensitivityLevel = 'HIGH' | 'MEDIUM' | 'LOW';
type MaterialType =
  | 'Analytical Summary'
  | 'Pattern Database'
  | 'Reference Database'
  | 'Cultural Analysis'
  | 'Case Analysis'
  | 'Archival Analysis';

interface AnnexPattern {
  label: string;
  description: string;
}

interface AnnexSection {
  id: string;
  title: string;
  type: MaterialType;
  sensitivityLevel: SensitivityLevel;
  redactionStatus: string;
  summary: string;
  preventionRelevance: string;
  patternsObserved: AnnexPattern[];
  keyIndicators: string[];
  relatedEntries: string[];
  sources: string[];
  lastReviewed: string;
}

const ANNEX_SECTIONS: AnnexSection[] = [
  {
    id: 'manifesto-analysis',
    title: 'Manifesto Analysis',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Heavily redacted — no full texts hosted',
    summary:
      'Structured analysis of the rhetorical patterns, grievance frameworks, and radicalization signals present in documented mass-casualty perpetrator writings. No full texts are hosted or distributed. Analysis is limited to prevention-relevant pattern identification.',
    preventionRelevance:
      'Warning sign identification, threat assessment indicators, radicalization stage mapping, leakage detection.',
    patternsObserved: [
      { label: 'Grievance Construction', description: 'Perpetrators systematically catalogue perceived personal failures and externalize blame onto target groups. Grievances escalate in specificity over documented writing periods.' },
      { label: 'Enemy Identification', description: 'Writings construct a clearly delineated enemy — racial, gender, religious, or political — against whom violence is framed as justified or necessary.' },
      { label: 'Martyrdom Language', description: 'Frequent use of sacrifice framing, legacy-building language, and comparisons to historical violent actors presented admiringly.' },
      { label: 'Replacement & Displacement Narratives', description: 'Great Replacement variants appear in white nationalist manifestos; analogous displacement anxieties appear across incel, eco-fascist, and religious extremist writings.' },
      { label: 'Accelerationist Framing', description: '"The system cannot be fixed" reasoning precedes explicit calls for violence to hasten societal collapse.' },
      { label: 'Fame-Seeking Signals', description: 'Explicit references to body count comparisons, media attention anticipation, and legacy consciousness.' },
      { label: 'Copycat Signaling', description: 'Direct citation of prior attackers, mimicry of format and tone, and explicit encouragement to successors.' },
    ],
    keyIndicators: [
      'Increasing specificity of target identification',
      'Explicit reference to prior mass-casualty actors',
      'Timeline language ("by [date]," "before I am stopped")',
      'Explicit body count comparisons',
      'Farewell framing directed at specific individuals',
    ],
    relatedEntries: ['Accelerationism', 'Incel Ideology', 'Great Replacement Theory'],
    sources: [
      'The Violence Project — Mass Shooter Database (Peterson & Densley, 2021)',
      'START — Mass Casualty Attack Preincident Indicators Study',
      'FBI Behavioral Analysis Unit — Making Prevention a Reality (2018)',
      'Capellan, J. — Lone Wolf? Challenges in Understanding and Preventing Extremist Violence (2015)',
    ],
    lastReviewed: 'January 2025',
  },
  {
    id: 'propaganda-patterns',
    title: 'Propaganda Pattern Analysis',
    type: 'Pattern Database',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Contextually presented — no original propaganda hosted',
    summary:
      'Systematic analysis of visual, rhetorical, and structural patterns in documented extremist propaganda. Covers white nationalist, accelerationist, jihadist, and incel propaganda ecosystems. No original propaganda is hosted, distributed, or displayed.',
    preventionRelevance:
      'Content moderation support, counter-messaging research, radicalization pathway identification, platform policy.',
    patternsObserved: [
      { label: 'Visual Repetition & Brand Consistency', description: 'Extremist movements maintain consistent visual identity (color palettes, iconography, typography) across uncoordinated producers — functioning as ambient brand reinforcement.' },
      { label: 'Identity Reinforcement', description: 'Propaganda rewards group membership, creating feedback loops of belonging and radicalization. "We" and "them" framing intensifies over successive exposure.' },
      { label: 'Dehumanization Language', description: 'Systematic replacement of human descriptors with animal, vermin, infestation, or disease metaphors — a documented precursor in genocide and mass-casualty research.' },
      { label: 'Apocalyptic Framing', description: 'Civilization-level threat narratives create urgency and justify otherwise-prohibited actions as necessary emergency measures.' },
      { label: 'Recruitment Hooks', description: 'Entry-level content uses humor, aesthetics, or shared grievances; ideology is gradually introduced through progressive exposure.' },
      { label: 'Irony as Cover', description: 'Plausible deniability ("just joking") allows extremist content to evade platform moderation and personal accountability while achieving ideological exposure.' },
      { label: 'Victimhood Inversion', description: 'The dominant group is framed as the true victim, inverting historical power relationships and justifying defensive violence.' },
    ],
    keyIndicators: [
      'Consistent visual branding across unrelated accounts',
      'Gradual ideological escalation in recommended content sequences',
      'Meme formats that carry ideological payload under humor framing',
      'Historical revisionism presented as suppressed truth',
      'In-group slang and coded references as literacy test',
    ],
    relatedEntries: ['Accelerationism', 'White Nationalist Movements', 'Propaganda Pattern Analysis'],
    sources: [
      'RAND Corporation — Truth Decay (2018)',
      'Institute for Strategic Dialogue — Digital Propaganda Research',
      'Global Network on Extremism and Technology (GNET)',
      'Moonshot CVE — Redirect Method Research',
    ],
    lastReviewed: 'February 2025',
  },
  {
    id: 'dogwhistle-database',
    title: 'Rhetoric & Dogwhistle Database',
    type: 'Reference Database',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Annotated — origin, detection guidance, no instructional context',
    summary:
      'Comprehensive reference of coded language, dogwhistles, slang, and in-group signifiers used across extremist ecosystems. Each entry includes origin, current use context, detection guidance, and platform-specific deployment patterns.',
    preventionRelevance:
      'Content moderation tooling, researcher identification, law enforcement reference, journalist backgrounding.',
    patternsObserved: [
      { label: 'Numeric Codes', description: 'Numbers substituted for letters (14 = fourteen words white nationalist slogan; 88 = Heil Hitler) allow platform evasion. Codes layer — 1488 combines both.' },
      { label: 'Euphemism Chains', description: 'Violent intentions expressed through escalating euphemism sequences ("self-defense," "population replacement," "removal") that test audience tolerance.' },
      { label: 'Historical Reference Reactivation', description: 'Obscure historical events or figures are reframed as suppressed truth — serving as in-group literacy tests and recruitment funnels.' },
      { label: 'Meme-Coded Signals', description: 'Visual symbols (Pepe variants, OK hand sign, sun wheel) carry ideological meaning legible to in-group members while appearing innocuous to outsiders.' },
      { label: 'Platform-Specific Slang', description: 'Each platform\'s ecosystem generates unique argot that migrates and evolves — chan boards → Telegram → mainstream platforms with modified terminology.' },
      { label: 'Victimhood Vocabulary', description: 'Terms like "replacement," "great reset," and "demographic change" encode specific ideological claims in apparently neutral descriptive language.' },
    ],
    keyIndicators: [
      'Combination of codes (numeric + visual + textual)',
      'Rapid adoption of new terminology after platform crackdowns',
      'Migration patterns across platforms correlated with code changes',
      'Context-dependent meaning (same term, different community, different meaning)',
    ],
    relatedEntries: ['Symbol Index', 'Meme Mutation Studies', 'Platform Watch'],
    sources: [
      'Anti-Defamation League — Hate Symbols Database',
      'Global Project Against Hate and Extremism (GPAHE)',
      'Moonshot CVE — Coded Language Research',
      'Data & Society — Media Manipulation Casebook',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'meme-mutation',
    title: 'Meme Mutation Studies',
    type: 'Cultural Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically contextualized — no original extremist content displayed',
    summary:
      'Documentation of how extremist memes originate, mutate, migrate across platforms, and normalize rhetoric. Includes case studies of specific meme families and their radicalization pipeline functions. Covers the irony-to-ideology transition and aesthetic normalization.',
    preventionRelevance:
      'Platform policy, content moderation AI training, counter-narrative design, public education on radicalization aesthetics.',
    patternsObserved: [
      { label: 'Joke-to-Ideology Transition (Irony Poisoning)', description: 'Content enters through irony — presented as "just joking" — and gradually shifts toward sincere ideological expression. The ironic frame provides plausible deniability and lowers audience resistance.' },
      { label: 'Outsider-to-Insider Language Migration', description: 'Mainstream adoption of in-group terminology accelerates normalization. Terms move from fringe to mainstream faster than their ideological freight is recognized.' },
      { label: 'Meme-to-Manifesto Pipeline', description: 'Documented cases where individuals moved from meme consumption → ironic community participation → sincere radicalization → operational planning. Meme humor functioned as ideology onboarding.' },
      { label: 'Aesthetic Normalization', description: 'Extremist visual styles (retro aesthetics, specific color palettes, Nordic imagery) migrate into mainstream design, gradually desensitizing audiences to associated ideology.' },
      { label: 'Platform Cascade Dynamics', description: 'Content originates on low-moderation platforms, is packaged for mainstream distribution, achieves viral spread, and returns to originating platforms as proof of influence.' },
    ],
    keyIndicators: [
      'Humor framing on content with clear ideological payload',
      'Cross-platform mutation that strips context while retaining message',
      'Aesthetic mimicry of mainstream youth culture',
      'Velocity of meme adoption correlating with radicalization events',
    ],
    relatedEntries: ['Internet Culture', 'Chan Culture & Alt-Right Pipelines', 'Blackpill Ideology'],
    sources: [
      'Whitney Phillips — This Is Why We Can\'t Have Nice Things (2015)',
      'Ryan Milner — The World Made Meme (2016)',
      'Data & Society — Media Manipulation and Disinformation Online (2017)',
      'GNET — Meme Warfare Studies',
    ],
    lastReviewed: 'February 2025',
  },
  {
    id: 'radicalization-pathways',
    title: 'Radicalization Pathways',
    type: 'Case Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Victim-centered, composite case analysis — no perpetrator glorification',
    summary:
      'Composite case analysis of documented radicalization trajectories drawn from court records, academic research, and law enforcement reports. Covers online-to-offline pipelines, grievance escalation patterns, and documented intervention points. No individual perpetrators are glorified.',
    preventionRelevance:
      'Prevention program design, early intervention identification, school and community awareness, family and community bystander guidance.',
    patternsObserved: [
      { label: 'Grievance Activation', description: 'Radicalization typically begins with a genuine grievance (social isolation, employment failure, relationship breakdown, perceived discrimination) that is then ideologically interpreted.' },
      { label: 'Community Search', description: 'Individuals seek community around grievances; extremist communities provide belonging, validation, and explanatory frameworks unavailable in mainstream social environments.' },
      { label: 'Ideological Narrowing', description: 'Over time, information consumption narrows — mainstream sources are dismissed, community-approved sources monopolize information intake, and ideological framework becomes self-reinforcing.' },
      { label: 'Target Construction', description: 'Ideological framework identifies a target — racial, gender, religious, political — as responsible for personal and civilizational grievances.' },
      { label: 'Operational Fantasy Development', description: 'Violent scenarios are entertained, discussed, and planned in community contexts; operational thinking becomes normalized before any action.' },
      { label: 'Leakage', description: 'Pre-violence, individuals consistently exhibit warning signs: statements of intent, community farewell behaviors, acquisition of materials, surveillance of targets. These leakage signals are the primary intervention window.' },
    ],
    keyIndicators: [
      'Social withdrawal combined with increased online community engagement',
      'Adoption of in-group language and symbols',
      'Expressions of hopelessness combined with fatalism about the future',
      'Explicit discussion of violent scenarios (online or in person)',
      'Material acquisition patterns inconsistent with stated interests',
      'Farewell behaviors: giving away possessions, closing accounts',
    ],
    relatedEntries: ['Incel Ideology', 'Accelerationism', 'Propaganda Pattern Analysis'],
    sources: [
      'Horgan, J. — The Psychology of Terrorism (2005, 2014)',
      'McCauley & Moskalenko — Two Pyramids Model of Radicalization (2017)',
      'FBI — Making Prevention a Reality (2018)',
      'START — Profiles of Individual Radicalization in the United States (PIRUS)',
      'The Violence Project — Mass Shooter Database',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'historical-source',
    title: 'Historical Source Context',
    type: 'Archival Analysis',
    sensitivityLevel: 'LOW',
    redactionStatus: 'Historically framed — no operational content',
    summary:
      'Contextual analysis of historical extremist texts, movements, and rhetoric that form the intellectual lineage of contemporary violent ideologies. Covers fascism, eugenics movements, Cold War extremism, and their contemporary reactivations. Provides genealogical context for understanding modern ideology without reproducing source content.',
    preventionRelevance:
      'Educational context, ideological genealogy research, counter-narrative development, policy analysis.',
    patternsObserved: [
      { label: 'Ideological Continuity Across Eras', description: 'Contemporary extremist movements consistently reactivate historical frameworks — eugenics language, fascist aesthetics, Cold War anti-communist rhetoric — with surface-level modifications for contemporary contexts.' },
      { label: 'Historical Revisionism as Recruitment', description: '"Hidden history" narratives claiming suppression of true accounts function as recruitment tools, positioning new adherents as enlightened truth-seekers.' },
      { label: 'Laundering Through Academic Framing', description: 'Extremist ideologies present themselves as scholarly research — using academic citation formats, institutional-sounding organization names, and pseudo-empirical methodology.' },
      { label: 'Transnational Ideological Transfer', description: 'Extremist intellectual frameworks cross national boundaries — American white nationalism drew from European neo-fascism; European Identitarianism drew from American paleoconservatism.' },
    ],
    keyIndicators: [
      'Citation of discredited early-20th century race science',
      'Nostalgic framing of pre-Civil Rights or pre-WWII periods',
      'Appropriation of academic language without peer-reviewed support',
      'Transnational network connections to historical movements',
    ],
    relatedEntries: ['White Nationalist Movements', 'Neo-Fascism', 'Great Replacement Theory'],
    sources: [
      'Paxton, R. — The Anatomy of Fascism (2004)',
      'Umberto Eco — Ur-Fascism (1995)',
      'Kathleen Belew — Bring the War Home: The White Power Movement (2018)',
      'George Hawley — Making Sense of the Alt-Right (2017)',
    ],
    lastReviewed: 'January 2025',
  },
  {
    id: 'copycat-signaling',
    title: 'Copycat Contagion & Fame-Seeking Signals',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically framed — no operational details, no perpetrator glorification',
    summary:
      'Documentation of the documented contagion effect in mass casualty incidents, including explicit copycat signaling in perpetrator writings and communications. Covers fame-seeking motivation, media exposure mechanisms, and evidence-based media guidelines developed to interrupt contagion pathways. No perpetrator names, images, or body count rankings are presented.',
    preventionRelevance:
      'Media guidelines, platform content policy, researcher and journalist briefing, prevention program design.',
    patternsObserved: [
      { label: 'Explicit Predecessor Citation', description: 'Documented cases where perpetrators directly named and praised prior attackers in writings, manifestos, and communications. Citation frequency and specificity are tracked as radicalization indicators.' },
      { label: 'Body Count Awareness', description: 'Perpetrators demonstrate awareness of prior incident kill counts and frame their planning in comparative terms — evidence of fame-seeking and competitive motivation.' },
      { label: 'Style Mimicry', description: 'Manifesto format, visual presentation, timing, location type, and method selection show deliberate mimicry of prior incidents — indicating direct copycat motivation.' },
      { label: 'Contagion Timing Patterns', description: 'Statistical research documents elevated incident probability in weeks following high-profile attacks — consistent with social contagion mechanics documented in suicide research literature.' },
      { label: 'Online Fame-Seeking Communities', description: 'Forums and channels that discuss perpetrators admiringly function as contagion accelerators, providing social reward for planning and violent intent signals.' },
    ],
    keyIndicators: [
      'Explicit reference to prior perpetrators by name or body count',
      'Comparative framing ("more than," "bigger than," "remembered like")',
      'Expressed desire for media coverage or notoriety',
      'Participation in communities that idolize prior perpetrators',
      'Timeline references tied to anniversaries of prior attacks',
    ],
    relatedEntries: ['Manifesto Analysis', 'Incel Ideology', 'Grievance Violence'],
    sources: [
      'Sherry Towers et al. — Contagion in Mass Killings and School Shootings (PLOS ONE, 2015)',
      'Jennifer Johnston & Andrew Joy — Copycat Effects of Mass Shootings (American Psychological Association, 2016)',
      'Everytown Research — Analysis of School Shootings (2013–2023)',
      'Reporting on Violence — No Notoriety Campaign Research',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'enemy-construction',
    title: 'Enemy Construction Rhetoric',
    type: 'Pattern Database',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically contextualized — no original extremist content reproduced',
    summary:
      'Analysis of how extremist ideologies systematically construct "the enemy" — a defined out-group against whom violence is framed as justified, necessary, or defensive. Covers rhetorical techniques, target construction across ideological categories, and escalation from abstract enemy identification to operational violence.',
    preventionRelevance:
      'Threat assessment, counter-narrative design, radicalization stage identification, content moderation.',
    patternsObserved: [
      { label: 'Collectivization of Blame', description: 'Individual grievances are re-attributed to a collective enemy — a racial, religious, gender, or political group. Personal failure is externalized and transformed into group threat.' },
      { label: 'Existential Threat Framing', description: 'The constructed enemy is portrayed as an existential threat to the in-group\'s survival, culture, or identity — justifying otherwise-prohibited defensive violence.' },
      { label: 'Contamination Metaphors', description: 'Enemy groups are described using contamination, infestation, or disease language — a documented precursor to collective violence in genocide and mass casualty research.' },
      { label: 'Historical Grievance Activation', description: 'Historical events — real or fabricated — are mobilized as evidence of the enemy\'s ongoing threat, creating urgency and justification for preemptive action.' },
      { label: 'Sympathizer Expansion', description: 'The enemy category expands to include perceived collaborators, sympathizers, and bystanders — progressively widening the legitimate target pool.' },
    ],
    keyIndicators: [
      'Consistent use of collective nouns for out-group members',
      'Contamination and infestation vocabulary',
      'Historical grievance narratives presented as ongoing threats',
      'Expanding definitions of who qualifies as "the enemy"',
      'Binary framing — no neutral or innocent parties',
    ],
    relatedEntries: ['Dehumanization Language', 'Replacement Narratives', 'Propaganda Pattern Analysis'],
    sources: [
      'Gregory Stanton — The Ten Stages of Genocide (Genocide Watch, 1996)',
      'Jacques Semelin — Purify and Destroy: The Political Uses of Massacre and Genocide (2007)',
      'START — Radicalization Puzzle: A Theoretical Synthesis (McCauley & Moskalenko, 2008)',
      'GNET — Enemy Construction in Online Extremism Research Series',
    ],
    lastReviewed: 'February 2025',
  },
  {
    id: 'dehumanization-language',
    title: 'Dehumanization Language Patterns',
    type: 'Reference Database',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically annotated — no instructional or glorifying context',
    summary:
      'Systematic documentation of dehumanization language patterns across extremist ecosystems — white nationalist, incel, jihadist, and anti-government. Includes animal metaphors, pest and vermin language, disease framing, and sub-person categories. Dehumanization is documented as a necessary cognitive precondition for mass casualty violence in genocide studies and radicalization research.',
    preventionRelevance:
      'Content moderation, hate crime investigation, radicalization stage assessment, counter-messaging design.',
    patternsObserved: [
      { label: 'Animal and Vermin Metaphors', description: 'Target groups described as rats, cockroaches, parasites, or invasive species — removing moral constraints on violence by denying human status.' },
      { label: 'Disease and Contamination Framing', description: 'Out-groups described as infections, viruses, or contamination of a healthy social body — justifying elimination as a hygiene measure.' },
      { label: 'Sub-Person Categories', description: 'Taxonomic terms that remove specific groups from full human status: "sub-human," "NPC" (non-player character), "femoid," "normie" — each denoting reduced moral standing.' },
      { label: 'Mass Production Language', description: 'Victims referred to as quantities, statistics, or fungible units rather than individuals — reducing psychological barriers to targeting.' },
      { label: 'Reciprocal Dehumanization Risk', description: 'Counter-extremism and law enforcement communities sometimes adopt dehumanization language toward targeted groups — a documented risk to intervention program integrity.' },
    ],
    keyIndicators: [
      'Consistent use of non-human descriptors for out-group members',
      'Taxonomic categories that define groups as sub-human',
      'Medical or hygiene vocabulary applied to social groups',
      'Numerical or statistical framing of people as quantities',
    ],
    relatedEntries: ['Enemy Construction', 'Propaganda Pattern Analysis', 'Manifesto Analysis'],
    sources: [
      'David Livingstone Smith — Less Than Human: Why We Demean, Enslave, and Exterminate Others (2011)',
      'Nick Haslam — Dehumanization: An Integrative Review (Personality and Social Psychology Review, 2006)',
      'Genocide Watch — Warning Signs of Genocide',
      'ADL — Glossary of Extremist Terms and Concepts',
    ],
    lastReviewed: 'April 2025',
  },
  {
    id: 'replacement-narratives',
    title: 'Replacement & Displacement Narratives',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically framed — no original propaganda hosted',
    summary:
      'Analysis of "Great Replacement" theory and its variants across white nationalist, nationalist-populist, and online radicalization ecosystems. Covers the theory\'s origins, academic framing versus extremist weaponization, and its documented appearance in multiple mass casualty perpetrator manifestos. Also covers analogous displacement anxiety narratives in incel, eco-extremist, and anti-Muslim radicalization contexts.',
    preventionRelevance:
      'Radicalization pathway identification, manifesto warning sign analysis, content moderation, counter-narrative design.',
    patternsObserved: [
      { label: 'Demographic Threat Framing', description: 'Immigration, birth rate differentials, and demographic change are framed as deliberate "replacement" of a target population — converting statistical trends into intentional conspiracies.' },
      { label: 'Elite Conspiracy Layer', description: 'A coordinating elite — variously Jewish globalists, liberal elites, or "the establishment" — is identified as orchestrating replacement. The conspiracy layer elevates threat urgency and personalizes the enemy.' },
      { label: 'Reproductive Violence Framing', description: 'Interracial relationships, immigration, and fertility policy are framed as weapons against the in-group — making reproductive choices a site of violent political conflict.' },
      { label: 'Accelerationist Integration', description: 'Replacement narratives integrate with accelerationist ideology: "replacement" is presented as progressing too fast to reverse through political means, justifying violence to "wake up" the in-group.' },
      { label: 'Cross-Ideology Analogs', description: 'Structurally equivalent displacement narratives appear in incel ideology (women "displaced" by hypergamy), eco-extremism (humans "displacing" nature), and religious extremism (secular society "displacing" faith).' },
    ],
    keyIndicators: [
      'Explicit use of "replacement," "great replacement," or "demographic replacement" language',
      'Elite conspiracy accusations linked to demographic change',
      'Urgency framing — "running out of time" or "too late to stop through normal means"',
      'Statistical demographic data presented as evidence of attack',
      'Reproductive choices framed as political violence',
    ],
    relatedEntries: ['Manifesto Analysis', 'Accelerationist Rhetoric', 'Great Replacement Theory'],
    sources: [
      'J.M. Berger — Extremism (MIT Press, 2018)',
      'ADL — The Great Replacement: An Explainer (2022)',
      'RAND Corporation — Understanding and Countering Replacement Conspiracy Theories (2023)',
      'J. Ebner — Going Dark: The Secret Social Lives of Extremists (2020)',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'apocalyptic-framing',
    title: 'Apocalyptic & End-Times Framing',
    type: 'Analytical Summary',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically contextualized — no scripture weaponization reproduced',
    summary:
      'Documentation of apocalyptic and end-times framing across extremist ideologies — including jihadist, Christian nationalist, accelerationist, and eco-extremist contexts. Apocalyptic framing serves a specific rhetorical function: by establishing an imminent civilizational crisis, it suspends normal moral constraints and authorizes otherwise-prohibited violence as necessary emergency action.',
    preventionRelevance:
      'Radicalization stage assessment, threat evaluation, counter-narrative theology and ideology, deradicalization program design.',
    patternsObserved: [
      { label: 'Civilizational Crisis Framing', description: 'The present moment is presented as uniquely decisive — a "last chance" before irreversible civilizational collapse. This framing creates urgency that overrides deliberation and moral constraint.' },
      { label: 'Violence as Sacred Duty', description: 'In religious extremist contexts, apocalyptic violence is framed as spiritually mandated — the perpetrator acts as an agent of divine will rather than a moral agent.' },
      { label: 'Survivalism and Preparation', description: 'Apocalyptic belief leads to preparation for civilizational collapse — stockpiling, compound formation, and paramilitary training that directly enables violence.' },
      { label: 'Accelerationist Apocalypse', description: 'Secular accelerationism borrows apocalyptic structure: collapse is inevitable and desirable; violence accelerates the timeline to a post-collapse rebirth of the idealized in-group.' },
      { label: 'Martyrdom Amplification', description: 'Apocalyptic framing elevates personal sacrifice — dying for the cause in the end-times carries cosmic rather than merely political significance, reducing self-preservation barriers.' },
    ],
    keyIndicators: [
      'Civilizational collapse as imminent and inevitable',
      'The actor framed as uniquely positioned to intervene',
      'Religious or quasi-religious duty language',
      'Preparation activities framed as eschatological readiness',
      'Martyrdom framing — death in action as transcendent reward',
    ],
    relatedEntries: ['Accelerationist Rhetoric', 'Jihadist Extremism', 'Christian Nationalist Extremism'],
    sources: [
      'Kathleen Blee — Understanding Racist Activism (2017)',
      'Will McCants — The ISIS Apocalypse (2015)',
      'J.M. Berger — The Alt-Right Twitter Census (GW PERIL, 2018)',
      'Robert Lifton — Destroying the World to Save It (1999)',
    ],
    lastReviewed: 'February 2025',
  },
  {
    id: 'accelerationist-rhetoric',
    title: 'Accelerationist Rhetoric & Taxonomy',
    type: 'Pattern Database',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically framed — no tactical content, no cell structure documentation',
    summary:
      'Systematic analysis of accelerationist ideology across its documented variants: neo-Nazi accelerationism (siege culture), jihadist accelerationism, eco-accelerationism, and generic systemic collapse advocacy. Covers the foundational rhetorical structure, key texts, online community hubs, and documented operational incidents. Accelerationism occupies a distinct threat position because it explicitly advocates for violent acts designed to destabilize rather than achieve specific political ends.',
    preventionRelevance:
      'Threat assessment (distinct from conventional political extremism), platform policy, law enforcement identification, counter-narrative design.',
    patternsObserved: [
      { label: 'System Irredeemability', description: '"The system cannot be fixed" is the foundational premise — distinguishing accelerationists from reformist extremists. Political participation is explicitly rejected as futile or counterproductive.' },
      { label: 'Violence as Signal', description: 'Attacks are framed not as ends in themselves but as communications — designed to provoke repression, expose system fragility, or "wake up" the in-group.' },
      { label: 'Leaderless Resistance Model', description: 'Accelerationist communities explicitly advocate for decentralized, lone-actor violence — reducing interdiction surface area and maximizing operational security.' },
      { label: 'Collapse as Prerequisite', description: 'The desired post-collapse world cannot be built without first destroying the present system — violence is reframed as construction rather than destruction.' },
      { label: 'Valorization of Prior Actors', description: 'High-casualty perpetrators are celebrated as accelerationist "saints" — creating a documented inspiration and copycat pipeline.' },
    ],
    keyIndicators: [
      'Explicit rejection of political participation as futile',
      'Framing of attacks as signals or communications rather than ends',
      'Celebration of named prior perpetrators as models',
      'Collapse or civil war as desired near-term outcome',
      'Leaderless resistance or lone-wolf idealization',
    ],
    relatedEntries: ['Manifesto Analysis', 'Copycat Contagion', 'Neo-Nazi Movements'],
    sources: [
      'J.M. Berger — The Strategy of Violent White Supremacy Is Evolving (The Atlantic, 2019)',
      'RAND — Understanding and Countering Accelerationism (2021)',
      'GW PERIL — Accelerationism: A Study in Violent Extremist Rhetoric (2020)',
      'START — Siege Culture and the Rise of Neo-Nazi Accelerationism (2021)',
    ],
    lastReviewed: 'April 2025',
  },
  {
    id: 'irony-poisoning',
    title: 'Irony Poisoning & Plausible Deniability Mechanics',
    type: 'Cultural Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically contextualized — no original extremist content displayed',
    summary:
      'Analysis of how irony and humor function as ideological delivery systems in online extremist spaces. "Irony poisoning" describes the process by which sincere extremist ideology is transmitted under a humor frame that provides plausible deniability, lowers audience resistance, and evades platform moderation. Covers the documented progression from ironic to sincere radicalization and the exploitation of ambiguity as a structural feature of online extremism.',
    preventionRelevance:
      'Content moderation design, counter-extremism researcher training, platform policy, youth digital literacy education.',
    patternsObserved: [
      { label: '"Just Joking" Shield', description: 'Extremist content is packaged as humor, enabling creators to claim ironic intent when challenged. The joke format provides plausible deniability while still delivering the ideological payload to receptive audiences.' },
      { label: 'Selective Sincerety Signals', description: 'In-group members learn to read sincerety signals invisible to outsiders — distinguishing sincere ideological content from performative irony through contextual codes.' },
      { label: 'Normalization Gradient', description: 'Repeated exposure to ironic extremism gradually normalizes the ideological content — the humor frame functions as an anesthetic for ideological resistance.' },
      { label: 'Platform Evasion by Design', description: 'Ironic framing is deliberately used to evade automated content moderation — classifiers trained on sincere extremist content fail on humoristically-framed equivalents.' },
      { label: 'Recruitment Funnel Function', description: 'Ironic entry-point content attracts a broad audience; those who respond positively are progressively exposed to more sincere ideological material through algorithmic recommendation and community invitation.' },
    ],
    keyIndicators: [
      'Extremist content consistently framed as "satire" or "humor" by creator',
      'Community vocabulary distinguishing in-group from outsider audience',
      'Escalation from ironic to sincere ideological content over time',
      'Defensive "just joking" responses to specific challenges',
      'Humor communities on platforms where extremist content is permitted',
    ],
    relatedEntries: ['Meme Mutation Studies', 'Platform Migration', 'Recruitment Hooks'],
    sources: [
      'Whitney Phillips — This Is Why We Can\'t Have Nice Things (MIT Press, 2015)',
      'Kaitlyn Tiffany — The Irony of the Online Joke (The Atlantic, 2019)',
      'Data & Society — Media Manipulation and Disinformation Online (2017)',
      'GNET — The Humor-to-Hate Pipeline (2021)',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'platform-migration',
    title: 'Platform Migration Patterns',
    type: 'Pattern Database',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Platform names and deplatforming events documented — no current server links',
    summary:
      'Documentation of how extremist communities migrate across platforms in response to deplatforming events, policy changes, and law enforcement operations. Covers the documented progression from mainstream platforms to fringe platforms to encrypted messaging, the effects of deplatforming on radicalization, and the architectural features of platforms that function as extremist hubs.',
    preventionRelevance:
      'Platform policy design, law enforcement monitoring, deplatforming impact assessment, research methodology.',
    patternsObserved: [
      { label: 'Deplatforming Cascade', description: 'Content removal from major platforms triggers migration to alternatives — each migration step typically moves communities to lower-moderation, higher-radicalization environments.' },
      { label: 'Hub-and-Spoke Architecture', description: 'Extremist ecosystems develop hub-and-spoke structures: mainstream platforms for recruitment and exposure, private platforms for community maintenance, encrypted channels for operational planning.' },
      { label: 'Vocabulary Evolution on Migration', description: 'Communities adapt language when migrating to evade moderation on new platforms — coded vocabulary develops rapidly, documented in moderation research.' },
      { label: 'Deplatforming Hagiography', description: 'Deplatforming events are framed as evidence of censorship and persecution — often strengthening in-group identity and accelerating radicalization of existing members.' },
      { label: 'Operational-Tactical Separation', description: 'Mature extremist ecosystems deliberately separate public presence (recruitment, propaganda) from operational planning (encrypted, invitation-only channels) — complicating interdiction.' },
    ],
    keyIndicators: [
      'Community references to prior platforms and deplatforming events',
      'Invitation-based access to higher-tier communication channels',
      'Language rapidly evolving around deplatforming periods',
      'Simultaneous presence on mainstream and fringe platforms',
      'Encrypted channel recruitment from public platform activity',
    ],
    relatedEntries: ['Platform Watch', 'Meme Mutation Studies', 'Recruitment Hooks'],
    sources: [
      'J.M. Berger & Jonathon Morgan — The ISIS Twitter Census (Brookings, 2015)',
      'Robert Gorwa et al. — Unpacking the Social Media Bot (Policy & Internet, 2020)',
      'Institute for Strategic Dialogue — Platform Migration After Deplatforming (2021)',
      'George Washington PERIL — Far-Right Platform Migration Patterns (2022)',
    ],
    lastReviewed: 'April 2025',
  },
  {
    id: 'recruitment-hooks',
    title: 'Recruitment Hooks & Onboarding Sequences',
    type: 'Pattern Database',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically documented — no active recruitment scripts or channel links',
    summary:
      'Analysis of documented recruitment entry points, messaging hooks, and progressive onboarding sequences used across extremist ideologies. Covers white nationalist, jihadist, incel, and militia recruitment patterns. Documents how recruitment exploits documented psychological vulnerabilities — social isolation, identity uncertainty, grievance, and seeking for belonging — as distinct from targeting ideologically predisposed individuals.',
    preventionRelevance:
      'Prevention program design, youth intervention, platform policy, counter-narrative strategy, parent and educator awareness.',
    patternsObserved: [
      { label: 'Belonging Before Ideology', description: 'Effective recruitment leads with community, friendship, and belonging — ideology is introduced progressively after emotional investment in the group has been established.' },
      { label: 'Grievance Validation', description: 'Initial contact validates and amplifies pre-existing grievances — economic anxiety, romantic rejection, social marginalization — without initially introducing ideology.' },
      { label: 'Gateway Content Strategy', description: 'Entry-level content appears ideologically neutral or mainstream — fitness culture, gaming, conspiracy discussion, or political humor — with extremist content introduced through algorithmic recommendation or invitation.' },
      { label: 'Identity Offer', description: 'Recruitment offers a clear in-group identity with defined heroic narrative — the recruit transitions from confused outsider to knowing warrior, warrior-monk, or soldier.' },
      { label: 'Progressive Commitment Extraction', description: 'Small initial commitments are incrementally escalated — sharing content, attending meetings, donating, actively recruiting — building psychological investment and social dependency.' },
    ],
    keyIndicators: [
      'Gateway content creation with no visible ideological markers',
      'Community language that invites rather than preaches',
      'Explicit validation of target demographic grievances',
      'Progressive access structure — content deepens with engagement',
      'Cross-platform coordination between entry-level and radicalized spaces',
    ],
    relatedEntries: ['Platform Migration', 'Youth Radicalization', 'Irony Poisoning'],
    sources: [
      'Kathleen Blee — Inside Organized Racism: Women in the Hate Movement (2002)',
      'Arie Kruglanski et al. — The Three Pillars of Radicalization (Oxford, 2019)',
      'Moonshot CVE — Online Recruitment Patterns in Extremist Spaces (2020)',
      'RAND — Understanding Online Radicalization and Recruitment (2022)',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'youth-radicalization',
    title: 'Youth Radicalization in Extremist Communities',
    type: 'Case Analysis',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Prevention-framed — no specific communities named as active recruitment sites',
    summary:
      'Analysis of documented radicalization pathways specific to youth (under 25) in online extremist ecosystems. Covers gaming communities, Discord servers, YouTube recommendation algorithms, and peer-to-peer recruitment. Documents the specific developmental vulnerabilities of adolescence that extremist recruiting deliberately exploits — identity formation, belonging need, status anxiety — and the intervention windows available to parents, educators, and platforms.',
    preventionRelevance:
      'School and parent intervention design, platform policy for minor users, educator awareness, early intervention program development.',
    patternsObserved: [
      { label: 'Gaming Community Entry Points', description: 'Online gaming platforms and adjacent Discord communities are documented as entry points — the combination of anonymous communication, competitive culture, and existing social bonds accelerates ideological exposure.' },
      { label: 'Algorithm-Assisted Escalation', description: 'Recommendation algorithms on video platforms escalate content from mainstream politics to fringe to extremist — documented through audit studies and user journey analysis.' },
      { label: 'Adolescent Identity Exploitation', description: 'Extremist recruitment targets the adolescent developmental task of identity formation — offering a clear, heroic identity that fills the uncertainty of the developmental period.' },
      { label: 'Peer-to-Peer Youth Recruitment', description: 'Peer recruitment is more effective than adult-to-youth recruitment — extremist communities deliberately use young members to recruit from their own social networks.' },
      { label: 'School Attack Inspiration Pattern', description: 'The majority of school attackers in recent U.S. cases were minors — several documented cases show radicalization through online extremist content within 12 months of an attack.' },
    ],
    keyIndicators: [
      'Withdrawal from previous social relationships and interests',
      'New online community engagement with unknown contacts',
      'Language shift toward in-group vocabulary',
      'Expressed grievances re-framed through ideological lens',
      'Interest in weapons, extremist history, or perpetrator content',
    ],
    relatedEntries: ['Recruitment Hooks', 'Platform Migration', 'School Safety Research'],
    sources: [
      'J.M. Berger — Extremism (MIT Press Essential Knowledge, 2018)',
      'FBI — Making Prevention a Reality: Identifying, Assessing, and Managing the Threat (2018)',
      'ADL — Online Hate and Harassment: The American Experience (2021)',
      'Moonshot CVE — Youth Radicalization Prevention Report (2022)',
    ],
    lastReviewed: 'April 2025',
  },
  {
    id: 'incel-rhetoric',
    title: 'Incel Rhetoric & Violent Misogynistic Extremism',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically framed — no graphic content, no forum aggregation',
    summary:
      'Systematic analysis of incel ("involuntary celibate") ideology and its documented violent expressions. Covers the blackpill philosophical framework, hierarchical biological determinism, violent misogynistic rhetoric, the "going ER" operational signaling vocabulary, and its documented connections to multiple mass casualty incidents since 2014. Distinct from general misogyny — incel ideology constitutes a structured belief system with a specific violence-justification framework.',
    preventionRelevance:
      'Threat assessment, warning sign identification, prevention program design, platform content policy.',
    patternsObserved: [
      { label: 'Blackpill Framework', description: 'Hierarchical biological determinism — physical appearance determines social and romantic outcomes irreversibly. "Looksmaxing," "looksmaxxing," and similar practices are responses; the "blackpill" is acceptance of irreversible status.' },
      { label: '"Going ER" Signaling', description: '"Going ER" references the 2014 Isla Vista perpetrator. Its use in incel spaces signals intent to commit mass violence — the clearest documented operational warning indicator in incel vocabulary.' },
      { label: 'Female Dehumanization Vocabulary', description: 'Women are systematically dehumanized through a taxonomy of diminishing terms that deny autonomous subjecthood and reframe them as status objects — a documented precondition for violence.' },
      { label: 'Perpetrator Veneration', description: 'Documented mass casualty perpetrators who articulated incel ideology are venerated in incel communities — creating a fame-seeking and copycat pipeline.' },
      { label: 'Violence as Justice Framing', description: 'Mass violence against women or men perceived as "Chads" is framed as legitimate retribution — transforming grievance into entitlement and entitlement into violence-justification.' },
    ],
    keyIndicators: [
      '"Going ER" or equivalent signaling in communications',
      'Veneration of named prior perpetrators in incel-adjacent contexts',
      'Escalating dehumanization vocabulary targeting women',
      'Expressed entitlement to sexual access as rights claim',
      'Combination of blackpill acceptance with violent retribution framing',
    ],
    relatedEntries: ['Manifesto Analysis', 'Copycat Contagion', 'Grievance Violence'],
    sources: [
      'Moonshot CVE — Understanding the Incel Community Online (2020)',
      'Mia Bloom & Sophia Moskalenko — Pastels and Pedophiles: Inside the Mind of QAnon (2021)',
      'START — Incels and Radicalization Toward Violence (2021)',
      'DHS — Domestic Violent Extremism: Incel-Related Violence (2021)',
    ],
    lastReviewed: 'April 2025',
  },
  {
    id: 'anti-muslim-rhetoric',
    title: 'Anti-Muslim Radicalization Rhetoric',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically framed — no propaganda reproduced',
    summary:
      'Analysis of anti-Muslim radicalization rhetoric across far-right, white nationalist, and nationalist-populist ecosystems. Covers the specific rhetorical structures — Great Replacement integration, "civilization war" framing, sharia panic narratives, and demographic threat claims — as well as documented connections to violence. Distinct from legitimate criticism of specific religious practices; covers ideology that dehumanizes Muslims as a collective and frames violence as defensive.',
    preventionRelevance:
      'Hate crime investigation, threat assessment, community protection, counter-narrative design, law enforcement awareness.',
    patternsObserved: [
      { label: 'Civilizational War Framing', description: 'Islam framed as an inherently political-military ideology incompatible with Western society — reframing all Muslims as enemy combatants regardless of individual belief or practice.' },
      { label: 'Sharia Panic Narrative', description: 'Imminent sharia law imposition framed as a threat requiring preemptive resistance — a factually unsupported claim that functions as radicalization accelerant.' },
      { label: 'Demographic Threat Integration', description: 'Muslim immigration framed through Great Replacement lens — Muslim communities presented as a deliberate replacement strategy rather than refugee or economic migration.' },
      { label: 'Violence Justification Framing', description: 'Anti-Muslim violence framed as defensive — "they would do the same to us" reasoning that converts attackers into defenders.' },
      { label: 'Targeting of Religious Sites', description: 'Documented anti-Muslim attacks disproportionately target mosques and Islamic centers — religious sites function as symbolic targets for civilizational threat rhetoric.' },
    ],
    keyIndicators: [
      'Civilizational or demographic threat language applied to Muslim communities',
      'Sharia imposition as imminent claim without factual basis',
      'Mosque and Islamic center as target in rhetoric or planning',
      'Anti-Muslim language combined with Great Replacement or accelerationist content',
      'Veneration of documented anti-Muslim attackers',
    ],
    relatedEntries: ['Great Replacement Theory', 'White Nationalist Movements', 'Replacement Narratives'],
    sources: [
      'ACLU — Islamophobia in the United States: Documentation and Analysis (2022)',
      'Bridge Initiative — Islamophobia Report (Georgetown, annual)',
      'ADL — Anti-Muslim Bias: Overview and Research (2023)',
      'START — Documenting Anti-Muslim Hate Crime Trends (2022)',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'antisemitic-conspiracy',
    title: 'Antisemitic Conspiracy Framing',
    type: 'Reference Database',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically annotated — no original propaganda hosted',
    summary:
      'Documentation of antisemitic conspiracy theory frameworks across far-right, white nationalist, Islamist, and online fringe ecosystems. Covers the foundational "Jewish world domination" conspiracy structure, its modern mutations (globalist framing, QAnon integration, George Soros conspiracy variants), and documented connections to mass casualty violence. Antisemitism\'s documented role as the "master conspiracy theory" — the explanatory framework that unifies other grievances — makes it central to cross-ideology threat assessment.',
    preventionRelevance:
      'Threat assessment, hate crime investigation, platform content policy, community protection, law enforcement awareness.',
    patternsObserved: [
      { label: 'Elite Control Conspiracy', description: 'Jewish individuals or groups portrayed as covertly controlling governments, media, finance, and culture — the "Zionist Occupation Government" (ZOG) and "globalist" framings are contemporary variants.' },
      { label: 'Replacement Orchestration', description: 'Jewish elite credited with orchestrating demographic replacement of white populations — the antisemitic layer of Great Replacement theory that appears in multiple attacker manifestos.' },
      { label: 'Historical Revisionism Integration', description: 'Holocaust denial functions as a radicalization gateway — if the Holocaust didn\'t happen, Jews fabricated it, proving their control of narrative and eliminating the primary moral counterargument to antisemitic violence.' },
      { label: 'QAnon Convergence', description: 'QAnon mythology maps onto classical antisemitic blood libel conspiracy structures — "elite cabal harvesting children" parallels historical antisemitic conspiracy accusations.' },
      { label: 'Cross-Ideological Persistence', description: 'Antisemitism appears across ideologically disparate extremist movements — far-right, far-left, and Islamist extremism all contain antisemitic conspiracy variants, requiring cross-ideology monitoring.' },
    ],
    keyIndicators: [
      'Jewish individuals named as orchestrating cultural or political change',
      'Globalist framing as antisemitic code in political speech',
      'Holocaust denial or minimization combined with political grievance',
      'QAnon content with blood libel parallels',
      'Veneration of documented antisemitic perpetrators',
    ],
    relatedEntries: ['Replacement Narratives', 'Manifesto Analysis', 'White Nationalist Movements'],
    sources: [
      'ADL — Antisemitism in the United States: Annual Report (2023)',
      'USHMM — Antisemitism: A Historical Overview',
      'Deborah Lipstadt — Antisemitism Here and Now (2019)',
      'RAND — Understanding QAnon\'s Connection to Antisemitism (2021)',
    ],
    lastReviewed: 'April 2025',
  },
  {
    id: 'nihilistic-violence',
    title: 'Nihilistic Violence Framing & Anti-Procreation Extremism',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Analytically framed — no manifestos hosted, no tactical content',
    summary:
      'Documentation of nihilistic and anti-procreation extremism as a distinct radicalization pathway. Covers philosophical antinatalism, promortalism, efilism, and their documented extremist expressions, including the 2025 Palm Springs fertility clinic bombing. Distinct from mainstream antinatalism as a philosophical position — focuses on the subset of these communities where nihilistic ideology is combined with violent grievance and operational intent. A newly recognized threat category in federal domestic terrorism frameworks.',
    preventionRelevance:
      'Threat assessment (newly recognized threat vector), platform monitoring, reproductive healthcare facility security, federal terrorism taxonomy.',
    patternsObserved: [
      { label: 'Philosophical Antinatalism to Operational Violence', description: 'Antinatalism — the view that reproduction causes net suffering — is a mainstream philosophical position. Its extremist variants add grievance, dehumanization of reproductive choices, and operational violence as "prevention" of suffering through non-existence.' },
      { label: 'Efilism and Promortalism', description: 'Efilism (David Benatar-adjacent but radicalized) advocates for the extinction of sentient life as a moral good. Promortalism extends this to advocacy for accelerating death. Both are distinct from therapeutic discussions of end-of-life ethics.' },
      { label: 'Reproductive Facility Targeting', description: 'Fertility clinics, IVF providers, and prenatal care facilities are framed as enemies of the anti-procreation ideology — enabling target selection consistent with anti-natalist beliefs.' },
      { label: 'Online Community Radicalization', description: 'Anti-natalist online communities — distinct from philosophical antinatalism discussion spaces — develop radicalization dynamics paralleling other extremist ecosystems: grievance validation, dehumanization, and violence valorization.' },
      { label: 'Cross-Ideological Overlap', description: 'Nihilistic violence framing overlaps with accelerationism (collapse as desired outcome), incel ideology (existence as suffering), and eco-extremism (human extinction as ecological solution).' },
    ],
    keyIndicators: [
      'Anti-procreation ideology combined with expressed grievance against reproductive choices or institutions',
      'Reproductive healthcare facilities framed as legitimate targets',
      'Efilist or promortalist vocabulary combined with violence-adjacent rhetoric',
      'Online community participation with operational behavior signals',
      'Expressed desire to "prevent" suffering through violence',
    ],
    relatedEntries: ['Accelerationist Rhetoric', 'Incel Rhetoric', 'Eco-Extremism'],
    sources: [
      'DOJ — Palm Springs Fertility Clinic Bombing Investigation Public Statements (2025)',
      'FBI — Domestic Terrorism Threat Overview: Emerging Threat Vectors (2025)',
      'START — Emerging Ideological Threats in Domestic Extremism (2024)',
      'Journal of Terrorism Research — Nihilistic Violence as an Extremism Category (2024)',
    ],
    lastReviewed: 'May 2025',
  },
];

const ICONS: Record<string, React.ElementType> = {
  'manifesto-analysis': FileSearch,
  'propaganda-patterns': Layers,
  'dogwhistle-database': Database,
  'meme-mutation': TrendingUp,
  'radicalization-pathways': GitBranch,
  'historical-source': Archive,
  'copycat-signaling': Eye,
  'enemy-construction': ShieldAlert,
  'dehumanization-language': AlertTriangle,
  'replacement-narratives': BookOpen,
  'apocalyptic-framing': AlertTriangle,
  'accelerationist-rhetoric': TrendingUp,
  'irony-poisoning': MessageSquare,
  'platform-migration': Layers,
  'recruitment-hooks': GitBranch,
  'youth-radicalization': ShieldAlert,
  'incel-rhetoric': FileSearch,
  'anti-muslim-rhetoric': BookOpen,
  'antisemitic-conspiracy': Database,
  'nihilistic-violence': Lock,
};

const SENSITIVITY_STYLES: Record<SensitivityLevel, string> = {
  HIGH: 'bg-red-50 border-red-200 text-red-800',
  MEDIUM: 'bg-amber-50 border-amber-200 text-amber-800',
  LOW: 'bg-slate-100 border-slate-200 text-slate-700',
};

const TYPE_ICON_COLORS: Record<MaterialType, string> = {
  'Analytical Summary': 'bg-red-50 text-red-600',
  'Pattern Database': 'bg-amber-50 text-amber-600',
  'Reference Database': 'bg-blue-50 text-blue-600',
  'Cultural Analysis': 'bg-purple-50 text-purple-600',
  'Case Analysis': 'bg-green-50 text-green-700',
  'Archival Analysis': 'bg-slate-100 text-slate-600',
};

function AnnexCard({ section }: { section: AnnexSection }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICONS[section.id] ?? BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#faf9f7] border border-[#d8d4cb] rounded-xl overflow-hidden"
      data-testid={`annex-section-${section.id}`}
    >
      {/* Card header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${TYPE_ICON_COLORS[section.type]}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 leading-snug">{section.title}</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{section.type}</p>
            </div>
          </div>
          <span className={`text-[10px] font-semibold font-mono px-2 py-1 rounded border whitespace-nowrap shrink-0 ${SENSITIVITY_STYLES[section.sensitivityLevel]}`}>
            {section.sensitivityLevel} SENSITIVITY
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-4">{section.summary}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-lg p-3 border border-slate-200">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-1">Redaction Status</p>
            <p className="text-sm text-slate-700">{section.redactionStatus}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3 border border-green-100">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-green-700 font-mono mb-1">Prevention Relevance</p>
            <p className="text-sm text-green-900 leading-relaxed">{section.preventionRelevance}</p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(v => !v)}
          className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 font-semibold transition-colors"
          data-testid={`annex-expand-${section.id}`}
        >
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          {expanded ? 'Collapse analysis' : 'View full analysis'}
        </button>
      </div>

      {/* Expanded analysis */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="border-t border-[#d8d4cb]"
        >
          <div className="p-5 space-y-6">
            {/* Patterns observed */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-3">Documented Patterns</p>
              <div className="space-y-3">
                {section.patternsObserved.map(p => (
                  <div key={p.label} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                    <div>
                      <span className="text-sm font-semibold text-slate-800">{p.label}</span>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key indicators */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-700 font-mono mb-2">Key Warning Indicators</p>
              <ul className="space-y-1.5">
                {section.keyIndicators.map(ind => (
                  <li key={ind} className="flex items-start gap-2 text-sm text-amber-900">
                    <span className="text-amber-600 mt-1 shrink-0">&#9656;</span>
                    {ind}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related entries + Sources */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-2">Related Library Entries</p>
                <div className="flex flex-wrap gap-1.5">
                  {section.relatedEntries.map(e => (
                    <span key={e} className="text-[10px] font-mono bg-white border border-slate-200 text-slate-600 rounded px-2 py-1">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-2">Sources</p>
                <ul className="space-y-1">
                  {section.sources.map(s => (
                    <li key={s} className="text-[11px] text-slate-500 leading-relaxed">{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 font-mono">Last reviewed: {section.lastReviewed}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export function ResearchAnnex() {
  const [acknowledged, setAcknowledged] = useState(false);
  const [checked, setChecked] = useState(false);

  if (!acknowledged) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-slate-200 rounded-2xl shadow-md max-w-xl w-full p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
                <Lock className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Restricted Section</p>
                <h1 className="text-xl font-bold text-slate-900">Research Annex</h1>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-sm text-amber-800 leading-relaxed">
                  <strong>You are entering the Research Annex.</strong> This section contains analysis of extremist rhetoric,
                  violent propaganda, and sensitive ideological source material. Content is presented only for research,
                  prevention, education, and public-safety analysis. No full manifestos, operational instructions, or
                  recruitment material is hosted.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-600 leading-relaxed mb-6 border-l-2 border-slate-200 pl-4">
              <p>RSR INDEX does <strong>not</strong> host full manifestos, operational attack instructions, or recruitment material.</p>
              <p>All sensitive material is presented with analytical framing, contextual notes, and redaction where appropriate.</p>
              <p>This section is intended for researchers, threat assessment professionals, educators, and journalists.</p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mb-6">
              <input
                type="checkbox"
                checked={checked}
                onChange={e => setChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-green-800 cursor-pointer"
                data-testid="annex-acknowledgement-checkbox"
              />
              <span className="text-sm text-slate-700 leading-relaxed">
                I understand this material is provided for research and prevention purposes only and not for personal
                glorification, recruitment, or operational use.
              </span>
            </label>

            <button
              disabled={!checked}
              onClick={() => setAcknowledged(true)}
              className="w-full bg-slate-800 hover:bg-slate-900 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-lg px-5 py-3 text-sm transition-colors"
              data-testid="annex-enter-button"
            >
              Enter Research Annex
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Annex header — controlled dark for archive feel */}
      <div className="bg-[#1a2233] text-white py-12 border-b border-[#2d3a52]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">
              Research Annex — Restricted Analysis
            </p>
          </div>
          <h1 className="text-3xl font-bold mb-3 text-white">Research Annex</h1>
          <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
            Controlled analysis of extremist propaganda, manifestos, rhetoric, and radicalization material.
            All content is presented for research, prevention, and public-safety purposes only.
            No primary source material is hosted, distributed, or displayed.
          </p>

          {/* Stats strip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-8 pt-8 border-t border-[#2d3a52]">
            {[
              { label: 'Analysis Sections', value: '6' },
              { label: 'Documented Patterns', value: '30+' },
              { label: 'Warning Indicators', value: '25+' },
              { label: 'Source Citations', value: '20+' },
              { label: 'No Full Manifestos', value: 'Policy' },
              { label: 'Last Updated', value: 'Mar 2025' },
            ].map(s => (
              <div key={s.label}>
                <p className="text-lg font-bold text-white">{s.value}</p>
                <p className="text-[10px] text-slate-400 font-mono leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Policy reminder */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <div className="text-sm text-amber-800 leading-relaxed">
            <strong>Research use only.</strong> No full manifestos. No operational instructions. No recruitment material.
            No perpetrator glorification. Each section includes redaction status, sources, and analytical framing.
            Material is drawn exclusively from peer-reviewed research, court records, government reports, and established
            civil society monitoring organizations.
          </div>
        </div>

        {/* Section grid */}
        <div className="space-y-4">
          {ANNEX_SECTIONS.map((section, i) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <AnnexCard section={section} />
            </motion.div>
          ))}
        </div>

        {/* Editorial policy */}
        <div className="mt-10 bg-slate-100 border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-slate-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Research Annex Editorial Policy</p>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            The Research Annex is maintained under strict editorial controls. All content is reviewed by the RSR INDEX editorial team
            before publication. Any material that could serve operational, recruitment, or glorification functions is excluded.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Researchers requiring access to primary source material should consult institutional repositories, court records,
            or academic databases directly. The Annex provides pattern analysis and prevention-relevant intelligence — not
            primary source hosting.
          </p>
        </div>

        {/* Return to research */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setAcknowledged(false)}
            className="text-xs text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-4"
          >
            Return to caution gate
          </button>
        </div>
      </div>
    </Layout>
  );
}
