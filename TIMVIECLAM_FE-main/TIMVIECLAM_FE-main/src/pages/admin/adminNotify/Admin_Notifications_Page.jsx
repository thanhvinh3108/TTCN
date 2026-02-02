import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Send } from "lucide-react";
import { adminSendAllNotifyHooks, adminSendRoleNotifyHooks } from "@/hooks/admin/adminSendNotifyHooks"

const ROLES = [
  { value: "ALL", label: "Tất cả người dùng" },
  { value: "employer", label: "Employer" },
  { value: "candidate", label: "Candidate" }
];

const NOTIFICATION_TYPES = [
  { value: "Info", label: "Thông tin" },
  { value: "Success", label: "Thành công" },
  { value: "Warning", label: "Cảnh báo" },
  { value: "Error", label: "Lỗi" }
];

export default function Admin_Notifications_Page() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [targetRole, setTargetRole] = useState("ALL");
  const [submitting, setSubmitting] = useState(false);
  const [type, setType] = useState("Info");

  const handleSubmit = async () => {
    if (!title || !message || !type) return;

    const payload = { title, message, type };

    setSubmitting(true);
    if (targetRole === "ALL") {
      await adminSendAllNotifyHooks(payload);
    } else {
      await adminSendRoleNotifyHooks(targetRole, payload);
    }

    // reset form
    setTitle("");
    setMessage("");
    setType("Info");
    setTargetRole("ALL");

    setSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Gửi thông báo hệ thống</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium">Tiêu đề</label>
            <Input
              placeholder="Nhập tiêu đề"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-sm font-medium">Nội dung</label>
            <Textarea
              placeholder="Nhập nội dung thông báo"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {/* Type - FIXED 4 TYPES */}
          <div>
            <label className="text-sm font-medium">Loại thông báo</label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn loại thông báo" />
              </SelectTrigger>
              <SelectContent>
                {NOTIFICATION_TYPES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Target role */}
          <div>
            <label className="text-sm font-medium">Gửi đến</label>
            <Select value={targetRole} onValueChange={setTargetRole}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn đối tượng" />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="gap-2"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <Send className="h-4 w-4" />
              Gửi thông báo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
