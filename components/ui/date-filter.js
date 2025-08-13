import { Select, TextInput } from "@mantine/core"
import { useState, useEffect } from "react"
import {
  formatISO,
  startOfToday,
  endOfToday,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfQuarter,
  endOfQuarter,
  startOfYear,
  endOfYear,
} from "date-fns"
import { IconSearch } from "@tabler/icons-react"

export default function DateFilter({ onDateChange, className = "", src=null }) {
  const [period, setPeriod] = useState("custom")
  const [startDate, setStartDate] = useState(formatISO(startOfToday(), { representation: 'date' }))
  const [endDate, setEndDate] = useState(formatISO(endOfToday(), { representation: 'date' }))
  const [showCustom, setShowCustom] = useState(false)
  const [product, setProduct] = useState("ALL")
  const [customer, setCustomer] = useState("ALL")
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (period !== 'custom') {
      const today = new Date()
      let start, end

      switch (period) {
        case 'daily':
          start = startOfToday()
          end = endOfToday()
          break
        case 'weekly':
          start = startOfWeek(today, { weekStartsOn: 1 })
          end = endOfWeek(today, { weekStartsOn: 1 })
          break
        case 'monthly':
          start = startOfMonth(today)
          end = endOfMonth(today)
          break
        case 'quarterly':
          start = startOfQuarter(today)
          end = endOfQuarter(today)
          break
        case 'yearly':
          start = startOfYear(today)
          end = endOfYear(today)
          break
      }

      const s = formatISO(start, { representation: 'date' })
      const e = formatISO(end, { representation: 'date' })
      setStartDate(s)
      setEndDate(e)
      if (onDateChange) onDateChange(s, e, period)
      setShowCustom(false)
    } else {
      setShowCustom(true)
    }
  }, [period])

  function handlePeriodChange(value) {
    setPeriod(value)
  }

  function applyCustom() {
    if (startDate && endDate && onDateChange) {
      onDateChange(startDate, endDate, 'custom')
    }
  }

  return (
    <div className={`bg-white rounded-xl p-4 shadow-sm ${className}`}>
      

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 w-full">
  <div className="flex flex-col w-full">
    <TextInput
      leftSection={<IconSearch size={16} />}
      value={search}
      onChange={(event) => setSearch(event)}
      variant="filled"
      label="Search"
      radius="md"
      placeholder="Search here..."
    />
  </div>

  {showCustom && (
    <>
      <div className="flex flex-col w-full">
        <label className="text-sm font-medium text-gray-700 mb-1">From:</label>
        <TextInput
          type="date"
          radius="md"
          variant="filled"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>
      <div className="flex flex-col w-full">
        <label className="text-sm font-medium text-gray-700 mb-1">To:</label>
        <TextInput
          type="date"
          radius="md"
          variant="filled"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>
    </>
  )}

  <div className="flex flex-col w-full">
    <Select
      value={period}
      onChange={handlePeriodChange}
      variant="filled"
      label="Period"
      radius="md"
      data={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
        { value: "quarterly", label: "Quarterly" },
        { value: "yearly", label: "Yearly" },
        { value: "custom", label: "Custom" },
      ]}
    />
  </div>

  {src !== "customers" && (
    <div className="flex flex-col w-full">
      <Select
        value={product}
        onChange={setProduct}
        variant="filled"
        label="Product"
        radius="md"
        clearable
        data={[
          { value: "ALL", label: "All Products" },
          { value: "SA", label: "Salary Advance" },
          { value: "IDF", label: "Invoice Discounting" },
          { value: "LPO", label: "Revolving Fund" },
          { value: "BA", label: "Business Advance" },
          { value: "LB", label: "Logbook Loans" },
          { value: "MOU", label: "Non-MOU Loans" },
        ]}
      />
    </div>
  )}

  {src === "customers" && (
    <div className="flex flex-col w-full">
      <Select
        value={customer}
        onChange={setCustomer}
        variant="filled"
        label="Customer Type"
        radius="md"
        clearable
        data={[
          { value: "ALL", label: "All Customers" },
          { value: "PE", label: "Partner Employee" },
          { value: "PS", label: "Partner Supplier" },
        ]}
      />
    </div>
  )}
</div>


    </div>
  )
}
