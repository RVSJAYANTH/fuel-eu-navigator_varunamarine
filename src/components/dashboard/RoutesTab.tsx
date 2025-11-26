import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Filter } from "lucide-react";
import { mockRoutes, Route } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

const RoutesTab = () => {
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [vesselTypeFilter, setVesselTypeFilter] = useState<string>("all");
  const [fuelTypeFilter, setFuelTypeFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const { toast } = useToast();

  const vesselTypes = Array.from(new Set(mockRoutes.map((r) => r.vesselType)));
  const fuelTypes = Array.from(new Set(mockRoutes.map((r) => r.fuelType)));
  const years = Array.from(new Set(mockRoutes.map((r) => r.year)));

  const filteredRoutes = routes.filter((route) => {
    if (vesselTypeFilter !== "all" && route.vesselType !== vesselTypeFilter) return false;
    if (fuelTypeFilter !== "all" && route.fuelType !== fuelTypeFilter) return false;
    if (yearFilter !== "all" && route.year.toString() !== yearFilter) return false;
    return true;
  });

  const handleSetBaseline = (routeId: string) => {
    setRoutes((prev) =>
      prev.map((route) => ({
        ...route,
        isBaseline: route.routeId === routeId,
      }))
    );
    toast({
      title: "Baseline Updated",
      description: `Route ${routeId} has been set as the baseline.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Total Routes</CardDescription>
            <CardTitle className="text-3xl font-bold">{filteredRoutes.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Avg GHG Intensity</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {(filteredRoutes.reduce((sum, r) => sum + r.ghgIntensity, 0) / filteredRoutes.length).toFixed(2)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">gCO₂e/MJ</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Total Fuel Consumption</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {(filteredRoutes.reduce((sum, r) => sum + r.fuelConsumption, 0) / 1000).toFixed(1)}k
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">tonnes</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Total Distance</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {(filteredRoutes.reduce((sum, r) => sum + r.distance, 0) / 1000).toFixed(1)}k
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">km</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <Card className="shadow-medium">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Route Data</CardTitle>
              <CardDescription>View and manage all routes with emissions data</CardDescription>
            </div>
            <Filter className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
            <Select value={vesselTypeFilter} onValueChange={setVesselTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Vessel Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Vessels</SelectItem>
                {vesselTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={fuelTypeFilter} onValueChange={setFuelTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Fuel Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fuels</SelectItem>
                {fuelTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route ID</TableHead>
                  <TableHead>Vessel Type</TableHead>
                  <TableHead>Fuel Type</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead className="text-right">GHG Intensity</TableHead>
                  <TableHead className="text-right">Fuel Consumption</TableHead>
                  <TableHead className="text-right">Distance</TableHead>
                  <TableHead className="text-right">Total Emissions</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoutes.map((route) => (
                  <TableRow key={route.routeId}>
                    <TableCell className="font-medium">{route.routeId}</TableCell>
                    <TableCell>{route.vesselType}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{route.fuelType}</Badge>
                    </TableCell>
                    <TableCell>{route.year}</TableCell>
                    <TableCell className="text-right">{route.ghgIntensity.toFixed(2)} gCO₂e/MJ</TableCell>
                    <TableCell className="text-right">{route.fuelConsumption.toLocaleString()} t</TableCell>
                    <TableCell className="text-right">{route.distance.toLocaleString()} km</TableCell>
                    <TableCell className="text-right">{route.totalEmissions.toLocaleString()} t</TableCell>
                    <TableCell className="text-center">
                      {route.isBaseline ? (
                        <Badge variant="default" className="gap-1">
                          <Star className="h-3 w-3 fill-current" />
                          Baseline
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSetBaseline(route.routeId)}
                        >
                          Set Baseline
                        </Button>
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

export default RoutesTab;
