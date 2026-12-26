import StateDirectoryPage from "@/components/StateDirectoryPage";
import { arizona, stateMetadata } from "@/lib/stateDirectories";

export const metadata = stateMetadata(arizona);

export default function ArizonaPage() {
  return <StateDirectoryPage state={arizona} />;
}
