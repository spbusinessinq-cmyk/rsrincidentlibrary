import { ShieldAlert, Heart } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';

const PRINCIPLES = [
  {
    title: 'Victim-Centered Design',
    content: `RSR INDEX places victims and survivor communities at the center of all editorial decisions about incident documentation. We believe that documenting mass violence serves the purpose of prevention and accountability — not entertainment, and certainly not glorification of perpetrators.

Incident pages lead with victim impact and prevention lessons. Perpetrator information is included only where analytically necessary for understanding ideological motivation and institutional failures. Perpetrators are not named in ways that function as canonization. Attacker imagery is not published. No victim is identified by name without documented public consent.

We recognize that families and survivors of documented incidents may encounter this platform. We have designed the experience of encountering incident information to center their loss and the institutional failures that preceded it, not the perpetrators who caused it.`,
  },
  {
    title: 'No Glorification Principle',
    content: `RSR INDEX maintains an absolute prohibition on content that functions to glorify, celebrate, or inspire identification with perpetrators of mass violence, regardless of the analytical intent behind including such content.

In practice this means: attacker manifestos are analyzed for ideological content but not reproduced; perpetrators are discussed as data points in ideology and incident analysis, not as individuals worthy of attention or emulation; attack details are presented at the level of factual documentation necessary for institutional failure analysis, not at the operational level that could inspire replication; and the "martyrology" or "saint" frameworks within violent extremist communities are documented analytically without reproducing the content that performs those functions.

This principle is applied with particular rigor to content involving attackers who targeted children or religious communities.`,
  },
  {
    title: 'Analytical Accuracy Over Simplification',
    content: `RSR INDEX is committed to the accuracy that serious research demands, even where accuracy is more complicated than simplification. This means:

We distinguish between ideologies and their violent extremist variants. Most people who hold philosophical positions in our PHILOSOPHICAL or CULTURAL FRINGE categories are not dangerous. Most people who participate in communities we document in WATCH categories are not violent extremists. Conflation of community membership with violence potential causes harm to individuals and undermines effective threat assessment.

We document the distinction between communities where harmful ideology exists and the vast majority of members of those communities' broader traditions. Documentation of violent incel ideology is not documentation of all men who feel lonely. Documentation of eco-extremism is not documentation of environmentalism. These distinctions matter and we take them seriously.

We do not speculate. Where we are uncertain, we say so. Confidence scores and verification statuses exist precisely to communicate epistemic uncertainty rather than project false confidence.`,
  },
  {
    title: 'Avoiding Stigmatization',
    content: `This platform documents extremist use of symbols, terminology, and community structures from many cultural, religious, and ethnic backgrounds. We are acutely aware that documentation of extremist appropriation can itself cause harm to originating communities if handled carelessly.

We never document a symbol as exclusively extremist when it has legitimate cultural, religious, or historical use. Symbol entries include explicit documentation of legitimate origin and careful contextual guidance.

We distinguish between a religion and its extremist violent variants. We distinguish between a cultural community and extremist organizations that appropriate its imagery. We distinguish between a political position and its violent extremist expression.

Any application of this platform's content to surveil, restrict, or disadvantage people based on religious affiliation, national origin, or community membership would represent a fundamental misuse of its purpose and content.`,
  },
  {
    title: 'Privacy and Identification',
    content: `RSR INDEX does not identify private individuals as extremists. Public figures who have made documented public statements or actions relevant to the topics documented here may be referenced in those public contexts. Private individuals are not named.

We do not publish identifying information about survivors, witnesses, or community members affected by documented incidents. We do not publish identifying information about individuals who have left extremist communities, where that information is not already a matter of public record.

We recognize that surveillance of communities associated with extremist ideology affects many people who are not extremists. This platform is not designed to support community surveillance.`,
  },
  {
    title: 'Responsible Use Guidance',
    content: `RSR INDEX is designed for: academic and policy researchers studying extremism, radicalization, and political violence; journalists covering these topics in the public interest; threat assessment and counter-extremism practitioners; educators developing curricula on these topics; and policymakers designing evidence-based prevention programs.

RSR INDEX is not designed for: entertainment consumption; identification of individuals for harassment or targeting; law enforcement activities that require the evidentiary standards of formal investigation; or any use that would contribute to the surveillance, stigmatization, or harm of communities associated with the topics documented here.

Users who encounter content on this platform that they believe glorifies violence, contains private identifying information, or misrepresents communities are encouraged to contact the editorial team.`,
  },
];

export function Ethics() {
  return (
    <Layout>
      <PageHeader
        icon={ShieldAlert}
        title="Ethics & Safety"
        subtitle="Editorial principles, victim-centered design, and responsible use framework"
        badge="Ethics & Safety"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Heart className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
            <p className="text-sm text-blue-900 leading-relaxed">
              Research into extremism and mass violence requires confronting difficult material. RSR INDEX is committed to doing this work in a way that serves understanding and prevention, centers the people harmed, and resists the glorification, replication, and misuse that poorly designed platforms can inadvertently enable. The following principles govern every editorial decision.
            </p>
          </div>
        </div>

        {PRINCIPLES.map((principle, i) => (
          <div key={i} data-testid={`ethics-section-${i}`}>
            <h2 className="text-lg font-bold text-slate-900 mb-3 pb-3 border-b border-slate-200">
              {principle.title}
            </h2>
            <div className="space-y-3">
              {principle.content.split('\n\n').map((para, pi) => (
                <p key={pi} className="text-sm text-slate-600 leading-relaxed">{para}</p>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 leading-relaxed font-mono">
            Ethics documentation current as of November 2024. These principles are reviewed annually and updated as we learn from our editorial practice and from feedback from affected communities, researchers, and practitioners.
          </p>
        </div>
      </div>
    </Layout>
  );
}
