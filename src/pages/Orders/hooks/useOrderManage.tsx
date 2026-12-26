import { useEffect, useState, type JSX } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Package, Truck, CheckCircle, XCircle, Clock } from "lucide-react";

import type { Order, OrderStatus } from "@/types/orderManage";

export const statusConfig: Record<
  OrderStatus,
  {
    label: string;
    bg: string;
    text: string;
    hoverBg: string;
    icon: JSX.Element;
  }
> = {
  placed: {
    label: "Placed",
    bg: "",
    text: "text-sky-800",
    hoverBg: "hover:bg-sky-50",
    icon: <Clock className="h-5 w-5" />,
  },
  processing: {
    label: "Processing",
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    hoverBg: "hover:bg-yellow-50",
    icon: <Package className="h-5 w-5" />,
  },
  shipping: {
    label: "Shipping",
    bg: "bg-purple-100",
    text: "text-purple-800",
    hoverBg: "hover:bg-purple-50",
    icon: <Truck className="h-5 w-5" />,
  },
  delivered: {
    label: "Delivered",
    bg: "bg-green-100",
    text: "text-green-800",
    hoverBg: "hover:bg-green-50",
    icon: <CheckCircle className="h-5 w-5" />,
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-red-100",
    text: "text-red-800",
    hoverBg: "hover:bg-red-50",
    icon: <XCircle className="h-5 w-5" />,
  },
};

export default function useOrderManage() {
  const { orderId } = useParams();
  const API = import.meta.env.VITE_API_URL;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await axios.get(`${API}/v1/orders/admin/order/${orderId}`, {
        withCredentials: true,
      });

      setOrder(res.data.order);
    } catch {
      toast.error("Failed to load order");
    } finally {
      setLoading(false);
    }
  }

  const [isUpdating, setIsUpdating] = useState(false);

  async function updateStatus(status: OrderStatus) {
    setIsUpdating(true);

    try {
      await axios.put(
        `${API}/v1/orders/update-status/${orderId}`,
        { status },
        { withCredentials: true },
      );

      toast.success("Order status updated successfully");
      await load();
    } catch {
      toast.error("Failed to update order status");
    } finally {
      setIsUpdating(false);
    }
  }
  useEffect(() => {
    load();
  }, []);

  return {
    order,
    isUpdating,
    loading,
    updateStatus,
    statusConfig,
    API,
  };
}
