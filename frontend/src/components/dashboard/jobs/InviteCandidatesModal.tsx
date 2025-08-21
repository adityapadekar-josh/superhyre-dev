"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { FileUploader } from "@/components/ui/file-uploader";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";

const inviteCandidatesSchema = z.object({
  emails: z
    .array(z.string().email("Invalid email address"))
    .min(1, "At least one email is required"),
});

type InviteCandidatesFormValues = z.infer<typeof inviteCandidatesSchema>;

export type { InviteCandidatesFormValues };

interface InviteCandidatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: InviteCandidatesFormValues) => void;
}

interface EmailInputProps {
  value: string[];
  onChange: (emails: string[]) => void;
  onError?: (error: string) => void;
}

const EmailInput = React.forwardRef<HTMLInputElement, EmailInputProps>(
  (props, ref) => {
    const [inputValue, setInputValue] = React.useState("");
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current!);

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
              className="flex-1 h-[36px] bg-transparent border-0 outline-none focus:outline-none focus:ring-0 p-0 placeholder:text-muted-foreground min-w-[200px] "
              placeholder="Enter email address"
            />
          </div>
        </div>
      </div>
    );
  }
);

EmailInput.displayName = "EmailInput";

const InviteCandidatesModal = ({
  isOpen,
  onClose,
  onSubmit,
}: InviteCandidatesModalProps) => {
  const form = useForm<InviteCandidatesFormValues>({
    resolver: zodResolver(inviteCandidatesSchema),
    defaultValues: {
      emails: [],
    },
  });

  const handleSubmit = (data: InviteCandidatesFormValues) => {
    onSubmit(data);
    form.reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[650px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-3xl font-semibold">
            Invite Candidates
          </DialogTitle>
          <p className="text-lg text-muted-foreground mt-2">
            Start the conversation by inviting top talent to their interview
            session
          </p>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6 mt-3"
          >
            <FormField
              control={form.control}
              name="emails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Add Email(s)</FormLabel>
                  <FormControl>
                    <EmailInput
                      {...field}
                      onError={(error) => {
                        if (error) {
                          form.setError("emails", {
                            type: "manual",
                            message: error,
                          });
                        } else {
                          form.clearErrors("emails");
                        }
                      }}
                    />
                  </FormControl>
                  <p className="text-sm text-muted-foreground mt-2">
                    Add one or more emails with tab or space
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">
                  Or upload file
                </span>
              </div>
            </div> */}

            <FileUploader
              onUploadComplete={(files) =>
                console.log("Upload complete:", files)
              }
              maxFiles={3}
              acceptedFileTypes={[".csv"]}
              maxSize={10485760} // 10MB
            />

            <div className="flex gap-3 justify-end">
              <Button
                type="button"
                variant="outline"
                className="md:min-w-[130px]"
                size="mid"
                onClick={() => {
                  form.reset();
                  onClose();
                }}
              >
                Cancel
              </Button>
              <Button type="submit" className="md:min-w-[130px]" size={"mid"}>
                Schedule
              </Button>
              <Button type="submit" className="md:min-w-[130px]" size="mid">
                Invite
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default InviteCandidatesModal;
