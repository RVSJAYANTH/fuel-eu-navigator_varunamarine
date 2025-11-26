import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PiggyBank, TrendingUp, ArrowRightLeft } from "lucide-react";
import { mockComplianceBalances, mockBankEntries, BankEntry } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

const BankingTab = () => {
  const [selectedShip, setSelectedShip] = useState("SHIP001");
  const [bankAmount, setBankAmount] = useState("");
  const [applyAmount, setApplyAmount] = useState("");
  const [bankEntries, setBankEntries] = useState<BankEntry[]>(mockBankEntries);
  const { toast } = useToast();

  const currentCB = mockComplianceBalances.find((cb) => cb.shipId === selectedShip);
  const shipBankEntries = bankEntries.filter((entry) => entry.shipId === selectedShip);
  const totalBanked = shipBankEntries.reduce((sum, entry) => sum + entry.amountGco2eq, 0);

  const handleBank = () => {
    const amount = parseFloat(bankAmount);
    if (!amount || amount <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Please enter a valid positive amount.",
      });
      return;
    }

    if (!currentCB || currentCB.cbGco2eq <= 0) {
      toast({
        variant: "destructive",
        title: "Cannot Bank",
        description: "No positive compliance balance available to bank.",
      });
      return;
    }

    if (amount > currentCB.cbGco2eq) {
      toast({
        variant: "destructive",
        title: "Insufficient Balance",
        description: `You can only bank up to ${currentCB.cbGco2eq.toFixed(2)} tCO₂eq.`,
      });
      return;
    }

    const newEntry: BankEntry = {
      id: `BANK${(bankEntries.length + 1).toString().padStart(3, "0")}`,
      shipId: selectedShip,
      year: currentCB.year,
      amountGco2eq: amount,
      createdAt: new Date().toISOString(),
    };

    setBankEntries([...bankEntries, newEntry]);
    setBankAmount("");
    toast({
      title: "Banking Successful",
      description: `Banked ${amount.toFixed(2)} tCO₂eq from positive compliance balance.`,
    });
  };

  const handleApply = () => {
    const amount = parseFloat(applyAmount);
    if (!amount || amount <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Please enter a valid positive amount.",
      });
      return;
    }

    if (amount > totalBanked) {
      toast({
        variant: "destructive",
        title: "Insufficient Banked Surplus",
        description: `You only have ${totalBanked.toFixed(2)} tCO₂eq banked.`,
      });
      return;
    }

    setApplyAmount("");
    toast({
      title: "Application Successful",
      description: `Applied ${amount.toFixed(2)} tCO₂eq from banked surplus to deficit.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Current CB</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {currentCB?.cbGco2eq.toFixed(2) || "0.00"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">tCO₂eq</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow border-success/20">
          <CardHeader className="pb-2">
            <CardDescription>Total Banked</CardDescription>
            <CardTitle className="text-3xl font-bold text-success">
              {totalBanked.toFixed(2)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">tCO₂eq available</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow">
          <CardHeader className="pb-2">
            <CardDescription>Bank Entries</CardDescription>
            <CardTitle className="text-3xl font-bold">{shipBankEntries.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Total transactions</p>
          </CardContent>
        </Card>
      </div>

      {/* Banking Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-medium">
          <CardHeader>
            <div className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5 text-primary" />
              <CardTitle>Bank Surplus</CardTitle>
            </div>
            <CardDescription>Bank positive compliance balance for future use</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bankAmount">Amount to Bank (tCO₂eq)</Label>
              <Input
                id="bankAmount"
                type="number"
                placeholder="Enter amount"
                value={bankAmount}
                onChange={(e) => setBankAmount(e.target.value)}
                disabled={!currentCB || currentCB.cbGco2eq <= 0}
              />
              <p className="text-xs text-muted-foreground">
                Available: {currentCB?.cbGco2eq.toFixed(2) || "0.00"} tCO₂eq
              </p>
            </div>
            <Button
              onClick={handleBank}
              disabled={!currentCB || currentCB.cbGco2eq <= 0 || !bankAmount}
              className="w-full"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Bank Surplus
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-medium">
          <CardHeader>
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-accent" />
              <CardTitle>Apply Banked</CardTitle>
            </div>
            <CardDescription>Apply banked surplus to cover deficit</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="applyAmount">Amount to Apply (tCO₂eq)</Label>
              <Input
                id="applyAmount"
                type="number"
                placeholder="Enter amount"
                value={applyAmount}
                onChange={(e) => setApplyAmount(e.target.value)}
                disabled={totalBanked <= 0}
              />
              <p className="text-xs text-muted-foreground">
                Available: {totalBanked.toFixed(2)} tCO₂eq
              </p>
            </div>
            <Button
              onClick={handleApply}
              disabled={totalBanked <= 0 || !applyAmount}
              className="w-full"
              variant="secondary"
            >
              <ArrowRightLeft className="mr-2 h-4 w-4" />
              Apply to Deficit
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bank Entries Table */}
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle>Banking History</CardTitle>
          <CardDescription>All banking transactions for {selectedShip}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Entry ID</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shipBankEntries.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                      No banking transactions yet
                    </TableCell>
                  </TableRow>
                ) : (
                  shipBankEntries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">{entry.id}</TableCell>
                      <TableCell>{entry.year}</TableCell>
                      <TableCell className="text-right">
                        {entry.amountGco2eq.toFixed(2)} tCO₂eq
                      </TableCell>
                      <TableCell>
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant="default" className="bg-success">
                          Banked
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BankingTab;
