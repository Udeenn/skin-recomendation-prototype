import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Users,
  Package,
  MessageCircle,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Pengguna",
      value: "10,234",
      change: "+12.5%",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Analisis Aktif",
      value: "50,123",
      change: "+8.2%",
      icon: Activity,
      color: "text-secondary",
    },
    {
      title: "Bahan",
      value: "324",
      change: "+5",
      icon: Package,
      color: "text-green-600",
    },
    {
      title: "Umpan Balik",
      value: "1,234",
      change: "+23",
      icon: MessageCircle,
      color: "text-orange-600",
    },
  ];

  const analysisData = [
    { month: "Jan", count: 3200 },
    { month: "Feb", count: 3800 },
    { month: "Mar", count: 4200 },
    { month: "Apr", count: 4600 },
    { month: "May", count: 5100 },
    { month: "Jun", count: 5500 },
  ];

  const userGrowthData = [
    { month: "Jan", users: 7500 },
    { month: "Feb", users: 8200 },
    { month: "Mar", users: 8900 },
    { month: "Apr", users: 9300 },
    { month: "May", users: 9800 },
    { month: "Jun", users: 10234 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold">Dasbor Admin</h1>
            <p className="text-muted-foreground">
              Ikhtisar analitik platform dan kinerja
            </p>
          </div>

          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">
                          {stat.title}
                        </p>
                        <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                        <p className="mt-1 flex items-center gap-1 text-sm text-green-600">
                          <TrendingUp className="h-3 w-3" />
                          {stat.change}
                        </p>
                      </div>
                      <div className={`rounded-lg bg-accent p-3`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Analysis Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Analisis Kulit</CardTitle>
                <CardDescription>
                  Penyelesaian analisis kulit bulanan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analysisData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#7C3AED" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* User Growth */}
            <Card>
              <CardHeader>
                <CardTitle>Pertumbuhan Pengguna</CardTitle>
                <CardDescription>
                  Total pengguna terdaftar dari waktu ke waktu
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="users"
                      stroke="#7C3AED"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Kegiatan Terbaru</CardTitle>
              <CardDescription>
                Peristiwa platform dan tindakan pengguna terbaru
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    action: "Pengguna baru terdaftar",
                    user: "sarah.j@example.com",
                    time: "2 menit yang lalu",
                  },
                  {
                    action: "Analisis kulit selesai",
                    user: "john.d@example.com",
                    time: "15 menit yang lalu",
                  },
                  {
                    action: "Umpan balik dikirim",
                    user: "emma.w@example.com",
                    time: "1 jam yang lalu",
                  },
                  {
                    action: "Bahan baru ditambahkan",
                    user: "Admin",
                    time: "3 jam yang lalu",
                  },
                  {
                    action: "Rekomendasi produk dilihat",
                    user: "mike.r@example.com",
                    time: "4 jam yang lalu",
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b pb-3 last:border-b-0"
                  >
                    <div>
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.user}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
