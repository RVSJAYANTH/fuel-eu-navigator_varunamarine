import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { mockComplianceBalances, PoolMember } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

const PoolingTab = () => {
  const [selectedShips, setSelectedShips] = useState<string[]>([]);
  const [poolMembers, setPoolMembers] = useState<PoolMember[]>([]);
  const { toast } = useToast();

  const ships = mockComplianceBalances.map((cb) => ({
    shipId: cb.shipId,
    vesselName: `Vessel ${cb.shipId.slice(-3)}`,
    cbBefore: cb.cbGco2eq,
  }));

  const toggleShipSelection = (shipId: string) => {
    setSelectedShips((prev) =>
      prev.includes(shipId) ? prev.filter((id) => id !== shipId) : [...prev, shipId]
    );
  };

  const selectedShipData = ships.filter((ship) => selectedShips.includes(ship.shipId));
  const totalCB = selectedShipData.reduce((sum, ship) => sum + ship.cbBefore, 0);
  const isValidPool = totalCB >= 0 && selectedShips.length >= 2;

  const createPool = () => {
    if (!isValidPool) {
      toast({
        variant: "destructive",
        title: "Invalid Pool",
        description: "Pool must have at least 2 members and total CB ≥ 0.",
      });
      return;
    }

    // Greedy allocation algorithm
    const sorted = [...selectedShipData].sort((a, b) => b.cbBefore - a.cbBefore);
    const members: PoolMember[] = [];
    
    let remainingSurplus = sorted.filter((s) => s.cbBefore > 0).reduce((sum, s) => sum + s.cbBefore, 0);
    
    for (const ship of sorted) {
      if (ship.cbBefore >= 0) {
        // Surplus ship - keeps as much as possible
        members.push({
          shipId: ship.shipId,
          vesselName: ship.vesselName,
          cbBefore: ship.cbBefore,
          cbAfter: ship.cbBefore,
        });
      } else {
        // Deficit ship - gets coverage from surplus
        const deficit = Math.abs(ship.cbBefore);
        const coverage = Math.min(deficit, remainingSurplus);
        remainingSurplus -= coverage;
        
        members.push({
          shipId: ship.shipId,
          vesselName: ship.vesselName,
          cbBefore: ship.cbBefore,
          cbAfter: ship.cbBefore + coverage,
        });
      }
    }

    // Validate rules
    const deficitShipsValid = members.every((m) => m.cbBefore >= 0 || m.cbAfter >= m.cbBefore);
    const surplusShipsValid = members.every((m) => m.cbBefore <= 0 || m.cbAfter >= 0);

    if (!deficitShipsValid || !surplusShipsValid) {
      toast({
        variant: "destructive",
        title: "Pool Creation Failed",
        description: "Pool violates FuelEU Maritime pooling rules.",
      });
      return;
    }

    setPoolMembers(members);
    setSelectedShips([]);
    toast({
      title: "Pool Created Successfully",
      description: `Created pool with ${members.length} members.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Selected Ships</CardDescription>
            <CardTitle className="text-3xl font-bold">{selectedShips.length}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Total CB</CardDescription>
            <CardTitle className={`text-3xl font-bold ${totalCB >= 0 ? "text-success" : "text-destructive"}`}>
              {totalCB.toFixed(2)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">tCO₂eq</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Pool Status</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {isValidPool ? (
                <Badge variant="default" className="bg-success">Valid</Badge>
              ) : (
                <Badge variant="destructive">Invalid</Badge>
              )}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Active Pools</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {poolMembers.length > 0 ? 1 : 0}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Ship Selection */}
      <Card className="shadow-medium">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Select Ships for Pooling</CardTitle>
              <CardDescription>
                Choose ships to create a pooling arrangement (minimum 2 ships, total CB ≥ 0)
              </CardDescription>
            </div>
            <Users className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Select</TableHead>
                  <TableHead>Ship ID</TableHead>
                  <TableHead>Vessel Name</TableHead>
                  <TableHead className="text-right">CB Before</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ships.map((ship) => (
                  <TableRow key={ship.shipId}>
                    <TableCell>
                      <Checkbox
                        checked={selectedShips.includes(ship.shipId)}
                        onCheckedChange={() => toggleShipSelection(ship.shipId)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{ship.shipId}</TableCell>
                    <TableCell>{ship.vesselName}</TableCell>
                    <TableCell className="text-right">
                      <span className={ship.cbBefore >= 0 ? "text-success" : "text-destructive"}>
                        {ship.cbBefore.toFixed(2)} tCO₂eq
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      {ship.cbBefore >= 0 ? (
                        <Badge variant="default" className="bg-success">Surplus</Badge>
                      ) : (
                        <Badge variant="destructive">Deficit</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-sm">
              {isValidPool ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-success">Pool requirements met</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {selectedShips.length < 2
                      ? "Select at least 2 ships"
                      : "Total CB must be ≥ 0"}
                  </span>
                </>
              )}
            </div>
            <Button onClick={createPool} disabled={!isValidPool}>
              <Users className="mr-2 h-4 w-4" />
              Create Pool
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pool Results */}
      {poolMembers.length > 0 && (
        <Card className="shadow-medium border-success/20">
          <CardHeader>
            <CardTitle>Pool Allocation Results</CardTitle>
            <CardDescription>CB distribution after pooling arrangement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ship ID</TableHead>
                    <TableHead>Vessel Name</TableHead>
                    <TableHead className="text-right">CB Before</TableHead>
                    <TableHead className="text-right">CB After</TableHead>
                    <TableHead className="text-right">Change</TableHead>
                    <TableHead className="text-center">Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {poolMembers.map((member) => {
                    const change = member.cbAfter - member.cbBefore;
                    return (
                      <TableRow key={member.shipId}>
                        <TableCell className="font-medium">{member.shipId}</TableCell>
                        <TableCell>{member.vesselName}</TableCell>
                        <TableCell className="text-right">
                          <span className={member.cbBefore >= 0 ? "text-success" : "text-destructive"}>
                            {member.cbBefore.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={member.cbAfter >= 0 ? "text-success" : "text-destructive"}>
                            {member.cbAfter.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {change >= 0 ? "+" : ""}{change.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-center">
                          {member.cbAfter >= 0 ? (
                            <Badge variant="default" className="bg-success gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Compliant
                            </Badge>
                          ) : (
                            <Badge variant="default" className="bg-warning gap-1 text-warning-foreground">
                              <AlertCircle className="h-3 w-3" />
                              Improved
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PoolingTab;
