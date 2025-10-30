import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "../components/ui/button"
import { Label } from "../components/ui/label"
import { Input } from "../components/ui/input"

export default function SchemaUploader({ onSchemaUpload }) {
  const [schema, setSchema] = useState(null)
  const [userJson, setUserJson] = useState(null)

  const handleFileUpload = async (e, type) => {
    const file = e.target.files[0]
    if (!file) return
    const text = await file.text()
    const jsonData = JSON.parse(text)

    if (type === "schema") setSchema(jsonData)
    else setUserJson(jsonData)
  }

  const handleSave = () => {
    if (!schema || !userJson) {
      alert("Please upload both schema and user data files!")
      return
    }
    onSchemaUpload({ schema, user_json: userJson })
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="bg-[#1a1a1a] text-white hover:bg-[#222] rounded-xl border border-[#333]">
          ⚙️ Configure Database
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-[#0f0f0f] text-white border border-[#333] rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Upload Schema & Data</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-gray-400">Upload Schema JSON</Label>
            <Input type="file" accept=".json" onChange={(e) => handleFileUpload(e, "schema")} className="mt-1" />
          </div>

          <div>
            <Label className="text-gray-400">Upload Data JSON</Label>
            <Input type="file" accept=".json" onChange={(e) => handleFileUpload(e, "data")} className="mt-1" />
          </div>

          <Button onClick={handleSave} className="w-full mt-2 bg-white text-black rounded-xl hover:bg-gray-200">
            Save Configuration
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
