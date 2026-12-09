import { useEffect, useMemo, useState } from "react";
import {
  Banknote,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
} from "lucide-react";
import {
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  Bar,
  BarChart,
  LineChart,
} from "recharts";
import { api } from "../../lib/api";

interface Client {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
}

interface OrderItem {
  id: number;
  productId: number;
  quantity: number | string;
  product?: Product;
}

interface Order {
  id: number;
  totalPrice: number | string;
  createdAt: string;
  clientId?: number;
  client?: Client;
  items?: OrderItem[];
}

interface MonthData {
  key: string;
  month: string;
  revenue: number;
  entries: number;
  exits: number;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

const formatCompactCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

const formatNumber = (value: number) =>
  new Intl.NumberFormat("pt-BR").format(value);

const toNumber = (value: number | string | undefined) => {
  const result = Number(value ?? 0);
  return Number.isFinite(result) ? result : 0;
};

const getMonthKey = (value?: string) => {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

const createMonths = (): MonthData[] => {
  const now = new Date();

  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);

    return {
      key: getMonthKey(date.toISOString()) ?? "",
      month: new Intl.DateTimeFormat("pt-BR", {
        month: "short",
      })
        .format(date)
        .replace(".", ""),
      revenue: 0,
      entries: 0,
      exits: 0,
    };
  });
};

const ChartCard = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
    {children}
  </section>
);

export const HomePage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      setIsLoading(true);
      setError("");

      try {
        const [ordersResponse, clientsResponse, productsResponse] =
          await Promise.all([
            api.get<Order[]>("/order"),
            api.get<Client[]>("/client"),
            api.get<Product[]>("/product"),
          ]);

        if (!active) return;

        setOrders(ordersResponse.data);
        setClients(clientsResponse.data);
        setProducts(productsResponse.data);
      } catch {
        if (active) {
          setError("Não foi possível carregar os dados do dashboard.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const totalRevenue = useMemo(
    () =>
      orders.reduce((total, order) => total + toNumber(order.totalPrice), 0),
    [orders],
  );

  const averageTicket = orders.length ? totalRevenue / orders.length : 0;

  const monthlyData = useMemo(() => {
    const months = createMonths();
    const monthMap = new Map(months.map((month) => [month.key, month]));

    for (const order of orders) {
      const key = getMonthKey(order.createdAt);
      const month = key ? monthMap.get(key) : undefined;

      if (month) {
        month.revenue += toNumber(order.totalPrice);
      }
    }

    return months;
  }, [orders]);

  const topProducts = useMemo(() => {
    const productMap = new Map<number, { name: string; quantity: number }>();

    for (const order of orders) {
      for (const item of order.items ?? []) {
        const productId = item.productId ?? item.product?.id;

        if (!productId) continue;

        const current = productMap.get(productId);

        productMap.set(productId, {
          name:
            item.product?.name ??
            products.find((product) => product.id === productId)?.name ??
            `Produto #${productId}`,
          quantity: (current?.quantity ?? 0) + toNumber(item.quantity),
        });
      }
    }

    return Array.from(productMap.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }, [orders, products]);

  const topClients = useMemo(() => {
    const clientMap = new Map<number, { name: string; revenue: number }>();

    for (const order of orders) {
      const clientId = order.clientId ?? order.client?.id;

      if (!clientId) continue;

      const current = clientMap.get(clientId);

      clientMap.set(clientId, {
        name:
          order.client?.name ??
          clients.find((client) => client.id === clientId)?.name ??
          `Cliente #${clientId}`,
        revenue: (current?.revenue ?? 0) + toNumber(order.totalPrice),
      });
    }

    return Array.from(clientMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [orders, clients]);

  const cards = [
    {
      title: "Faturamento",
      value: formatCurrency(totalRevenue),
      description: "Valor total dos pedidos",
      icon: Banknote,
      iconClass: "bg-green-100 text-green-600",
    },
    {
      title: "Pedidos",
      value: formatNumber(orders.length),
      description: "Pedidos cadastrados",
      icon: ShoppingCart,
      iconClass: "bg-blue-100 text-blue-600",
    },
    {
      title: "Ticket médio",
      value: formatCurrency(averageTicket),
      description: "Valor médio por pedido",
      icon: TrendingUp,
      iconClass: "bg-purple-100 text-purple-600",
    },
    {
      title: "Clientes",
      value: formatNumber(clients.length),
      description: "Clientes cadastrados",
      icon: Users,
      iconClass: "bg-orange-100 text-orange-600",
    },
    {
      title: "Produtos",
      value: formatNumber(products.length),
      description: "Produtos cadastrados",
      icon: Package,
      iconClass: "bg-indigo-100 text-indigo-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-68px)] items-center justify-center">
        <span className="text-sm text-gray-500">Carregando dashboard...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        role="alert"
      >
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-500">
          Acompanhe os principais indicadores do seu StockFlow.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                  {card.title}
                </span>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg ${card.iconClass}`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <p className="mt-4 text-2xl font-bold text-gray-900">
                {card.value}
              </p>

              <p className="mt-1 text-xs text-gray-500">{card.description}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartCard
          title="Principais clientes"
          description="Os cinco clientes com maior volume financeiro em pedidos."
        >
          {topClients.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={topClients}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e5e7eb"
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  tickFormatter={(value) =>
                    formatCompactCurrency(Number(value))
                  }
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar
                  dataKey="revenue"
                  name="Total em pedidos"
                  fill="#8b5cf6"
                  radius={[0, 5, 5, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-sm text-gray-400">
              Ainda não há pedidos associados a clientes.
            </div>
          )}
        </ChartCard>

        <ChartCard
          title="Produtos mais vendidos"
          description="Os cinco produtos com maior quantidade vendida."
        >
          {topProducts.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={topProducts}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e5e7eb"
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value) =>
                    `${formatNumber(Number(value))} unidades`
                  }
                />
                <Bar
                  dataKey="quantity"
                  name="Quantidade"
                  fill="#2563eb"
                  radius={[0, 5, 5, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-sm text-gray-400">
              Ainda não há produtos vendidos.
            </div>
          )}
        </ChartCard>
      </div>
      <div className="grid grid-cols-1">
        <ChartCard
          title="Faturamento por período"
          description="Evolução do faturamento nos últimos seis meses."
        >
          {monthlyData.some((item) => item.revenue > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={monthlyData}
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e5e7eb"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  tickFormatter={(value) =>
                    formatCompactCurrency(Number(value))
                  }
                  width={75}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                  labelStyle={{ color: "#111827" }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Faturamento"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#2563eb" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-sm text-gray-400">
              Nenhum faturamento registrado no período.
            </div>
          )}
        </ChartCard>
      </div>
    </div>
  );
};

export default HomePage;
