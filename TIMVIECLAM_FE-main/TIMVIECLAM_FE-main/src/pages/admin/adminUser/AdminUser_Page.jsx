"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2, UserCheck, UserX, Loader2, Eye, Search } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import AdminUserStore from "@/store/admin/adminUserStore"
import {
  getAllUsersHooks,
  deleteUserHooks,
  updateUserHooks,
  updateStatusUserHooks
} from "@/hooks/admin/adminUserManagemenHooks"

export default function UserManagementPage() {
  const users = AdminUserStore((state) => state.user)

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [selectedUser, setSelectedUser] = useState(null)

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const [deleteReason, setDeleteReason] = useState("")
  const [statusReason, setStatusReason] = useState("")

  // ======================
  // FETCH USERS
  // ======================
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    setLoading(true)
    await getAllUsersHooks()
    setLoading(false)
  }

  // ======================
  // ✅ FIX:  GET ROLE FROM RESPONSE
  // ======================
  const getRole = (user) => {
    return user?.role || "N/A"
  }

  // ======================
  // ✅ TRANSLATE ROLE TO VIETNAMESE
  // ======================
  const getRoleVietnamese = (role) => {
    const roleMap = {
      "Admin": "Quản trị viên",
      "Candidate": "Ứng viên",
      "Employer": "Nhà tuyển dụng",
      "N/A": "Không xác định"
    }
    return roleMap[role] || role
  }

  // ======================
  // ✅ TRANSLATE STATUS TO VIETNAMESE
  // ======================
  const getStatusVietnamese = (status) => {
    const statusMap = {
      "Active": "Hoạt động",
      "Locked": "Đã khóa",
      "Deleted": "Đã xóa"
    }
    return statusMap[status] || status
  }

  // ======================
  // ✅ GET STATUS BADGE VARIANT
  // ======================
  const getStatusVariant = (status) => {
    if (status === "Active") return "success"
    if (status === "Locked") return "warning"
    if (status === "Deleted") return "destructive"
    return "default"
  }

  // ======================
  // ✅ FILTER & SEARCH LOGIC
  // ======================
  const filteredUsers = users. filter((user) => {
    // Search by name or email
    const matchesSearch = 
      user.fullName?. toLowerCase().includes(searchTerm. toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())

    // Filter by role
    const matchesRole = 
      roleFilter === "all" || 
      user.role?. toLowerCase() === roleFilter.toLowerCase()

    // Filter by status
    const matchesStatus = 
      statusFilter === "all" || 
      user.status?.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesRole && matchesStatus
  })

  // ======================
  // UPDATE USER INFO
  // ======================
  const handleUpdateUser = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    const formData = new FormData(e.target)

    const payload = {
      fullName: formData.get("fullName"),
      phone: formData. get("phone"),
      dateOfBirth: formData.get("dateOfBirth") || null,
      gender: formData.get("gender") || null,
      address: formData.get("address") || null,
    }

    await updateUserHooks(selectedUser.userID, payload)

    setSubmitting(false)
    setIsEditDialogOpen(false)
    setSelectedUser(null)
  }

  // ======================
  // DELETE USER (SOFT)
  // ======================
  const handleDeleteUser = async () => {
    if (!selectedUser) return

    // Validate reason
    if (!deleteReason.trim()) {
      alert("Vui lòng nhập lý do xóa tài khoản")
      return
    }

    setSubmitting(true)

    await deleteUserHooks(selectedUser.userID, {
      status: "Deleted",
      reason: deleteReason
    })

    setSubmitting(false)
    setIsDeleteDialogOpen(false)
    setDeleteReason("")
    setSelectedUser(null)
  }

  // ======================
  // UPDATE STATUS
  // ======================
  const handleUpdateUserStatus = async () => {
    if (!selectedUser) return

    const newStatus = selectedUser.status === "Active" ? "Locked" : "Active"

    // ✅ Validate reason for Lock/Delete
    if (newStatus === "Locked" && ! statusReason. trim()) {
      alert("Vui lòng nhập lý do khóa tài khoản")
      return
    }

    setSubmitting(true)

    await updateStatusUserHooks(selectedUser.userID, {
      status: newStatus,
      reason: newStatus === "Locked" ? statusReason : null
    })

    setSubmitting(false)
    setIsStatusDialogOpen(false)
    setStatusReason("")
    setSelectedUser(null)
  }

  // ======================
  // RENDER
  // ======================
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-3xl font-bold">
                  Quản lý Người dùng
                </CardTitle>
                <CardDescription>
                  Xem và quản lý tất cả người dùng trong hệ thống
                </CardDescription>
              </div>
            </div>

            {/* ✅ FILTERS */}
            <div className="grid grid-cols-1 md: grid-cols-3 gap-4 mt-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm theo tên, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Role Filter */}
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Vai trò" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả vai trò</SelectItem>
                  <SelectItem value="admin">Quản trị viên</SelectItem>
                  <SelectItem value="candidate">Ứng viên</SelectItem>
                  <SelectItem value="employer">Nhà tuyển dụng</SelectItem>
                  </SelectContent>
              </Select>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="active">Hoạt động</SelectItem>
                  <SelectItem value="locked">Đã khóa</SelectItem>
                  <SelectItem value="deleted">Đã xóa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            {loading ?  (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                {searchTerm || roleFilter !== "all" || statusFilter !== "all"
                  ? "Không tìm thấy người dùng phù hợp"
                  : "Không có người dùng nào"}
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Tên</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>SĐT</TableHead>
                      <TableHead>Vai trò</TableHead>
                      <TableHead>Trạng thái</TableHead>
                      <TableHead className="text-right">Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.userID}>
                        <TableCell className="font-medium">{user. userID}</TableCell>
                        <TableCell>{user.fullName}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone || "-"}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{getRoleVietnamese(getRole(user))}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(user.status)}>
                            {getStatusVietnamese(user.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {/* View */}
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedUser(user)
                                setIsViewDialogOpen(true)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>

                            {/* Edit */}
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedUser(user)
                                setIsEditDialogOpen(true)
                              }}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>

                            {/* Toggle Status */}
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedUser(user)
                                setIsStatusDialogOpen(true)
                              }}
                            >
                              {user. status === "Active" ? (
                                <UserX className="h-4 w-4 text-orange-600" />
                              ) : (
                                <UserCheck className="h-4 w-4 text-green-600" />
                              )}
                            </Button>

                            {/* Delete (disable for Admin) */}
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSelectedUser(user)
                                setIsDeleteDialogOpen(true)
                              }}
                              disabled={getRole(user) === "Admin"}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* ✅ RESULTS COUNT */}
            {! loading && (
              <div className="mt-4 text-sm text-muted-foreground text-center">
                Hiển thị {filteredUsers.length} / {users.length} người dùng
              </div>
            )}
          </CardContent>
        </Card>

        {/* ================= VIEW DIALOG ================= */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Chi tiết người dùng</DialogTitle>
              <DialogDescription>
                Thông tin chi tiết của người dùng #{selectedUser?. userID}
              </DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-1">
                <Label className="text-muted-foreground">Họ tên</Label>
                <p className="font-medium">{selectedUser?.fullName}</p>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Email</Label>
                <p className="font-medium">{selectedUser?.email}</p>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Số điện thoại</Label>
                <p className="font-medium">{selectedUser?.phone || "-"}</p>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Vai trò</Label>
                <Badge variant="outline">{getRoleVietnamese(getRole(selectedUser || {}))}</Badge>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Trạng thái</Label>
                <Badge variant={getStatusVariant(selectedUser?.status)}>
                  {getStatusVietnamese(selectedUser?.status)}
                </Badge>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Ngày sinh</Label>
                <p className="font-medium">
                  {selectedUser?.dateOfBirth
                    ? new Date(selectedUser. dateOfBirth).toLocaleDateString("vi-VN")
                    : "-"}
                </p>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Giới tính</Label>
                <p className="font-medium">{selectedUser?.gender || "-"}</p>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground">Địa chỉ</Label>
                <p className="font-medium">{selectedUser?.address || "-"}</p>
              </div>

              {selectedUser?.statusChangeReason && (
                <div className="col-span-2 space-y-1">
                  <Label className="text-muted-foreground">Lý do thay đổi trạng thái</Label>
                  <p className="font-medium text-orange-600">
                    {selectedUser. statusChangeReason}
                  </p>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button onClick={() => setIsViewDialogOpen(false)}>Đóng</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* ================= EDIT DIALOG ================= */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Chỉnh sửa người dùng</DialogTitle>
              <DialogDescription>
                Cập nhật thông tin cơ bản của người dùng
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleUpdateUser} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Họ và tên *</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  defaultValue={selectedUser?.fullName}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Số điện thoại</Label>
                <Input
                  id="phone"
                  name="phone"
                  defaultValue={selectedUser?.phone}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Ngày sinh</Label>
                <Input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  defaultValue={selectedUser?.dateOfBirth?. split("T")[0]}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Giới tính</Label>
                <Select name="gender" defaultValue={selectedUser?.gender}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn giới tính" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Nam">Nam</SelectItem>
                    <SelectItem value="Nữ">Nữ</SelectItem>
                    <SelectItem value="Khác">Khác</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Địa chỉ</Label>
                <Input
                  id="address"
                  name="address"
                  defaultValue={selectedUser?.address}
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                >
                  Hủy
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Lưu thay đổi
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* ================= DELETE DIALOG ================= */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Xóa người dùng</DialogTitle>
              <DialogDescription>
                Bạn có chắc muốn xóa người dùng <strong>{selectedUser?.fullName}</strong>?
                Hành động này sẽ chuyển trạng thái tài khoản thành "Deleted".
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="deleteReason">Lý do xóa *</Label>
                <Input
                  id="deleteReason"
                  placeholder="Nhập lý do xóa tài khoản..."
                  value={deleteReason}
                  onChange={(e) => setDeleteReason(e.target.value)}
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsDeleteDialogOpen(false)
                  setDeleteReason("")
                }}
              >
                Hủy
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteUser}
                disabled={submitting || !deleteReason.trim()}
              >
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Xóa người dùng
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* ================= STATUS DIALOG ================= */}
        <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {selectedUser?.status === "Active" ? "Khóa tài khoản" : "Mở khóa tài khoản"}
              </DialogTitle>
              <DialogDescription>
                {selectedUser?.status === "Active"
                  ? `Bạn có chắc muốn khóa tài khoản của ${selectedUser?.fullName}? `
                  : `Bạn có chắc muốn mở khóa tài khoản của ${selectedUser?. fullName}?`}
              </DialogDescription>
            </DialogHeader>

            {selectedUser?.status === "Active" && (
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="statusReason">Lý do khóa *</Label>
                  <Input
                    id="statusReason"
                    placeholder="Nhập lý do khóa tài khoản..."
                    value={statusReason}
                    onChange={(e) => setStatusReason(e.target.value)}
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsStatusDialogOpen(false)
                  setStatusReason("")
                }}
              >
                Hủy
              </Button>
              <Button
                onClick={handleUpdateUserStatus}
                disabled={
                  submitting ||
                  (selectedUser?.status === "Active" && !statusReason.trim())
                }
              >
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Xác nhận
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}