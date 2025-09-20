import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

interface UserFormProps {
  formData: {
    education: string
    experience: string
    skills: string[]
    interests: string[]
    preferred_locations: string[]
  }
  setFormData: React.Dispatch<React.SetStateAction<any>>
}

const skillsOptions = ["JavaScript", "Python", "React", "Node.js", "MongoDB", "Machine Learning"]
const interestsOptions = ["Web Dev", "Data", "AI/ML", "Design", "Marketing"]
const locationsOptions = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Pune"]

export default function UserForm({ formData, setFormData }: UserFormProps) {
  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }))
  }

  const handleCheckboxChange = (key: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v: string) => v !== value)
        : [...prev[key], value]
    }))
  }

  return (
    <div className="space-y-6 p-4 border rounded-2xl shadow-md  bg-white">
      <h2 className="text-xl font-semibold">Filter Internships</h2>

      {/* Education */}
      <div>
        <label className="block mb-1">Education</label>
        <Select value={formData.education} onValueChange={v => handleChange("education", v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select education" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="B.Tech">B.Tech</SelectItem>
            <SelectItem value="M.Tech">M.Tech</SelectItem>
            <SelectItem value="B.Sc">B.Sc</SelectItem>
            <SelectItem value="M.Sc">M.Sc</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Experience */}
      <div>
        <label className="block mb-1">Experience</label>
        <Select value={formData.experience} onValueChange={v => handleChange("experience", v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-1">0-1 years</SelectItem>
            <SelectItem value="1-3">1-3 years</SelectItem>
            <SelectItem value="3-5">3-5 years</SelectItem>
            <SelectItem value="5+">5+ years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Skills */}
      <div>
        <label className="block mb-1">Skills</label>
        <div className="grid grid-cols-2 gap-2">
          {skillsOptions.map(skill => (
            <label key={skill} className="flex items-center space-x-2">
              <Checkbox
                checked={formData.skills.includes(skill)}
                onCheckedChange={() => handleCheckboxChange("skills", skill)}
              />
              <span>{skill}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div>
        <label className="block mb-1">Interests</label>
        <div className="grid grid-cols-2 gap-2">
          {interestsOptions.map(i => (
            <label key={i} className="flex items-center space-x-2">
              <Checkbox
                checked={formData.interests.includes(i)}
                onCheckedChange={() => handleCheckboxChange("interests", i)}
              />
              <span>{i}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Preferred Locations */}
      <div>
        <label className="block mb-1">Preferred Locations</label>
        <div className="grid grid-cols-2 gap-2">
          {locationsOptions.map(loc => (
            <label key={loc} className="flex items-center space-x-2">
              <Checkbox
                checked={formData.preferred_locations.includes(loc)}
                onCheckedChange={() => handleCheckboxChange("preferred_locations", loc)}
              />
              <span>{loc}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
