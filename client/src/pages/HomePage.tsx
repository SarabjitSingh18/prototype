import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import { Link } from "react-router"

export default function HomePage() {
  const features = [
    { title: "Personalized Recommendations", description: "Get internships matched to your skills and interests.", icon: CheckCircle },
    { title: "Remote & Local Options", description: "Find internships in your city or work remotely.", icon: CheckCircle },
    { title: "Easy to Use", description: "Simple, intuitive interface designed for first-time users.", icon: CheckCircle },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between p-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-b-3xl shadow-lg">
        <div className="space-y-6 max-w-lg">
          <h1 className="text-5xl font-bold leading-tight">Welcome to PM Internship Portal</h1>
          <p className="text-lg opacity-90">
            Discover internships tailored to your skills, education, and career aspirations.
          </p>
          <Link to="/internships">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Explore Internships
            </Button>
          </Link>
        </div>
        <div className="mt-8 md:mt-0">
          {/* Optional hero image/illustration */}
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            alt="Internship illustration"
            className="w-96 hidden md:block rounded-xl shadow-xl"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="p-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <Card key={idx} className="hover:shadow-xl transition-shadow duration-200 border border-gray-100">
            <CardHeader className="flex items-center space-x-3">
              <feature.icon className="h-8 w-8 text-blue-600" />
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white p-12 rounded-t-3xl mt-auto flex flex-col items-center justify-center space-y-4 text-center">
        <h2 className="text-3xl font-bold">Start your internship journey today</h2>
        <p className="opacity-90 max-w-xl">
          Fill in your profile and get the top 3-5 internship recommendations personalized for you.
        </p>
        <Link to="/internships">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            Get Started
          </Button>
        </Link>
      </section>
    </div>
  )
}
