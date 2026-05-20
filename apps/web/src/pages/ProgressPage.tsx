import { PageShell } from '../components/layout/PageShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';

export default function ProgressPage() {
  return (
    <PageShell className="px-4 py-10">
      <main className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Progress Jalur Pulih</CardTitle>
            <CardDescription>Progress 3 dari 7 hari.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={43} />
            <p className="text-sm font-medium text-slate-600">43% selesai</p>
          </CardContent>
        </Card>
      </main>
    </PageShell>
  );
}
