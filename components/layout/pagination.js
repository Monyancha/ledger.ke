"use client";

import { Pagination as MantinePagination, Select } from "@mantine/core";

export default function Pagination({
  page = 1,
  pageSize = 10,
  totalItems = 0,
  onPageChange,
  onPageSizeChange,
}) {
  const totalPages = Math.ceil(totalItems / pageSize);

  // Calculate current shown items
  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  const pageSizeOptions = [
    { value: '10', label: '10' },
    { value: '20', label: '20' },
    { value: '50', label: '50' },
    { value: '100', label: '100' },
    { value: '200', label: '200' },
    { value: '500', label: '500' },
    { value: '1000', label: '1000' },
    { value: '2000', label: '2000' },
    { value: '5000', label: '5000' },
    { value: '10000', label: '10000' },
  ];

//   if (totalPages <= 1) return null; // Hide if only one page

  return (
    <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Left side - Records info and page size selector */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="text-sm text-gray-600">
          Showing {startItem} to {endItem} of {totalItems} records
        </div>
        {onPageSizeChange && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show:</span>
            <Select
              value={String(pageSize)}
              onChange={(value) => onPageSizeChange(Number(value))}
              data={pageSizeOptions}
              size="xs"
              w={80}
              radius="md"
              variant="filled"
            />
            <span className="text-sm text-gray-600">entries</span>
          </div>
        )}
      </div>

      {/* Right side - Pagination */}
      <MantinePagination
        total={totalPages}
        value={page}
        onChange={onPageChange}
        color="#a33da1"
        radius="md"
        size="md"
        boundaries={1}
        withEdges
      />
    </div>
  );
}
