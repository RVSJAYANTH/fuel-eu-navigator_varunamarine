import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ship, GitCompare, PiggyBank, Users } from "lucide-react";
import RoutesTab from "@/components/dashboard/RoutesTab";
import CompareTab from "@/components/dashboard/CompareTab";
import BankingTab from "@/components/dashboard/BankingTab";
import PoolingTab from "@/components/dashboard/PoolingTab";

const Index = () => {
  const [activeTab, setActiveTab] = useState("routes");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-soft">
        <div className="container flex h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-ocean">
              <Ship className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">FuelEU Maritime</h1>
              <p className="text-xs text-muted-foreground">Compliance Dashboard</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Compliance Management</h2>
          <p className="text-muted-foreground">
            Monitor routes, compare performance, manage banking, and create pooling arrangements
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 h-auto p-1 bg-muted/50">
            <TabsTrigger 
              value="routes" 
              className="flex items-center gap-2 data-[state=active]:gradient-ocean data-[state=active]:text-white"
            >
              <Ship className="h-4 w-4" />
              <span className="hidden sm:inline">Routes</span>
            </TabsTrigger>
            <TabsTrigger 
              value="compare"
              className="flex items-center gap-2 data-[state=active]:gradient-ocean data-[state=active]:text-white"
            >
              <GitCompare className="h-4 w-4" />
              <span className="hidden sm:inline">Compare</span>
            </TabsTrigger>
            <TabsTrigger 
              value="banking"
              className="flex items-center gap-2 data-[state=active]:gradient-ocean data-[state=active]:text-white"
            >
              <PiggyBank className="h-4 w-4" />
              <span className="hidden sm:inline">Banking</span>
            </TabsTrigger>
            <TabsTrigger 
              value="pooling"
              className="flex items-center gap-2 data-[state=active]:gradient-ocean data-[state=active]:text-white"
            >
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Pooling</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="routes" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <RoutesTab />
          </TabsContent>

          <TabsContent value="compare" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CompareTab />
          </TabsContent>

          <TabsContent value="banking" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <BankingTab />
          </TabsContent>

          <TabsContent value="pooling" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PoolingTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
