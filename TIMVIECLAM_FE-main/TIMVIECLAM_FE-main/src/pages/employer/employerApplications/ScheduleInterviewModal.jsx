import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { notify } from "@/utils/Notify"
import { createScheduleInterView, updateScheduleInterView } from "@/lib/employ/employerJobApply/EmployerJobApplySer"


const ScheduleInterviewModal = ({ open, onClose, applicationId, name, state }) => {
  const [formData, setFormData] = useState({
    interviewDate: "",
    interviewLocation: "",
    interviewMeetingLink: "",
    interviewNotes: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    const a = {
      interviewDate: new Date(formData.interviewDate).toISOString(),
      interviewLocation: formData.interviewLocation,
      interviewMeetingLink: formData.interviewMeetingLink,
      interviewNotes: formData.interviewNotes,
    }
    if(state===1){
      const res = await createScheduleInterView(a, applicationId)
    if (res === 1) {
      notify.success("Thêm lịch hẹn thành công")
      window.location.reload()
      onClose()
      window.location.reload()
    }
    else {
      notify.error("thêm lịch hẹn thất bại")
      console.error(error.response?.data || error)
    }
    }
    if(state===2){
      const res = await updateScheduleInterView(a, applicationId)
    if (res === 1) {
      notify.success("Sửa lịch hẹn thành công")
      window.location.reload()
      onClose()
      window.location.reload()
    }
    else {
      notify.error("Sửa lịch hẹn thất bại")
      console.error(error.response?.data || error)
    }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Lên lịch phỏng vấn : {name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label>Ngày & giờ phỏng vấn</label>
            <Input
              type="datetime-local"
              name="interviewDate"
              value={formData.interviewDate}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Địa điểm phỏng vấn</label>
            <Input
              name="interviewLocation"
              placeholder="VD: Văn phòng công ty"
              value={formData.interviewLocation}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Link họp (Zoom / Google Meet)</label>
            <Input
              name="interviewMeetingLink"
              placeholder="https://..."
              value={formData.interviewMeetingLink}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Ghi chú</label>
            <Textarea
              name="interviewNotes"
              placeholder="Chuẩn bị CV, portfolio..."
              value={formData.interviewNotes}
              onChange={handleChange}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button onClick={handleSubmit}>
            Lên lịch
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ScheduleInterviewModal
