import { Separator } from "@/components/ui/separator";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold">Seller Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your products and view your store's performance.
        </p>
      </div>
      <Separator className="mb-8" />
      {children}
    </div>
  );
}
