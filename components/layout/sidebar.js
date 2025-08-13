"use client"

import { 
  IconChartBar, 
  IconChartPie, 
  IconHome,
  IconUser,
  IconUsers,
  IconBuilding,
  IconCreditCard,
  IconReceipt,
  IconFileText,
  IconCalculator,
  IconCoin,
  IconTruck,
  IconPackage,
  IconShoppingCart,
  IconFileInvoice,
  IconClipboardList,
  IconSettings,
  IconCalendar,
  IconDatabase,
  IconMail,
  IconBell,
  IconCash,
  IconWallet,
  IconBuildingBank,
  IconMoneybag,
  IconTrendingUp,
  IconChevronDown,
  IconChevronRight,
  IconScale,
  IconReport,
  IconNotes,
  IconTags,
  IconCategory,
  IconRuler,
  IconListDetails,
  IconContract,
  IconGift,
  IconFileCheck,
  IconFileMinus,
  IconFilePlus,
  IconPercentage,
  IconMapPin,
  IconPhone,
  IconUserCheck
} from "@tabler/icons-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import React from "react"
import { useSession } from "next-auth/react"

export default function Sidebar({
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse,
}) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState([])
  const { data: session } = useSession()

  const role = session?.user?.role || "Guest"

  // Create menu sections based on role
  const menuSections = [
    // Dashboard section
    {
      title: "Dashboard",
      items: [
        {
          title: "Dashboard",
          icon: <IconHome size={20} />,
          href: "/dashboard",
        },
      ]
    },

    // User Management
     {
      title: "Users",
      items: [
        {
          title: "Users",
          icon: <IconUsers size={20} />,
          href: "#",
          subItems: [
            { title: "Customers", href: "/customers" },
            { title: "Vendors", href: "/suppliers" },
            { title: "Users", href: "/user-management" },
            { title: "Roles", href: "/roles-permissions" },
          ],
        },
      ]
    },

    // Sales & Income
    {
      title: "Sales",
      items: [
        {
          title: "Sales",
          icon: <IconFileInvoice size={20} />,
          href: "#",
          subItems: [
            { title: "Invoices", href: "/sales/invoices" },
            { title: "Quotations", href: "/quotations" },
            { title: "Recurring", href: "/recurring-invoices" },
            { title: "Credit Notes", href: "/credit-notes" },
            { title: "Payments", href: "/payments" },
          ],
        },
      ]
    },

    // Expenses & Payments //IconCalculator
  {
      title: "Expenses",
      items: [
        {
          title: "Expenses",
          icon: <IconCalculator size={20} />,
          href: "#",
          subItems: [
            { title: "Expenses", href: "/expenses" },
            { title: "Recurring", href: "/recurring-expenses" },
            { title: "Payments", href: "/purchase-payments" },
          ],
        },
      ]
    },

    // Purchases & Expenses
    {
      title: "Purchases",
      items: [
        {
          title: "Purchases",
          icon: <IconClipboardList size={20} />,
          href: "#",
          subItems: [
            { title: "Purchase Orders", href: "/purchase-orders" },
            { title: "Bills & Purchases", href: "/purchases/bills" },
          ],
        },
      ]
    },

     // Double Entry
    {
      title: "Double Entry",
      items: [
        {
          title: "Accounting",
          icon: <IconScale size={20} />,
          href: "#",
          subItems: [
            { title: "Chart of Accounts", href: "/chart-of-accounts" },
            { title: "Journal Entries", href: "/journal-entries" },
            { title: "General Ledger", href: "/general-ledger" },
            { title: "Balance Sheet", href: "/balance-sheet" },
            { title: "Trial Balance", href: "/trial-balance" },
          ],
        },
      ]
    },

    // Banking & Cash
    {
      title: "Banking",
      items: [
        {
          title: "Banking",
          icon: <IconWallet size={20} />,
          href: "#",
          subItems: [
            { title: "Bank Accounts", href: "/banking" },
            { title: "Cash Management", href: "/cash-management" },
          ],
        },
      ]
    },

    // Inventory (if needed)
    {
      title: "Inventory",
      items: [
        {
          title: "Inventory",
          icon: <IconPackage size={20} />,
          href: "#",
          subItems: [
            { title: "Inventory Items", href: "/inventory-items" },
            { title: "Stock Management", href: "/inventory-stock" },
          ],
        },
      ]
    },

    // Reports
    {
      title: "Reports",
      items: [
        {
          title: "Financial Reports",
          icon: <IconReport size={20} />,
          href: "#",
          subItems: [
            { title: "Transaction", href: "/reports/transaction" },
            { title: "Account Statement", href: "/reports/account-statement" },
            { title: "Income Summary", href: "/reports/income-summary" },
            { title: "Expense Summary", href: "/reports/expense-summary" },
            { title: "Income VS Expense", href: "/reports/income-vs-expense" },
            { title: "Tax Summary", href: "/reports/tax-summary" },
            { title: "Cash Flow", href: "/cash-flow" },
            { title: "Invoice Summary", href: "/reports/invoice-summary" },
            { title: "Bill Summary", href: "/reports/bill-summary" },
            { title: "Product Stock", href: "/reports/product-stock" },
            { title: "Profit & Loss", href: "/reports/profit-loss" },
            { title: "Balance Sheet", href: "/balance-sheet" },
          ],
        },
      ]
    },

    // Constants
    {
      title: "Constants",
      items: [
        {
          title: "Constants",
          icon: <IconSettings size={20} />,
          href: "#",
          subItems: [
            { title: "Taxes", href: "/constants/taxes" },
            { title: "Categories", href: "/constants/category" },
            { title: "Units", href: "/constants/unit" },
          ],
        },
      ]
    },

    // Settings & Administration
    {
      title: "Settings",
      items: [
        {
          title: "Settings",
          icon: <IconSettings size={20} />,
          href: "/company-settings",
        },
      ]
    }
  ]

  // Allow multiple menus to be expanded, toggle individual menus:
  const toggleExpanded = (title) => {
    if (isCollapsed) return
    setExpandedItems((prev) =>
      prev.includes(title) 
        ? prev.filter(item => item !== title) 
        : [...prev, title]
    )
  }

  // Auto-expand parent menu if child is active
  React.useEffect(() => {
    menuSections.forEach(section => {
      section.items.forEach(item => {
        if (item.subItems) {
          const hasActiveChild = item.subItems.some(subItem => pathname === subItem.href)
          if (hasActiveChild && !expandedItems.includes(item.title)) {
            setExpandedItems(prev => [...prev, item.title])
          }
        }
      })
    })
  }, [pathname])

  const sidebarWidth = isCollapsed ? "w-26" : "w-64"

  return (
    <>
      <div
        className={`
          fixed top-0 left-0 z-40 ${sidebarWidth} h-full transform transition-all duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        `}
        style={{
          background: 'linear-gradient(135deg, #a33da1 0%, #ff6900 100%)'
        }}
      >
        <div className="flex flex-col h-full custom-scrollbar overflow-y-auto">

          {/* Logo & Collapse */}
          <div className="p-6 border-b border-white/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <IconCalculator size={24} className="text-white" />
              </div>
              {!isCollapsed && (
                <div className="text-white">
                  <h2 className="text-lg font-bold">Ledger.ke</h2>
                  <p className="text-xs text-white/70">Ai Powered Accounting</p>
                </div>
              )}
            </div>
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex absolute top-6 -right-3 w-6 h-6 bg-white rounded-full items-center justify-center shadow-sm hover:shadow-md transition-all duration-200"
            >
              <svg
                className={`w-3 h-3 text-gray-600 transition-transform duration-200 ${
                  isCollapsed ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <div className={`flex-1 py-3 ${isCollapsed ? 'px-1' : 'px-4'}`}>
            <nav className="space-y-2">
              {menuSections.map((section) => (
                <div key={section.title} className="mb-6">
                  {/* Section Title */}
                  {!isCollapsed && (
                    <div className="px-4 py-2 text-xs font-semibold text-white/60 uppercase tracking-wider">
                      {section.title}
                    </div>
                  )}
                  {/* Section Items */}
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const hasActiveChild = item.subItems?.some(subItem => pathname === subItem.href) || false;
                      const isActive = !item.subItems && (pathname === item.href || pathname.startsWith(item.href + "/"));
                      const isExpanded = expandedItems.includes(item.title);
                      const hasSubItems = !!item.subItems?.length;
                      
                      return (
                        <div key={item.title}>
                          {hasSubItems ? (
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                if (!isCollapsed) {
                                  toggleExpanded(item.title);
                                }
                              }}
                              className={`
                                flex items-center w-full ${isCollapsed ? 'px-1 py-3' : 'px-2 py-3'} rounded-xl text-sm font-medium transition-all duration-200 group
                                text-white/80 hover:bg-white/10 hover:text-white ${isCollapsed ? 'justify-center' : 'justify-start'}
                              `}
                              title={isCollapsed ? item.title : ""}
                            >
                              {item.icon}
                              {!isCollapsed && (
                                <div className="flex items-center flex-1">
                                  <span className="ml-3">{item.title}</span>
                                  {hasSubItems && (
                                    <svg
                                      className={`w-4 h-4 ml-auto transition-transform ${
                                        isExpanded ? "rotate-180" : ""
                                      }`}
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                  )}
                                </div>
                              )}
                            </button>
                          ) : (
                            <Link
                              href={item.href}
                              onClick={() => onClose()}
                              className={`
                                flex items-center w-full ${isCollapsed ? 'px-1 py-3' : 'px-2 py-3'} rounded-xl text-sm font-medium transition-all duration-200 group
                                ${isActive ? "bg-white/20 text-white shadow-sm backdrop-blur-sm" : "text-white/80 hover:bg-white/10 hover:text-white"} ${isCollapsed ? 'justify-center' : 'justify-start'}
                              `}
                              title={isCollapsed ? item.title : ""}
                            >
                              {item.icon}
                              {!isCollapsed && (
                                <div className="flex items-center flex-1">
                                  <span className="ml-3">{item.title}</span>
                                </div>
                              )}
                            </Link>
                          )}
                          {hasSubItems && isExpanded && !isCollapsed && (
                            <div className="ml-6 mt-2 space-y-1">
                              {item.subItems.map((subItem) => (
                                <Link
                                  key={subItem.href}
                                  href={subItem.href}
                                  className={`
                                    flex items-center px-4 py-2 text-sm w-full rounded-xl transition-all duration-200
                                    ${
                                      pathname === subItem.href
                                        ? "bg-white/20 text-white"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                    }
                                  `}
                                >
                                  <div className="w-2 h-2 bg-white/50 rounded-full mr-3 flex-shrink-0"></div>
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          {/* Footer */}
          {!isCollapsed && (
            <div className="p-4 border-t border-white/20">
              <div className="text-xs text-white/60 text-center">
                <p>Ledger.ke Accounting System</p>
                <p>Version 3.0.0</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
