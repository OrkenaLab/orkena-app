import PlaylistCard from "@/components/setup/PlaylistCard";
import StartDateCard from "@/components/setup/StartDateCard";
import BackupCard from "@/components/setup/BackupCard";
import TopicsCard from "@/components/setup/TopicsCard";

export default function Setup() {
  return (
    <div className="grid grid-cols-2 gap-4 mobile:grid-cols-1">
      <PlaylistCard />
      <TopicsCard />
      <StartDateCard />
      <BackupCard />
    </div>
  );
}
