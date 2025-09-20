import { useState, useEffect } from "react"
import UserForm from "../components/UserForm"
import InternshipList from "../components/InternshipList"

export default function InternshipPage() {
  const [formData, setFormData] = useState({
    education: "",
    experience: "",
    skills: [] as string[],
    interests: [] as string[],
    preferred_locations: [] as string[],
  })

  const [recommendations, setRecommendations] = useState<any[]>([])

  // Fetch recommendations every time formData changes
  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!formData.education) return
      try {
        const res = await fetch("http://localhost:3000/api/v1/internship/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
        if (!res.ok) throw new Error("Failed to fetch recommendations")
        const data = await res.json()
        setRecommendations(data.recommendations)
      } catch (err) {
        console.error(err)
      }
    }

    fetchRecommendations()
  }, [formData])

  return (
    <div className="p-6 flex gap-6 min-h-screen">
      {/* Form - left */}
      <div className="w-1/3">
        <UserForm formData={formData} setFormData={setFormData} />
      </div>

      {/* Recommendations - right */}
      <div className="w-2/3">
        <InternshipList internships={recommendations} />
      </div>
    </div>
  )
}
