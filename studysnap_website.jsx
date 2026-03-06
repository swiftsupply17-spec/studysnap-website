import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function StudySnapWebsite(){
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-purple-600">StudySnap</h1>
        <Button className="bg-purple-600 hover:bg-purple-700">Download</Button>
      </header>

      <section className="text-center py-24 px-6">
        <motion.h2
          initial={{opacity:0,y:20}}
          animate={{opacity:1,y:0}}
          className="text-5xl font-bold mb-6"
        >
          Study smarter with AI
        </motion.h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          StudySnap helps students learn faster by turning notes into summaries,
          flashcards, and smart study plans using AI.
        </p>
        <Button className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-6">Get the App</Button>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-xl mb-2">AI Summaries</h3>
            <p className="text-gray-600">Upload notes or photos and instantly generate clear study summaries.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-xl mb-2">Smart Flashcards</h3>
            <p className="text-gray-600">Automatically turn your study material into flashcards to remember faster.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="font-semibold text-xl mb-2">AI Study Planner</h3>
            <p className="text-gray-600">Create personalized study schedules based on exams and deadlines.</p>
          </CardContent>
        </Card>
      </section>

      <section className="bg-purple-50 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Built for Students</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            StudySnap is designed to help students stay organized, reduce stress,
            and learn more effectively using modern AI technology.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Contact</h2>
        <form className="grid gap-4">
          <input className="border p-3 rounded-xl" placeholder="Name" />
          <input className="border p-3 rounded-xl" placeholder="Email" />
          <textarea className="border p-3 rounded-xl" placeholder="Message" rows={4}/>
          <Button className="bg-purple-600 hover:bg-purple-700">Send</Button>
        </form>
      </section>

      <footer className="text-center py-8 text-gray-500">
        © {new Date().getFullYear()} StudySnap
      </footer>
    </div>
  );
}
