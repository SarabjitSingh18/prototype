import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { AlertCircle } from "lucide-react" // optional icon for empty state

interface Internship {
  title: string
  location: any
  skills: string[]
  tags?: string[]
}

interface InternshipListProps {
  internships: Internship[]
}

export default function InternshipList({ internships }: InternshipListProps) {
  if (internships.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-64 p-6 border rounded-2xl shadow-md bg-white text-gray-500">
        <AlertCircle className="h-12 w-12 mb-3 text-gray-300" />
        <h3 className="text-lg font-semibold">No recommendations found</h3>
        <p className="text-sm text-gray-400 mt-1 text-center">
          Try adjusting your filters or adding more skills/interests to see matching internships.
        </p>
      </div>
    )

  return (
    <div className="grid gap-4 mt-6 max-w-2xl mx-auto">
      {internships.map((job, idx) => (
        <Card key={idx} className="shadow-md hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="pb-2 border-b">
            <CardTitle className="text-lg font-semibold">{job.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-2 space-y-1 text-sm text-gray-700">
            <p>
              <span className="font-medium">Location:</span>{" "}
              {job.location?.city || job.location?.state || "Remote"}
            </p>
            <p>
              <span className="font-medium">Skills:</span> {job.skills.join(", ")}
            </p>
            {job.tags && job.tags.length > 0 && (
              <p>
                <span className="font-medium">Tags:</span> {job.tags.join(", ")}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
