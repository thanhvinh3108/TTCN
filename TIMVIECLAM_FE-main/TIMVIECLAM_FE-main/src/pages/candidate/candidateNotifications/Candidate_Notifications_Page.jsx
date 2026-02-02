"use client"

import { useEffect, useState, memo } from "react"
import { useNavigate } from "react-router-dom"

import useGetAllNotifycation from "@/hooks/candidate/notifycation/useGetAllNotifycation"
import useReadNotifyId from "@/hooks/candidate/notifycation/useReadNotifyId"
import useReadAllNotify from "@/hooks/candidate/notifycation/useReadAllNotify"
import useReadMultipleNotifications from "@/hooks/candidate/notifycation/useReadMultipleNotifications"
import useDeleteNotifyById from "@/hooks/candidate/notifycation/useDeleteNotifyById"
import Loading from "@/utils/Loading"
import { notify } from "@/utils/Notify"
import {
  BellIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  EnvelopeIcon,
  EnvelopeOpenIcon,
  ClockIcon
} from "@heroicons/react/24/solid"

/* ---------------------------------------------------
 * Utils
 * --------------------------------------------------*/
const formatTimeAgo = (dateString) => {
  const diff = Math.floor((Date.now() - new Date(dateString)) / 60000)
  if (diff < 1) return "Vừa xong"
  if (diff < 60) return `${diff} phút trước`
  if (diff < 1440) return `${Math.floor(diff / 60)} giờ trước`
  return `${Math.floor(diff / 1440)} ngày trước`
}
const getIconByType = (type) => {
  switch (type) {
    case "Success":
      return {
        Icon: CheckCircleIcon,
        bg: "bg-emerald-500"
      }
    case "Warning":
      return {
        Icon: ExclamationTriangleIcon,
        bg: "bg-amber-500"
      }
    case "Error":
      return {
        Icon: XCircleIcon,
        bg: "bg-rose-500"
      }
    case "Info":
    default:
      return {
        Icon: InformationCircleIcon,
        bg: "bg-blue-500"
      }
  }
}


const getTypeBadgeStyle = (type) => {
  switch (type) {
    case "Success":
      return "bg-emerald-100 text-emerald-700"
    case "Warning":
      return "bg-amber-100 text-amber-700"
    case "Error":
      return "bg-rose-100 text-rose-700"
    case "Info":
    default:
      return "bg-blue-100 text-blue-700"
  }
}

/* ---------------------------------------------------
 * Notification Item
 * --------------------------------------------------*/
const NotificationItem = memo(({ data, isSelected, onSelect, onToggleRead }) => {
  const unread = !data.isRead
  const { Icon, bg } = getIconByType(data.type)
  const badgeStyle = getTypeBadgeStyle(data.type)

  return (
    <div
      className={`
        relative group flex gap-4 p-4 md:p-5 rounded-2xl border
        transition-all duration-300
        ${
          unread
            ? "bg-gradient-to-r from-blue-50/70 via-white to-white border-blue-200 shadow-sm"
            : "bg-white border-gray-200"
        }
        hover:shadow-lg hover:-translate-y-0.5
      `}
    >
      {/* Unread dot */}
      {unread && (
        <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
      )}

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => onSelect(data.notificationID)}
        className="mt-1 w-5 h-5 rounded-md border-gray-300 text-blue-600"
      />

      {/* ICON (SVG – KHÔNG CẦN CSS THƯ VIỆN) */}
      <div
        className={`
          w-11 h-11 md:w-12 md:h-12 rounded-full
          flex items-center justify-center
          flex-shrink-0 text-white shadow-sm
          ${bg}
        `}
      >
        <Icon className="w-6 h-6" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4
          className={`font-semibold text-base md:text-lg truncate ${
            unread ? "text-gray-900" : "text-gray-700"
          }`}
        >
          {data.title}
        </h4>

        <p className="mt-1 text-sm text-gray-600 line-clamp-2">
          {data.message}
        </p>

        <div className="flex items-center gap-3 mt-3 text-xs md:text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <ClockIcon className="w-4 h-4 text-gray-400" />
            {formatTimeAgo(data.createdAt)}
          </span>

          <span className={`px-3 py-1 rounded-full font-medium ${badgeStyle}`}>
            {data.type}
          </span>
        </div>
      </div>

      {/* Toggle read */}
      <button
        onClick={() => onToggleRead(data.notificationID)}
        className="self-start mt-1 text-gray-400 hover:text-blue-600"
        title={unread ? "Đánh dấu đã đọc" : "Đánh dấu chưa đọc"}
      >
        {unread ? (
          <EnvelopeIcon className="w-5 h-5" />
        ) : (
          <EnvelopeOpenIcon className="w-5 h-5" />
        )}
      </button>
    </div>
  )
})


