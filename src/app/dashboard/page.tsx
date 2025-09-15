import Link from "next/link";
import { getProductsBySeller } from "@/lib/data";
import type { Product, ProductStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";

// In a real app, this would come from an authentication context
const FAKE_SELLER_ID = "seller-1";

const statusVariantMap: Record<ProductStatus, "default" | "secondary" | "destructive"> = {
    approved: "default",
    pending: "secondary",
    rejected: "destructive",
}

export default function DashboardPage() {
  const products = getProductsBySeller(FAKE_SELLER_ID);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Your Products</CardTitle>
            <CardDescription>
                A list of all products you have submitted.
            </CardDescription>
        </div>
        <Link href="/dashboard/submit">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Product
            </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product: Product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.title}</TableCell>
                <TableCell>${product.price.toFixed(2)}</TableCell>
                <TableCell>
                    <Badge variant={statusVariantMap[product.status]}>
                        {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
