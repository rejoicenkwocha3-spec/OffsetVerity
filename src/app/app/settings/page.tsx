import { getUserAndProfile } from "@/lib/data";
import { PageTitle } from "@/components/appui";
import { SettingsForms } from "@/components/SettingsForms";
export default async function Settings() {
  const { user, profile } = await getUserAndProfile();
  return (<><PageTitle title="Settings" sub="Manage your profile and security." /><SettingsForms email={user!.email ?? ""} p={{ full_name: profile!.full_name ?? "", company: profile!.company ?? "", role: profile!.role ?? "" }} /></>);
}
