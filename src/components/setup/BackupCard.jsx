import { DatabaseBackup, Download, Trash2, Upload } from "lucide-react";
import Panel, { PanelTitle } from "@/components/ui/Panel";
import Button, { btn } from "@/components/ui/Button";
import { usePlan } from "@/context/PlanContext";
import { muted } from "@/lib/kinds";

export default function BackupCard() {
  const { snapshot, restore, setDone } = usePlan();

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(snapshot)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "orkena-progress.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importProgress = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    f.text().then((t) => {
      try { restore(JSON.parse(t)); } catch (err) { window.alert("That file is not a valid progress export."); }
    });
    e.target.value = "";
  };

  return (
    <Panel data-tour="backup">
      <PanelTitle icon={DatabaseBackup}>Back up your progress</PanelTitle>
      <p className={muted}>Progress lives in this browser. Export a file to move it to another device or keep a copy.</p>
      <div className="flex flex-wrap gap-2.5">
        <Button onClick={exportProgress}><Download size={16} />Export</Button>
        <label className={btn("ghost", "cursor-pointer")}><Upload size={16} />Import<input type="file" accept="application/json" hidden onChange={importProgress} /></label>
        <Button variant="danger" onClick={() => { if (window.confirm("Clear all checkmarks?")) setDone({}); }}><Trash2 size={16} />Clear checks</Button>
      </div>
    </Panel>
  );
}
