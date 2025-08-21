"use client";

import React, {
  useTransition,
  useState,
  useRef,
  useImperativeHandle,
} from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Building2,
  Users2,
  Image as ImageIcon,
  X,
  Globe,
  Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileUploader } from "@/components/ui/file-uploader";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";

// Schema for organization details
const organizationSchema = z.object({
  name: z.string().min(2, "Organization name must be at least 2 characters"),
  shortCode: z
    .string()
    .min(2, "Short code must be at least 2 characters")
    .max(10, "Short code must not exceed 10 characters"),
  description: z
    .string()
    .min(100, "Description must be at least 100 characters")
    .max(500, "Description must not exceed 500 characters"),
  email: z.string().email("Please enter a valid email address"),
  logo: z.string().optional(),
});

// Schema for team invites
const inviteTeamSchema = z.object({
  emails: z
    .array(z.string().email("Invalid email address"))
    .min(1, "At least one email is required"),
  role: z.string().min(1, "Role is required"),
});

// Add domain schema
const domainConfigSchema = z.object({
  domain: z
    .string()
    .min(1, "Domain is required")
    .regex(
      /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
      "Please enter a valid domain"
    ),
  subdomain: z.string().optional(),
});

// Add mailbox schema
const mailboxSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type OrganizationFormValues = z.infer<typeof organizationSchema>;
type InviteTeamFormValues = z.infer<typeof inviteTeamSchema>;
type DomainConfigFormValues = z.infer<typeof domainConfigSchema>;
type MailboxFormValues = z.infer<typeof mailboxSchema>;

interface EmailInputProps {
  value: string[];
  onChange: (emails: string[]) => void;
  onError?: (error: string) => void;
}

const EmailInput = React.forwardRef<HTMLInputElement, EmailInputProps>(
  (props, ref) => {
    const [inputValue, setInputValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current!);

    const validateEmail = (email: string) => {
      return z.string().email().safeParse(email).success;
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (
        e.key === "Enter" ||
        e.key === "Tab" ||
        e.key === " " ||
        e.key === ","
      ) {
        e.preventDefault();
        const email = inputValue.trim();

        if (email && validateEmail(email)) {
          if (!props.value.includes(email)) {
            props.onChange([...props.value, email]);
            props.onError?.("");
          }
          setInputValue("");
        } else if (email) {
          props.onError?.("Invalid email format");
        }
      } else if (
        e.key === "Backspace" &&
        !inputValue &&
        props.value.length > 0
      ) {
        props.onChange(props.value.slice(0, -1));
      }
    };

    const removeEmail = (emailToRemove: string) => {
      props.onChange(props.value.filter((email) => email !== emailToRemove));
    };

    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center min-h-[40px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
          <div className="flex flex-wrap items-center gap-2">
            {props.value.map((email) => (
              <Badge
                key={email}
                variant="secondary"
                className="bg-[#F2ECFF] hover:bg-[#F2ECFF] text-[#641EFD] rounded-[8px] h-[36px] p-[8px] text-[14px] font-[400]"
              >
                {email}
                <button
                  type="button"
                  onClick={() => removeEmail(email)}
                  className="ml-2 ring-offset-background rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <X className="h-3 w-3" />
                  <span className="sr-only">Remove {email}</span>
                </button>
              </Badge>
            ))}
            <input
              ref={inputRef}
              type="email"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 h-[36px] bg-transparent border-0 outline-none focus:outline-none focus:ring-0 p-0 placeholder:text-muted-foreground min-w-[200px]"
              placeholder="Enter email address"
            />
          </div>
        </div>
      </div>
    );
  }
);

EmailInput.displayName = "EmailInput";

