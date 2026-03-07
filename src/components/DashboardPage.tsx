import React from 'react';
import { 
  Package, ShoppingCart, DollarSign, Truck, 
  MoreVertical, Pencil, Plus, Megaphone 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Navbar } from "./Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#FFF5E9] text-[#1A1A1A]">
      {/* Navbar - No external padding so it spans full width */}
      <Navbar />

      {/* Content Wrapper - This handles the page padding */}
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, Elena</h1>
            <p className="text-muted-foreground">Your shop is blooming today! Here's your daily summary.</p>
          </div>
          <Button className="bg-[#5C2D18] hover:bg-[#4A2413] rounded-xl px-6">
            <Plus className="mr-2 h-4 w-4" /> Add New Product
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Products" value="128" icon={<Package className="text-orange-800" />} trend="+4 new" trendColor="bg-green-100 text-green-700" />
          <StatCard title="Orders Received" value="45" icon={<ShoppingCart className="text-blue-800" />} trend="+12%" trendColor="bg-green-100 text-green-700" />
          <StatCard title="Total Revenue" value="$3,240.00" icon={<DollarSign className="text-yellow-800" />} trend="+18%" trendColor="bg-green-100 text-green-700" />
          <StatCard title="Pending Deliveries" value="12" icon={<Truck className="text-red-800" />} trend="High" trendColor="bg-red-100 text-red-700" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Product Management */}
          <Card className="lg:col-span-2 border-none shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Product Management</CardTitle>
              <Button variant="link" className="text-[#5C2D18] font-semibold">View All</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold">PRODUCT</TableHead>
                    <TableHead className="font-bold">PRICE</TableHead>
                    <TableHead className="font-bold text-right">ACTION</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <ProductRow name="Artisan Ceramic Vase" cat="Home Decor" price="$45.00" img="🏺" />
                  <ProductRow name="Linen Table Runner" cat="Kitchen & Dining" price="$32.00" img="🍽️" />
                  <ProductRow name="Soy Wax Candle Set" cat="Aromatherapy" price="$18.50" img="🕯️" />
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card className="border-none shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <MoreVertical className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent className="space-y-6">
              <OrderEntry id="#ORD-2894" user="Sara Mitchell" details="2 items • $87.00" status="PREPARING" initials="SM" />
              <OrderEntry id="#ORD-2893" user="Kate Lawson" details="1 item • $45.00" status="PENDING" initials="KL" />
              <OrderEntry id="#ORD-2892" user="Jane Hunt" details="3 items • $112.50" status="SHIPPED" initials="JH" />
              <OrderEntry id="#ORD-2891" user="Amy Reed" details="1 item • $18.50" status="DELIVERED" initials="AR" />
              <Button variant="outline" className="w-full rounded-xl mt-4 border-gray-200">View All Activity</Button>
            </CardContent>
          </Card>
        </div>

        {/* Restock Alert */}
        <Card className="bg-[#FDEBDD] border-none rounded-2xl">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="bg-[#F8D7C0] p-3 rounded-full">
                <Megaphone className="h-6 w-6 text-[#5C2D18]" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Time to restock your bestsellers!</h3>
                <p className="text-sm text-gray-600">3 of your high-demand items are running low on inventory. Restock now to avoid missing out.</p>
              </div>
            </div>
            <Button className="bg-[#5C2D18] hover:bg-[#4A2413] rounded-xl px-8">Manage Stock</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Sub-components
function StatCard({ title, value, icon, trend, trendColor }: any) {
  return (
    <Card className="border-none shadow-sm rounded-2xl">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
          <Badge className={`${trendColor} border-none font-medium`}>{trend}</Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}

function ProductRow({ name, cat, price, img }: any) {
  return (
    <TableRow>
      <TableCell className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">{img}</div>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">{cat}</p>
        </div>
      </TableCell>
      <TableCell className="font-bold">{price}</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="icon"><Pencil className="h-4 w-4 text-gray-400" /></Button>
      </TableCell>
    </TableRow>
  );
}

function OrderEntry({ id, user, details, status, initials }: any) {
  const statusColors: any = {
    PREPARING: "bg-blue-100 text-blue-600",
    PENDING: "bg-orange-100 text-orange-600",
    SHIPPED: "bg-green-100 text-green-600",
    DELIVERED: "bg-slate-100 text-slate-600"
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Avatar className="h-9 w-9 bg-slate-100 text-[10px] font-bold">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-bold">{id}</p>
          <p className="text-xs text-muted-foreground">{user} • {details}</p>
        </div>
      </div>
      <Badge className={`${statusColors[status]} border-none text-[10px] px-2 py-0`}>{status}</Badge>
    </div>
  );
}