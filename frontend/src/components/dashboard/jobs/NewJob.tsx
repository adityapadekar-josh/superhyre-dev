"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MultiSelect } from "@/components/ui/custom/multi-select";

const formSchema = z.object({
  description: z.string().min(10, {
    message: "Job description must be at least 10 characters.",
  }),
  role: z.string().min(2, {
    message: "Role must be at least 2 characters.",
  }),
  experience: z.string({
    required_error: "Please select required experience.",
  }),
  salary: z.object({
    currency: z.string(),
    amount: z.string(),
    period: z.string(),
  }),
  employmentType: z.string({
    required_error: "Please select employment type.",
  }),
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
  }),
  workSite: z.string({
    required_error: "Please select work site.",
  }),
  benefits: z.array(z.string()).min(1, {
    message: "Select at least one benefit.",
  }),
  skills: z.array(z.string()).min(1, {
    message: "Select at least one skill.",
  }),
});

const NewJob = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      role: "",
      experience: "",
      salary: {
        currency: "USD",
        amount: "",
        period: "Per months",
      },
      employmentType: "",
      location: "",
      workSite: "",
      benefits: [],
      skills: [],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  const benefitsOptions = [
    { label: "Health insurance", value: "Health insurance" },
    { label: "401k", value: "401k" },
    { label: "Paid time off", value: "Paid time off" },
    { label: "Remote work", value: "Remote work" },
    { label: "Flexible hours", value: "Flexible hours" },
    { label: "Dental insurance", value: "Dental insurance" },
    { label: "Vision insurance", value: "Vision insurance" },
    { label: "Life insurance", value: "Life insurance" },
  ];

  const skillsOptions = [
    { label: "User research", value: "User research" },
    { label: "UI design", value: "UI design" },
    { label: "Wireframing", value: "Wireframing" },
    { label: "Prototyping", value: "Prototyping" },
    { label: "Figma", value: "Figma" },
    { label: "Adobe XD", value: "Adobe XD" },
    { label: "Sketch", value: "Sketch" },
    { label: "User testing", value: "User testing" },
  ];

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border p-[30px] font-satoshi">
        <div className="flex justify-between items-center w-full mb-[30px]">
          <div>
            <h1 className="text-3xl leading-none mb-1 font-bold">Jobs</h1>
            <p className="text-lg font-[400] text-muted-foreground">
              Manage your jobs here
            </p>
          </div>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Role */}
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-thin">Role</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="UI/UX Designer"
                      className="text-base rounded-lg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Job Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-thin">
                    Job Description
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="As a Design Intern, you will collaborate closely with our design team, helping to bring ideas to life through visual storytelling and effective UI/UX design."
                      className="min-h-[80px] text-base rounded-lg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Required Experience */}
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-thin">
                      Required Experience
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="text-base rounded-lg">
                          <SelectValue placeholder="Select experience" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="0-1">0-1 years</SelectItem>
                        <SelectItem value="1-3">1-3 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="5+">5+ years</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Salary */}
              <div className="space-y-2">
                <FormLabel className="text-base font-thin">Salary</FormLabel>
                <div className="flex gap-4">
                  <FormField
                    control={form.control}
                    name="salary.currency"
                    render={({ field }) => (
                      <FormItem className="flex-[1]">
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="text-base rounded-lg">
                              <SelectValue placeholder="USD" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="GBP">GBP</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="salary.amount"
                    render={({ field }) => (
                      <FormItem className="flex-[2]">
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="500"
                            className="text-base rounded-lg"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="salary.period"
                    render={({ field }) => (
                      <FormItem className="flex-[2]">
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="text-base rounded-lg">
                              <SelectValue placeholder="Per months" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Per hour">Per hour</SelectItem>
                            <SelectItem value="Per day">Per day</SelectItem>
                            <SelectItem value="Per months">
                              Per months
                            </SelectItem>
                            <SelectItem value="Per year">Per year</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Employment Type */}
              <FormField
                control={form.control}
                name="employmentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-thin">
                      Employment Type
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="text-base rounded-lg">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Full-Time">Full-Time</SelectItem>
                        <SelectItem value="Part-Time">Part-Time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Location */}
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-thin">
                      Location
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Pune"
                        className="text-base rounded-lg"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Work Site */}
              <FormField
                control={form.control}
                name="workSite"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-thin">
                      Work Site
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="text-base rounded-lg">
                          <SelectValue placeholder="Select work site" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="On-site">On-site</SelectItem>
                        <SelectItem value="Remote">Remote</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Benefits */}
              <FormField
                control={form.control}
                name="benefits"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-thin">
                      Benefits
                    </FormLabel>
                    <FormControl>
                      <MultiSelect
                        options={benefitsOptions}
                        placeholder="Select benefits"
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        className="border-input"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Skills Required */}
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel className="text-base font-thin">
                      Skills Required
                    </FormLabel>
                    <FormControl>
                      <MultiSelect
                        options={skillsOptions}
                        placeholder="Select required skills"
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        className="border-input"
                        maxCount={6}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="dark" size="lg">
                Save
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default NewJob;
