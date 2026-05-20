import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";

import { HomePage } from "@/pages/HomePage";
import { Library } from "@/pages/Library";
import { IncidentIntelligence } from "@/pages/IncidentIntelligence";
import { IdeologyArchive } from "@/pages/IdeologyArchive";
import { NetworkEcosystems } from "@/pages/NetworkEcosystems";
import { InternetCulture } from "@/pages/InternetCulture";
import { GroupDossiers } from "@/pages/GroupDossiers";
import { SymbolIndex } from "@/pages/SymbolIndex";
import { Timeline } from "@/pages/Timeline";
import { PlatformWatch } from "@/pages/PlatformWatch";
import { CaseFiles } from "@/pages/CaseFiles";
import { CaseFileDetail } from "@/pages/CaseFileDetail";
import { SourceVault } from "@/pages/SourceVault";
import { Methodology } from "@/pages/Methodology";
import { Ethics } from "@/pages/Ethics";
import { EntryDetail } from "@/pages/EntryDetail";
import { ResearchAnnex } from "@/pages/ResearchAnnex";
import { Corrections } from "@/pages/Corrections";
import { DataSources } from "@/pages/DataSources";
import { ImageEthics } from "@/pages/ImageEthics";
import { MapPage } from "@/pages/MapPage";
import { AdminCorrections } from "@/pages/AdminCorrections";
import { AdminBackroom } from "@/pages/AdminBackroom";
import { SymbolDetail } from "@/pages/SymbolDetail";
import { DossierDetail } from "@/pages/DossierDetail";
import { SourceDetail } from "@/pages/SourceDetail";
import { DocumentRoom } from "@/pages/DocumentRoom";
import { IncidentDetail } from "@/pages/IncidentDetail";
import { PlatformDetail } from "@/pages/PlatformDetail";
import { CoveragePage } from "@/pages/CoveragePage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Primary routes */}
      <Route path="/" component={HomePage} />
      <Route path="/library" component={Library} />
      <Route path="/incidents/:id" component={IncidentDetail} />
      <Route path="/incidents" component={IncidentIntelligence} />
      <Route path="/ideologies" component={IdeologyArchive} />
      <Route path="/dossiers" component={GroupDossiers} />
      <Route path="/map" component={MapPage} />

      {/* Secondary library routes */}
      <Route path="/internet-culture" component={InternetCulture} />
      <Route path="/symbols/:id" component={SymbolDetail} />
      <Route path="/symbols" component={SymbolIndex} />
      <Route path="/timeline" component={Timeline} />
      <Route path="/platforms/:id" component={PlatformDetail} />
      <Route path="/platform-watch" component={PlatformWatch} />
      <Route path="/case-files/:id" component={CaseFileDetail} />
      <Route path="/case-files" component={CaseFiles} />
      <Route path="/sources/:id" component={SourceDetail} />
      <Route path="/source-vault" component={SourceVault} />
      <Route path="/document-room" component={DocumentRoom} />

      {/* Research annex */}
      <Route path="/research-annex" component={ResearchAnnex} />
      <Route path="/methodology" component={Methodology} />
      <Route path="/ethics" component={Ethics} />
      <Route path="/data-sources" component={DataSources} />
      <Route path="/coverage" component={CoveragePage} />
      <Route path="/image-ethics" component={ImageEthics} />
      <Route path="/corrections" component={Corrections} />
      <Route path="/admin/corrections" component={AdminCorrections} />
      <Route path="/admin/review" component={AdminBackroom} />
      <Route path="/admin/logs" component={AdminBackroom} />
      <Route path="/admin" component={AdminBackroom} />
      <Route path="/dossiers/:id" component={DossierDetail} />

      {/* Detail / search */}
      <Route path="/entry/:id" component={EntryDetail} />

      {/* Legacy redirects (old slugs kept working) */}
      <Route path="/index-library" component={Library} />
      <Route path="/incident-intelligence" component={IncidentIntelligence} />
      <Route path="/ideology-archive" component={IdeologyArchive} />
      <Route path="/network-ecosystems" component={NetworkEcosystems} />
      <Route path="/group-dossiers" component={GroupDossiers} />
      <Route path="/symbol-index" component={SymbolIndex} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
