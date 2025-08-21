"use client";
import { Tabs, TabsTrigger, TabsList, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FileUploader } from "@/components/ui/file-uploader";
import { useState } from "react";
import { Camera, Loader2, X, Pencil } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProfileFormData {
  userName: string;
  email: string;
  avatar?: File;
}

interface EditState {
  userName: boolean;
  email: boolean;
}

const SettingsOverview = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPhotoDialogOpen, setIsPhotoDialogOpen] = useState(false);
  const [editState, setEditState] = useState<EditState>({
    userName: false,
    email: false,
  });
  const [profileData, setProfileData] = useState<ProfileFormData>({
    userName: "Vaibhavi",
    email: "Vaibhavi@gmail.com",
  });
  const [avatarPreview, setAvatarPreview] = useState<string>("");

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // Here you would typically make an API call to update the profile
      console.log("Profile updated:", profileData);
      // Reset edit states after successful update
      setEditState({ userName: false, email: false });
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUpload = (files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      setProfileData((prev) => ({ ...prev, avatar: file }));
      setAvatarPreview(URL.createObjectURL(file));
      setIsPhotoDialogOpen(false);
    }
  };

  const handleRemovePhoto = () => {
    setAvatarPreview("");
    setProfileData((prev) => ({ ...prev, avatar: undefined }));
  };

  const toggleEdit = (field: keyof EditState) => {
    setEditState((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border p-4 md:p-[30px] font-satoshi">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-3 items-start w-full mb-6">
          <div>
            <div>
              <h1 className="text-3xl leading-none mb-1 font-bold">Setting</h1>
              <p className="text-lg font-[400] text-muted-foreground">
                Manage your profile and plan
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="bg-background border border-[#0a0e2420] rounded-[8px] overflow-hidden border-b w-full justify-start h-12 p-0 mb-6">
            <TabsTrigger
              value="profile"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="billing"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Billing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <form onSubmit={handleProfileUpdate} className="space-y-8">
              {/* Profile Photo Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Profile Photo</h3>
                <div className="flex justify-between items-center gap-6">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={avatarPreview} />
                      <AvatarFallback className="text-lg">
                        {profileData.userName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex  gap-2">
                    {avatarPreview && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleRemovePhoto}
                        className="w-full"
                      >
                        Remove Photo
                      </Button>
                    )}
                    <Dialog
                      open={isPhotoDialogOpen}
                      onOpenChange={setIsPhotoDialogOpen}
                    >
                      <DialogTrigger asChild>
                        <Button type="button" variant="dark" className="w-full">
                          Change Photo
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Update Profile Photo</DialogTitle>
                        </DialogHeader>
                        <div className="mt-4">
                          <FileUploader
                            onUploadComplete={handleAvatarUpload}
                            maxFiles={1}
                            acceptedFileTypes={[
                              "image/jpeg",
                              "image/png",
                              "image/gif",
                            ]}
                            maxSize={5 * 1024 * 1024} // 5MB
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>

              {/* Profile Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Profile Information</h3>
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <label htmlFor="userName" className="text-sm font-medium">
                      User Name
                    </label>

                    <div className="flex items-center gap-5">
                      <Input
                        id="userName"
                        value={profileData.userName}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            userName: e.target.value,
                          }))
                        }
                        placeholder="Enter your name"
                        disabled={!editState.userName}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => toggleEdit("userName")}
                        className="h-[50px] !rounded-md !bg-transparent"
                      >
                        Edit
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email Address
                    </label>

                    <div className="flex items-center gap-5">
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="Enter your email"
                        disabled={!editState.email}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => toggleEdit("email")}
                        className="h-[50px] !rounded-md !bg-transparent"
                      >
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Password Section */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium">
                    Password
                  </label>
                  <div className="flex items-center gap-5">
                    <Input
                      id="password"
                      type="password"
                      value="********"
                      disabled
                      className="bg-muted"
                    />

                    <Button
                      type="button"
                      variant="outline"
                      className="h-[50px] !rounded-md !bg-transparent"
                      onClick={() => {
                        // Handle password change
                      }}
                    >
                      Change Password
                    </Button>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              {(editState.userName || editState.email) && (
                <div className="flex justify-end">
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </Button>
                </div>
              )}
            </form>
          </TabsContent>

          <TabsContent value="billing">
            {/* Billing content will go here */}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SettingsOverview;