/* ---------------------------------------------------
 * Page
 * --------------------------------------------------*/
export default function Candidate_Notifications_Page() {
  const navigate = useNavigate()

  const [params, setParams] = useState({
    page: 1,
    pageSize: 10,
    isRead: null,
  })
  const [selected, setSelected] = useState([])

  const { data, isLoading, refetch } = useGetAllNotifycation(params)
  const notifications = data?.data || []
  const pagination = data?.pagination || {}

  const { mutateAsync: readOne } = useReadNotifyId()
  const { mutateAsync: readAll } = useReadAllNotify()
  const { mutateAsync: readMultiple } = useReadMultipleNotifications()
  const { mutateAsync: deleteById } = useDeleteNotifyById()

  useEffect(() => {
    setSelected([])
  }, [data])

  const unreadCount = notifications.filter((n) => !n.isRead).length
  const allSelected = notifications.length > 0 && selected.length === notifications.length

  /* -------------------- Actions -------------------- */
  const toggleSelect = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const selectAll = () => {
    setSelected(allSelected ? [] : notifications.map((n) => n.notificationID))
  }

  const handleReadOne = async (id) => {
    await readOne({ id })
    notify.success("Đã cập nhật trạng thái")
    refetch()
  }

  const handleReadSelected = async () => {
    if (selected.length === 0) return
    await readMultiple({ ids: selected })
    notify.success("Đã đánh dấu đã đọc")
    refetch()
  }

  const handleDeleteSelected = async () => {
    if (selected.length === 0) return
    await Promise.all(selected.map((id) => deleteById({ id })))
    notify.success("Đã xóa thông báo")
    refetch()
  }

  const handleReadAll = async () => {
    await readAll()
    notify.success("Đã đọc tất cả thông báo")
    refetch()
  }

  if (isLoading) return <Loading />
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 flex items-center gap-3 mb-3">
                <span className="bg-gradient-to-br from-blue-600 to-blue-500 text-white p-2.5 rounded-lg">
                  <i className="fas fa-bell"></i>
                </span>
                Trung tâm thông báo
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Bạn có{" "}
                <span className="font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg inline-block">
                  {unreadCount} thông báo chưa đọc
                </span>
              </p>
            </div>

            <select
              value={params.isRead ?? ""}
              onChange={(e) =>
                setParams((p) => ({
                  ...p,
                  page: 1,
                  isRead: e.target.value === "" ? null : e.target.value === "true",
                }))
              }
              className="md:w-48 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">Tất cả thông báo</option>
              <option value="false">Chưa đọc</option>
              <option value="true">Đã đọc</option>
            </select>
          </div>
        </div>

        {/* Toolbar */}
        {notifications.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-5 shadow-sm mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={selectAll}
                className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500 cursor-pointer transition"
              />
              <span className="text-sm text-gray-600">
                Đã chọn <span className="font-semibold text-gray-900">{selected.length}</span>/
                <span className="text-gray-700">{notifications.length}</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-2 md:gap-3">
              <button
                onClick={handleReadAll}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition duration-200 whitespace-nowrap"
              >
                <i className="fas fa-check-double mr-2"></i> Đọc tất cả
              </button>

              {selected.length > 0 && (
                <>
                  <button
                    onClick={handleReadSelected}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition duration-200 whitespace-nowrap"
                  >
                    <i className="fas fa-check mr-1.5"></i> Đọc ({selected.length})
                  </button>

                  <button
                    onClick={handleDeleteSelected}
                    className="px-4 py-2 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium transition duration-200 whitespace-nowrap"
                  >
                    <i className="fas fa-trash-alt mr-1.5"></i> Xóa
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-3 md:space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-16 md:py-20 bg-white rounded-lg border border-gray-200">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <i className="fas fa-inbox text-2xl text-gray-400"></i>
              </div>
              <p className="text-lg md:text-xl font-semibold text-gray-700">Không có thông báo nào</p>
              <p className="text-sm text-gray-500 mt-2">Khi có thông báo mới, chúng sẽ xuất hiện tại đây.</p>
            </div>
          ) : (
            notifications.map((n) => (
              <NotificationItem
                key={n.notificationID}
                data={n}
                isSelected={selected.includes(n.notificationID)}
                onSelect={toggleSelect}
                onToggleRead={handleReadOne}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