const OrganizationDetailsNew = () => {
  const [isPending, startTransition] = useTransition();
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);

  // Organization Form
  const organizationForm = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: "",
      shortCode: "",
      description: "",
      email: "",
      logo: "",
    },
  });

  // Team Invite Form
  const inviteForm = useForm<InviteTeamFormValues>({
    resolver: zodResolver(inviteTeamSchema),
    defaultValues: {
      emails: [],
      role: "",
    },
  });

  // Add domain form
  const domainForm = useForm<DomainConfigFormValues>({
    resolver: zodResolver(domainConfigSchema),
    defaultValues: {
      domain: "",
      subdomain: "",
    },
  });

  // Add mailbox form
  const mailboxForm = useForm<MailboxFormValues>({
    resolver: zodResolver(mailboxSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Organization form submission handler
  const onOrganizationSubmit = (data: OrganizationFormValues) => {
    startTransition(async () => {
      try {
        // TODO: Implement API call
        console.log({ ...data, logo: uploadedLogo });
        toast.success("Organization details updated successfully");
      } catch {
        toast.error("Failed to update organization details");
      }
    });
  };

  // Team invite form submission handler
  const onInviteSubmit = (data: InviteTeamFormValues) => {
    startTransition(async () => {
      try {
        // TODO: Implement API call
        console.log(data);
        toast.success("Team invites sent successfully");
        inviteForm.reset();
      } catch {
        toast.error("Failed to send invites");
      }
    });
  };

  // Domain form submission handler
  const onDomainSubmit = (data: DomainConfigFormValues) => {
    startTransition(async () => {
      try {
        // TODO: Implement API call
        console.log(data);
        toast.success("Domain configuration updated successfully");
      } catch {
        toast.error("Failed to update domain configuration");
      }
    });
  };

  // Mailbox form submission handler
  const onMailboxSubmit = (data: MailboxFormValues) => {
    startTransition(async () => {
      try {
        // TODO: Implement API call
        console.log(data);
        toast.success("Mailbox connected successfully");
        mailboxForm.reset();
      } catch {
        toast.error("Failed to connect mailbox");
      }
    });
  };

  const handleFileUpload = (files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedLogo(reader.result as string);
        organizationForm.setValue("logo", file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6 p-6 bg-[#F7F9FB]">
      {/* Organization Details Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div>
              <CardTitle>Organization Details</CardTitle>
              <CardDescription>
                Manage your organization profile and settings
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...organizationForm}>
            <form
              onSubmit={organizationForm.handleSubmit(onOrganizationSubmit)}
              className="space-y-6"
            >
              <FormField
                control={organizationForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organization Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter organization name"
                        {...field}
                        className="focus-visible:ring-1 focus-visible:ring-offset-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* File Uploader and Preview */}
                <div className="">
                  <FormField
                    control={organizationForm.control}
                    name="logo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Organization Logo</FormLabel>
                        <FormControl>
                          <div className="flex gap-4">
                            {uploadedLogo ? (
                              <div className="relative w-[200px] max-h-[200px]  rounded-lg overflow-hidden border border-input">
                                <Image
                                  src={uploadedLogo}
                                  alt="Organization Logo"
                                  fill
                                  className="object-cover size-[200px]"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="sm"
                                  className="absolute top-2 right-2"
                                  onClick={() => {
                                    setUploadedLogo(null);
                                    field.onChange("");
                                  }}
                                >
                                  <X className="w-4 h-4 text-error" />
                                </Button>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center justify-center min-w-[180px] !size-[180px]  rounded-lg border border-dashed border-gray-300 bg-gray-50">
                                <ImageIcon className="w-8 h-8 text-gray-400" />
                                <div className="mt-2 text-sm text-gray-500">
                                  Upload your logo
                                </div>
                              </div>
                            )}
                            <FileUploader
                              onUploadComplete={handleFileUpload}
                              maxFiles={1}
                              acceptedFileTypes={[".jpg", ".jpeg", ".png"]}
                              maxSize={5242880} // 5MB
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={organizationForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter organization description"
                          {...field}
                          rows={8}
                          className="resize-none focus-visible:ring-1 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Team Members Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div>
              <CardTitle>Invite Team Members</CardTitle>
              <CardDescription>
                Add new members to your organization
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...inviteForm}>
            <form
              onSubmit={inviteForm.handleSubmit(onInviteSubmit)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={inviteForm.control}
                  name="emails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Add Email(s)</FormLabel>
                      <FormControl>
                        <EmailInput
                          {...field}
                          onError={(error) => {
                            if (error) {
                              inviteForm.setError("emails", {
                                type: "manual",
                                message: error,
                              });
                            } else {
                              inviteForm.clearErrors("emails");
                            }
                          }}
                        />
                      </FormControl>
                      <p className="text-sm text-muted-foreground mt-2">
                        Add one or more emails with tab, space, or comma
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={inviteForm.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="member">Member</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Send Invites
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Domain Config */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div>
              <CardTitle>Domain Configuration</CardTitle>
              <CardDescription>
                {` Configure and verify your organization's domain`}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...domainForm}>
            <form
              onSubmit={domainForm.handleSubmit(onDomainSubmit)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={domainForm.control}
                  name="domain"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Domain Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., example.com"
                          {...field}
                          className="focus-visible:ring-1 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={domainForm.control}
                  name="subdomain"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subdomain (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., app"
                          {...field}
                          className="focus-visible:ring-1 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* DNS Configuration */}
              {/* <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">
                  DNS Configuration
                </h3>
                <div className="space-y-4">
                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <p className="font-medium">TXT Record</p>
                        <p className="text-sm text-muted-foreground">
                          Add this TXT record to verify domain ownership
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          copyToClipboard("superhyre-verification=123456")
                        }
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                    <div className="bg-muted p-2 rounded-md font-mono text-sm">
                      superhyre-verification=123456
                    </div>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <p className="font-medium">CNAME Record</p>
                        <p className="text-sm text-muted-foreground">
                          Add this CNAME record to point to our servers
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard("app.superhyre.com")}
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                    <div className="bg-muted p-2 rounded-md font-mono text-sm">
                      app.superhyre.com
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-sm text-green-600">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Domain verification in progress</span>
                  </div>
                </div>
              </div> */}

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Save Configuration
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Mailbox Configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div>
              <CardTitle>Connect Mailbox</CardTitle>
              <CardDescription>
                {` Configure your organization's email settings`}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...mailboxForm}>
            <form
              onSubmit={mailboxForm.handleSubmit(onMailboxSubmit)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={mailboxForm.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your email username"
                          {...field}
                          className="focus-visible:ring-1 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={mailboxForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter your email password"
                          {...field}
                          className="focus-visible:ring-1 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Connect
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizationDetailsNew;
