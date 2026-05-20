import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { HomePage } from "@/pages/HomePage";
import { IndexLibrary } from "@/pages/IndexLibrary";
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

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/index-library" component={IndexLibrary} />
      <Route path="/incident-intelligence" component={IncidentIntelligence} />
      <Route path="/ideology-archive" component={IdeologyArchive} />
      <Route path="/network-ecosystems" component={NetworkEcosystems} />
      <Route path="/internet-culture" component={InternetCulture} />
      <Route path="/group-dossiers" component={GroupDossiers} />
      <Route path="/symbol-index" component={SymbolIndex} />
      <Route path="/timeline" component={Timeline} />
      <Route path="/platform-watch" component={PlatformWatch} />
      <Route path="/case-files/:id" component={CaseFileDetail} />
      <Route path="/case-files" component={CaseFiles} />
      <Route path="/source-vault" component={SourceVault} />
      <Route path="/methodology" component={Methodology} />
      <Route path="/ethics" component={Ethics} />
      <Route path="/entry/:id" component={EntryDetail} />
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
