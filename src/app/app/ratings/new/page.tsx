import { getUserAndProfile, usageThisMonth } from "@/lib/data";
import { PageTitle } from "@/components/appui";
import { AssessmentForm } from "@/components/AssessmentForm";
export default async function NewAssessment({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams; const { sb, user, profile } = await getUserAndProfile(); const u = await usageThisMonth(sb, user!.id, profile!.plan);
  return (<><PageTitle title="New assessment" sub={`${u.left} of ${u.limit} assessments left this month. The score is calculated by fixed rules; same answers always give the same rating.`} />
    <AssessmentForm defaults={sp} disabled={u.left <= 0} /></>);
}
