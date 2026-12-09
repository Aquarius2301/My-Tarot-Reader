import { Table } from "antd";
import type { ColumnsType, TableProps } from "antd/es/table";
import type { GetAllShopPackagesItem } from "@/types";

export interface ShopPackageTableProps {
  columns: ColumnsType<GetAllShopPackagesItem>;
  dataSource: GetAllShopPackagesItem[];
  loading?: boolean;
}

export function ShopPackageTable({
  columns,
  dataSource,
  loading = false,
}: ShopPackageTableProps) {
  const tableProps: TableProps<GetAllShopPackagesItem> = {
    rowKey: "id",
    columns,
    dataSource,
    loading,
    pagination: false,
    scroll: { x: "max-content" },
  };

  return <Table {...tableProps} />;
}