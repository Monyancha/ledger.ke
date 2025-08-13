"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isCollapsed: boolean
  onToggleCollapse: () => void
}

const menuItems = [
  {
    title: "Dashboard",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
      </svg>
    ),
    href: "#",
    subItems: [
      { title: "Overview", href: "/dashboard" },
      { title: "Loans Portfolio", href: "/dashboard/loans" },
      { title: "Customer Insights", href: "/dashboard/customers" },
      // { title: "Revenue & Profitability", href: "/dashboard/revenue" },
      { title: "Payment Analysis", href: "/dashboard/payments" },
    ],
  },

  {
    title: "Loan Management",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
       <path
         strokeLinecap="round"
       strokeLinejoin="round"
        strokeWidth={2}
        d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
    ),
    href: "#",
    subItems: [
      { title: "Loan Approvals", href: "/loans" },
      { title: "IDF Remittance", href: "/loans/idf-remittance" },
      // { title: "Business Advance", href: "/loans/business-advance" },
      // { title: "Logbook Loans", href: "/loans/logbook" },
      // { title: "Revolving Fund", href: "/loans/revolving-fund" },
    ],
  },

   {
    title: "Reconciliations",
    icon: (
       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
    ),
    href: "#",
    subItems: [
      { title: "Disbursements", href: "/recons/disbursements" },
      { title: "Collections", href: "/recons/collections" },
      // { title: "Business Advance", href: "/loans/business-advance" },
      // { title: "Logbook Loans", href: "/loans/logbook" },
      // { title: "Revolving Fund", href: "/loans/revolving-fund" },
    ],
  },

  // {
  //   title: "Loan Management",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
  //       />
  //     </svg>
  //   ),
  //   href: "/loans",
  //   subItems: [
  //     { title: "Loan Approvals", href: "/loans/salary-advance" },
  //     { title: "IDF Remittance", href: "/loans/invoice-discounting" },
  //     // { title: "Business Advance", href: "/loans/business-advance" },
  //     // { title: "Logbook Loans", href: "/loans/logbook" },
  //     // { title: "Revolving Fund", href: "/loans/revolving-fund" },
  //   ],
  // },
  // {
  //   title: "Customers",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
  //       />
  //     </svg>
  //   ),
  //   href: "/customers",
  //   subItems: [
  //     { title: "Partner Employees", href: "/customers/partner-employees" },
  //     // { title: "Partner Suppliers", href: "/customers/partner-suppliers" },
  //     // { title: "Partners", href: "/customers/partners" },
  //   ],
  // },
  // {
  //   title: "Collections",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
  //       />
  //     </svg>
  //   ),
  //   href: "/payments",
  // },
  // {
  //   title: "Disbursements",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
  //       />
  //     </svg>
  //   ),
  //   href: "/disbursements",
  // },
  // {
  //   title: "Overdue",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
  //       />
  //     </svg>
  //   ),
  //   href: "/overdue",
  // },
  // {
  //   title: "IDF Remittance",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
  //       />
  //     </svg>
  //   ),
  //   href: "/idf-remittance",
  // },
  // {
  //   title: "Communications",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
  //       />
  //     </svg>
  //   ),
  //   href: "/communications",
  //   subItems: [
  //     { title: "SMS Templates", href: "/communications/sms" },
  //     { title: "Email Templates", href: "/communications/email" },
  //   ],
  // },
  {
    title: "Reports",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    href: "/reports",
  },

]

export default function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpanded = (title: string) => {
    if (isCollapsed) return
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  const sidebarWidth = isCollapsed ? "w-26" : "w-62"

  return (
    <>
      {/* Sidebar - Fixed positioning */}
      <div
        className={`
        fixed top-0 left-0 z-40 ${sidebarWidth} h-full gradient-sidebar transform transition-all duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      >
        <div className="flex flex-col h-full custom-scrollbar overflow-y-auto">
          {/* Logo Section */}
          <div className="p-6 border-b border-white/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Image src="/images/favicon.png" alt="Ledger.ke Logo" width={70} height={70}  />
              </div>
              {!isCollapsed && (
                <div>
                  {/* <h1 className="text-xl font-bold text-white">Ledger.ke</h1>
                  <p className="text-xs text-white/70">Management Dashboard</p> */}
                  <Image src="/images/logo.png" alt="Ledger.ke Logo" style={{ borderRadius: "0.5rem" }} width={140} height={20}  />
                </div>
              )}
            </div>
            {/* Collapse Toggle - Desktop only */}
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex absolute top-6 -right-3 w-6 h-6 bg-white rounded-full items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <svg
                className={`w-3 h-3 text-gray-600 transition-transform duration-200 ${isCollapsed ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <div className="flex-1 px-4 py-6">
            <nav className="space-y-2">
              {menuItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                const isExpanded = expandedItems.includes(item.title)
                const hasSubItems = item.subItems && item.subItems.length > 0

                return (
                  <div key={item.title}>
                    <div className="flex items-center">
                        <Link
                        href={item?.href}
                        onClick={() => {
                          if (hasSubItems && !isCollapsed) {
                            toggleExpanded(item.title)
                          } else {
                            onClose()
                          }
                        }}
                        className={`
                          flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
                          ${isActive ? "bg-white/20 text-white shadow-lg backdrop-blur-sm" : "text-white/80 hover:bg-white/10 hover:text-white"}
                          ${isCollapsed ? "justify-center" : ""}
                        `}
                        title={isCollapsed ? item?.title : ""}
                      >
                        {item.icon}
                        {!isCollapsed && (
                          <div className="flex items-center flex-1">
                            <span className="ml-3">{item.title}</span>
                            {hasSubItems && (
                              <svg
                                className={`w-4 h-4 ml-auto transition-transform ${isExpanded ? "rotate-180" : ""}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            )}
                          </div>
                        )}
                      </Link>

                    </div>

                    {hasSubItems && isExpanded && !isCollapsed && (
                      <div className="ml-6 mt-2 space-y-1">
                        {item.subItems?.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={`
                              block px-4 py-2 text-sm w-full rounded-xl transition-all duration-200
                              ${
                                pathname === subItem.href
                                  ? "bg-white/20 text-white"
                                  : "text-white/70 hover:bg-white/10 hover:text-white"
                              }
                            `}
                            onClick={() => onClose()}
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>
          </div>

          {/* Footer */}
          {!isCollapsed && (
            <div className="p-4 border-t border-white/20">
              <div className="text-xs text-white/60 text-center">
                <p>Ledger.ke Dashboard</p>
                <p>Version 3.0.0</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
