import StateDirectoryPage from "@/components/StateDirectoryPage";
import { texas, stateMetadata } from "@/lib/stateDirectories";

export const metadata = stateMetadata(texas);

export default function TexasPage() {
  return <StateDirectoryPage state={texas} />;
}
