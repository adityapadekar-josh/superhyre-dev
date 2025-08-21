"use client";
import {
  MapPin,
  BriefcaseBusiness,
  Trophy,
  User,
  Activity,
  UserRound,
  Target,
  ArrowLeft,
  ThumbsUp,
  Sparkles,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InterviewPipelineReport from "./InterviewPipelineReport";

const ReportOverview = () => {
  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border p-4 md:p-[30px] font-satoshi">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-5 items-start w-full mb-6">
          <div className="w-full">
            <h1 className="text-3xl leading-none mb-1 font-bold">
              Shivam Patel
            </h1>

            <div className="flex w-full justify-between items-center">
              <p className="text-lg font-[400] ">shivampatel@gmail.com</p>
              <div className="text-sm text-muted-foreground">
                Job ID : #00012345678
              </div>
            </div>
            <hr className="w-full border-t my-4" />

            <div className="text-xl font-bold">UI/UX Designer</div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-2">
              <div className="flex items-center gap-2">
                <User className="size-5" />
                <span className="font-bold">Role Type</span> Intern
              </div>

              <div className="flex items-center gap-2">
                <Trophy className="size-5" />
                <span className="font-bold">Experience</span> 1-2 years
              </div>

              <div className="flex items-center gap-2">
                <BriefcaseBusiness className="size-5" />
                <span className="font-bold">Work Site</span> On Site
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="size-5" />
                <span className="font-bold">Location</span> Pune
              </div>
            </div>
          </div>

          <div className="min-w-[170px] size-[170px] border rounded-lg p-6 text-center flex flex-col items-center justify-center">
            <div className="text-lg text-black font-medium">Total AI Score</div>
            <div className="text-5xl font-bold text-success mt-1">85%</div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="summary" className="w-full">
          <TabsList className="bg-background border border-[#0a0e2420] rounded-[8px] overflow-hidden border-b w-full justify-start h-12  p-0 mb-6">
            <TabsTrigger
              value="summary"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Summary
            </TabsTrigger>
            <TabsTrigger
              value="report"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Report
            </TabsTrigger>
            <TabsTrigger
              value="datapoints"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Data Points
            </TabsTrigger>

            <TabsTrigger
              value="interviewTranscript"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Interview Transcript
            </TabsTrigger>
          </TabsList>

          <div className="grid md:grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-7 border p-[25px] rounded-[10px]">
              <TabsContent value="summary">
                <div className="space-y-6">
                  {/* Summary Section */}

                  <h2 className="text-lg font-bold mb-4">Summary</h2>
                  <div className="grid grid-cols-4 gap-4 ">
                    <div className="bg-background p-[10px]">
                      <div className="text-muted-foreground text-sm">Date</div>
                      <div className="font-medium">11 Dec, 2024</div>
                    </div>
                    <div className="bg-background p-[10px]">
                      <div className="text-muted-foreground text-sm">
                        Interview Started
                      </div>
                      <div className="font-medium">10:00 AM</div>
                    </div>
                    <div className="bg-background p-[10px]">
                      <div className="text-muted-foreground text-sm">
                        Interview Ended
                      </div>
                      <div className="font-medium">10:30 AM</div>
                    </div>
                    <div className="bg-background p-[10px]">
                      <div className="text-muted-foreground text-sm">
                        Duration
                      </div>
                      <div className="font-medium">30 Min</div>
                    </div>
                  </div>

                  {/* Overall Performance */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Activity className="size-5" />
                      <h2 className="text-lg font-bold">Overall Performance</h2>
                    </div>
                    <p className="text-muted-foreground pl-[1.8rem]">
                      The candidate demonstrated a strong understanding of core
                      UI/UX design principles, showed excellent attention to
                      detail and communicated his thought process effectively
                      throughout the interview.
                    </p>
                  </div>

                  {/* Behaviour */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <UserRound className="size-5" />
                      <h2 className="text-lg font-bold">Behaviour</h2>
                    </div>
                    <p className="text-muted-foreground pl-[1.8rem]">
                      The candidate was polite, attentive, and professional
                      during the interview. He actively engaged in discussions
                      and displayed a positive attitude.
                    </p>
                  </div>

                  {/* Areas of Improvement */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Target className="size-5" />
                      <h2 className="text-lg font-bold">
                        Areas of Improvement
                      </h2>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-[1.8rem]">
                      <li>
                        {`Could improve familiarity with advanced tools such as
                        Figma's prototyping features and design systems.`}
                      </li>
                      <li>
                        While open to feedback, the candidate occasionally
                        hesitated when justifying specific design decisions.
                      </li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="report">
                <div className="space-y-8">
                  <h2 className="text-lg font-bold">Report</h2>

                  {/* Question 1 */}
                  <div className="space-y-4">
                    <div className="flex gap-4 items-center justify-between">
                      <div>
                        <div className="font-[400] text-black">Question 1</div>
                        <div className="font-bold text-[#0A0E24]">
                          How would you approach redesigning a login form to
                          improve usability?
                        </div>
                      </div>
                      <div className="bg-[#E3FFF4] text-sm px-3 py-2 rounded-md font-medium min-w-[80px]">
                        AI Score
                        <div className="text-xl font-bold text-center text-success">
                          60
                        </div>
                      </div>
                    </div>

                    {/* Response */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ArrowLeft className="size-5" />
                        <h3 className="font-medium">Response</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        The candidate suggested a minimalist design with focus
                        on error handling and accessibility features. He also
                        highlighted the importance of user feedback in the form
                        of inline error messages.
                      </p>
                    </div>

                    {/* Feedback */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="size-5" />
                        <h3 className="font-medium">Feedback</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        Good understanding of usability principles and
                        accessibility. However, the response could include
                        specific tools or design frameworks to improve
                        implementation.
                      </p>
                    </div>
                  </div>

                  <hr className="my-4" />

                  {/* Question 2 */}
                  <div className="space-y-4">
                    <div className="flex gap-4 items-center justify-between">
                      <div>
                        <div className="font-[400] text-black">Question 2</div>
                        <div className="font-bold text-[#0A0E24]">
                          Can you explain the difference between low-fidelity
                          and high-fidelity prototyping and when you would use
                          each?
                        </div>
                      </div>
                      <div className="bg-error-foreground text-sm px-3 py-2 rounded-md font-medium min-w-[80px]">
                        AI Score
                        <div className="text-xl font-bold text-center text-error">
                          20
                        </div>
                      </div>
                    </div>

                    {/* Response */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ArrowLeft className="size-5" />
                        <h3 className="font-medium">Response</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        The candidate correctly explained the differences but
                        struggled to provide real-world examples where he had
                        applied them.
                      </p>
                    </div>

                    {/* Feedback */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="size-5" />
                        <h3 className="font-medium">Feedback</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        A good theoretical understanding, but adding practical
                        examples would strengthen the response.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="datapoints">
                <div className="space-y-8">
                  <h2 className="text-lg font-bold">Data Point</h2>

                  {/* Point 1 */}
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <div>
                        <div className="font-[400] text-black">Point 1</div>
                        <div className="font-bold text-[#0A0E24]">
                          Are you willing to relocate to Pune?
                        </div>
                      </div>
                    </div>

                    {/* Response */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ArrowLeft className="size-5" />
                        <h3 className="font-medium">Response</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        I am open to relocation to Pune as long as I receive
                        sufficient notice and relocation support
                      </p>
                    </div>

                    {/* Feedback */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="size-5" />
                        <h3 className="font-medium">Feedback</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        Shows flexibility and readiness for relocation. Ensure
                        they understand company relocation policies.
                      </p>
                    </div>
                  </div>

                  <hr className="my-4" />

                  {/* Point 2 */}
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <div>
                        <div className="font-[400] text-black">Point 1</div>
                        <div className="font-bold text-[#0A0E24]">
                          Are you comfortable working flexible hours or in a
                          hybrid/remote setup?
                        </div>
                      </div>
                    </div>

                    {/* Response */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ArrowLeft className="size-5" />
                        <h3 className="font-medium">Response</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        I am comfortable with flexible hours
                      </p>
                    </div>

                    {/* Feedback */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="size-5" />
                        <h3 className="font-medium">Feedback</h3>
                      </div>
                      <p className="text-muted-foreground pl-[1.8rem]">
                        {` Excellent adaptability. Ensure they understand the
                        company's time`}
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="interviewTranscript">
                <div className="space-y-8">
                  <h2 className="text-lg font-bold">Interview Transcript</h2>

                  {/* Video Player */}
                  {/* <div className="relative w-full h-[200px] bg-[#F7F9FB] rounded-lg flex items-center justify-center">
                    <div className="absolute top-4 right-4 flex gap-2">
                      <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                        <Settings className="size-5 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                        <Maximize2 className="size-5 text-gray-600" />
                      </button>
                    </div>
                    <Play className="size-6 text-gray-400" />
                  </div> */}

                  {/* Conversation */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="size-4 text-primary" />
                        <span className="font-medium">Ava</span>
                      </div>
                      <div className="p-3 bg-[#f9f9f9] rounded-lg text-muted-foreground max-w-[80%]">
                        Hello! Can you introduce yourself and your experience in
                        UI/UX design?
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 justify-end">
                        <span className="font-medium">Candidate</span>
                      </div>
                      <div className="p-3 bg-[#f9f9f9] rounded-lg text-[#0A0E24] max-w-[80%] ml-auto">
                        {`    Hi, I'm Vaibhavi. I have over 5 years of experience in
                        UI/UX design, specializing in creating user-friendly
                        applications`}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="size-4 text-primary" />
                        <span className="font-medium">Ava</span>
                      </div>
                      <div className="p-3 bg-[#f9f9f9] rounded-lg text-muted-foreground max-w-[80%]">
                        Are you willing to relocate to Pune or other
                        company-specified locations if required?
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>

            <div className="col-span-12 md:col-span-5 h-full">
              <InterviewPipelineReport />
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default ReportOverview;
