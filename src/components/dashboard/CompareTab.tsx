import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, XCircle, TrendingUp, TrendingDown } from "lucide-react";
import { mockRoutes, TARGET_INTENSITY_2025, calculatePercentDiff } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";

const CompareTab = () => {
  const baseline = mockRoutes.find((r) => r.isBaseline);
  const comparisonRoutes = mockRoutes.filter((r) => !r.isBaseline);

  const chartData = comparisonRoutes.map((route) => ({
    name: route.routeId,
    baseline: baseline?.ghgIntensity || 0,
    comparison: route.ghgIntensity,
    target: TARGET_INTENSITY_2025,
  }));

  const comparisons = comparisonRoutes.map((route) => {
    const percentDiff = baseline ? calculatePercentDiff(baseline.ghgIntensity, route.ghgIntensity) : 0;
    const compliant = route.ghgIntensity <= TARGET_INTENSITY_2025;
    return {
      ...route,
      percentDiff,
      compliant,
    };
  });

  const compliantCount = comparisons.filter((c) => c.compliant).length;
  const nonCompliantCount = comparisons.length - compliantCount;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Baseline Route</CardDescription>
            <CardTitle className="text-2xl font-bold">{baseline?.routeId || "N/A"}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {baseline?.ghgIntensity.toFixed(2)} gCO₂e/MJ
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow border-success/20">
          <CardHeader className="pb-2">
            <CardDescription>Compliant Routes</CardDescription>
            <CardTitle className="text-3xl font-bold text-success">{compliantCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Below target intensity</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow border-destructive/20">
          <CardHeader className="pb-2">
            <CardDescription>Non-Compliant Routes</CardDescription>
            <CardTitle className="text-3xl font-bold text-destructive">{nonCompliantCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Above target intensity</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle>GHG Intensity Comparison</CardTitle>
          <CardDescription>
            Comparison against baseline and target intensity ({TARGET_INTENSITY_2025.toFixed(2)} gCO₂e/MJ)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis label={{ value: "gCO₂e/MJ", angle: -90, position: "insideLeft" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
              <ReferenceLine
                y={TARGET_INTENSITY_2025}
                stroke="hsl(var(--success))"
                strokeDasharray="3 3"
                label="Target"
              />
              <Bar dataKey="baseline" fill="hsl(var(--chart-1))" name="Baseline" />
              <Bar dataKey="comparison" fill="hsl(var(--chart-2))" name="Comparison" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Comparison Table */}
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle>Detailed Comparison</CardTitle>
          <CardDescription>Route-by-route comparison with compliance status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route ID</TableHead>
                  <TableHead>Vessel Type</TableHead>
                  <TableHead>Fuel Type</TableHead>
                  <TableHead className="text-right">GHG Intensity</TableHead>
                  <TableHead className="text-right">vs Baseline</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisons.map((comparison) => (
                  <TableRow key={comparison.routeId}>
                    <TableCell className="font-medium">{comparison.routeId}</TableCell>
                    <TableCell>{comparison.vesselType}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{comparison.fuelType}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {comparison.ghgIntensity.toFixed(2)} gCO₂e/MJ
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {comparison.percentDiff > 0 ? (
                          <TrendingUp className="h-4 w-4 text-destructive" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-success" />
                        )}
                        <span className={comparison.percentDiff > 0 ? "text-destructive" : "text-success"}>
                          {comparison.percentDiff.toFixed(2)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      {comparison.compliant ? (
                        <Badge variant="default" className="bg-success gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Compliant
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="gap-1">
                          <XCircle className="h-3 w-3" />
                          Non-Compliant
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompareTab;
