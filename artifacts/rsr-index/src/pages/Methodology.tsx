import { FlaskConical, ShieldCheck } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';

const SECTIONS = [
  {
    heading: '1. Data Collection Standards',
    content: `RSR INDEX aggregates information from primary source materials including: government reports (DOJ, FBI, DHS, CISA), academic research from peer-reviewed publications and established research institutions (START Center, ICSR, GNET), court records and legal proceedings, verified investigative journalism from established outlets, and documented civil society monitoring reports from organizations with established methodologies.

All entries require a minimum of two independent sources before publication. Entries with fewer than five sources receive reduced confidence scores and are marked accordingly. Information from single sources is not published except in the ARCHIVAL category with appropriate labeling.`,
  },
  {
    heading: '2. Classification Methodology',
    content: `The five-tier classification system (PHILOSOPHICAL → CULTURAL FRINGE → WATCH → EXTREMIST → VIOLENT) is applied using the following criteria:

PHILOSOPHICAL: Non-violent philosophical or ideological positions with no documented operational connection to violence. Evaluated against peer-reviewed literature and civil society research.

CULTURAL FRINGE: Online subcultures and communities exhibiting non-violent deviance from mainstream norms. Evaluated against radicalization pathway research for pipeline risk.

WATCH: Communities or ideologies with documented radicalization pipeline connections or warning indicators. Active monitoring recommended. Does not imply membership constitutes extremism.

EXTREMIST: Organizations or ideologies with documented systematic planning, advocacy, or endorsement of violence. Distinguished from VIOLENT by operational status of documented incidents.

VIOLENT: Directly connected to documented mass-violence incidents by perpetrators who expressed ideological adherence. Supported by court records, law enforcement documentation, or verified investigative reporting.

Classification is reviewed on update and may change as new information becomes available.`,
  },
  {
    heading: '3. Confidence Scoring',
    content: `Confidence scores (0–100%) reflect the analytical team's assessment of source quality, quantity, and consistency. Scoring factors include:

Source quantity: Entries with 10+ independent sources receive a base confidence boost.
Source type: Government documents and peer-reviewed academic research are weighted more heavily than secondary sources.
Source consistency: Entries where multiple independent sources agree receive higher scores; entries with disputed facts receive lower scores.
Temporal recency: Information from recent years receives a slight boost over archival sources.
Documentation type: Court records and official government findings are the highest-confidence source category.

Scores below 70% are flagged for additional review. Scores below 50% require explicit notation of uncertainty in the entry.`,
  },
  {
    heading: '4. Verification Status Definitions',
    content: `SOURCED: The core factual claims are supported by multiple independent, high-quality sources with no significant contradictory evidence.

PARTIAL: Core claims are supported by limited or single sources, or there are minor inconsistencies between available sources that do not affect the overall analytical conclusion.

DISPUTED: Significant expert or source disagreement exists about core factual claims. Entry represents the dominant analytical position with documentation of the dispute.

ARCHIVAL: Historical material from sources that cannot be independently validated against current standards. Published for completeness with appropriate caveats.

UNDER REVIEW: Entry is in active review process due to new information, source quality concerns, or editorial reassessment. Content may change.`,
  },
  {
    heading: '5. Update and Review Process',
    content: `RSR INDEX entries are reviewed on the following schedule:

VIOLENT-classified entries: Reviewed within 30 days of major related news events or new court documentation.
EXTREMIST-classified entries: Quarterly review cycle.
WATCH and CULTURAL FRINGE entries: Bi-annual review.
PHILOSOPHICAL entries: Annual review.

All entries receive mandatory review when: (1) a new mass-violence incident is linked to the entry's subject; (2) significant new government documentation is released; (3) a civil society organization with established methodology updates its assessment; or (4) an editorial flag is raised by the review team.`,
  },
  {
    heading: '6. What This Platform Does Not Do',
    content: `RSR INDEX does not: publish attacker names or photographs in ways that function as glorification; host manifesto content; publish tactical attack information; include private identifying information about individuals; speculate about future attacks; identify individual private citizens as extremists absent documented evidence; or make predictions about specific attack risk.

RSR INDEX is not a law enforcement tool and does not function as a watchlist. No information on this platform should be used as the sole basis for legal action, employment decisions, or law enforcement activity.`,
  },
];

export function Methodology() {
  return (
    <Layout>
      <PageHeader
        icon={FlaskConical}
        title="Methodology"
        subtitle="Research standards, classification criteria, and analytical framework"
        badge="Methodology"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-green-700 mt-0.5 shrink-0" />
            <p className="text-sm text-green-800 leading-relaxed">
              RSR INDEX is a public research and education platform. All analytical judgments reflect the documented state of knowledge in counter-extremism, radicalization research, and threat assessment literature. This platform does not conduct independent investigations. It synthesizes and organizes existing documented knowledge from government, academic, and civil society sources.
            </p>
          </div>
        </div>

        {SECTIONS.map((section, i) => (
          <div key={i} data-testid={`methodology-section-${i}`}>
            <h2 className="text-lg font-bold text-slate-900 mb-3 pb-3 border-b border-slate-200">
              {section.heading}
            </h2>
            <div className="space-y-3">
              {section.content.split('\n\n').map((para, pi) => (
                <p key={pi} className="text-sm text-slate-600 leading-relaxed">{para}</p>
              ))}
            </div>
          </div>
        ))}

        <div className="border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-400 leading-relaxed font-mono">
            Methodology documentation current as of November 2024. For questions about specific entries or analytical judgments, submit a correction through the platform's corrections page.
          </p>
        </div>
      </div>
    </Layout>
  );
}
