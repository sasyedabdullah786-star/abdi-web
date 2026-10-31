import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/lib/auth";
import {
  getUserActivities,
  logUserActivity,
  saveUserMedia,
  getUserMedia,
  deleteUserMedia,
  syncUserProfile,
  type UserActivity,
  type UserMediaItem,
} from "@/lib/user-data";
import { uploadPhotoOrVideo } from "@/lib/uploads";
import {
  Shield,
  Clock,
  Activity,
  Settings,
  LogOut,
  MessageSquare,
  CheckCircle,
  ExternalLink,
  Upload,
  Image as ImageIcon,
  Video as VideoIcon,
  Trash2,
  Play,
  Film,
  Camera,
  Eye,
  X,
  Sparkles,
  FolderKanban,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Client Portal & Project Media — ABDI X CODE" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user: authUser, userProfile, isSuperAdmin, isStaff, signOut, refreshProfile } = useAuth();
  const user = authUser!;
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"media" | "activity" | "settings">("media");

  // Activities state
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [loadingActivities, setLoadingActivities] = useState(true);

  // User Media state
  const [mediaList, setMediaList] = useState<UserMediaItem[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(true);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Upload Form state
  const [mediaTitle, setMediaTitle] = useState("");
  const [mediaDesc, setMediaDesc] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Avatar upload
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Profile Settings
  const [displayName, setDisplayName] = useState("");
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Media preview modal (photo or video lightbox)
  const [previewItem, setPreviewItem] = useState<UserMediaItem | null>(null);

  useEffect(() => {
    if (!user) {
      navigate({ to: "/login" });
      return;
    }
    setDisplayName(user.user_metadata?.display_name || user.email.split("@")[0]);

    async function loadData() {
      setLoadingActivities(true);
      setLoadingMedia(true);

      const [actList, mList] = await Promise.all([
        getUserActivities(user.id),
        getUserMedia(user.id),
      ]);

      setActivities(actList);
      setMediaList(mList);
      setLoadingActivities(false);
      setLoadingMedia(false);
    }
    loadData();
  }, [user]);

  if (!user) return null;

  // Handle File selection for Client Media Library
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isVid = file.type.startsWith("video/");
    const isImg = file.type.startsWith("image/");

    if (!isVid && !isImg) {
      toast.error("Please select a valid image (JPEG, PNG, WEBP) or video (MP4, WEBM, MOV).");
      return;
    }

    const maxSize = isVid ? 100 * 1024 * 1024 : 20 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error(isVid ? "Video must be under 100MB." : "Image must be under 20MB.");
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    if (!mediaTitle) {
      setMediaTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
    }
  };

  // Upload Media Item (Photo or Video)
  async function handleMediaUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedFile) {
      toast.error("Please choose a photo or video to upload.");
      return;
    }

    setUploadingMedia(true);
    setUploadProgress(0);

    const isVideo = selectedFile.type.startsWith("video/");
    const typeLabel = isVideo ? "video" : "photo";

    try {
      // 1. Upload to cloud storage with progress using agency-media folder
      const url = await uploadPhotoOrVideo(selectedFile, {
        folder: "agency-media",
        onProgress: (pct) => setUploadProgress(pct),
      });

      // 2. Save metadata to Firestore
      const newMedia = await saveUserMedia(user.id, user.email, {
        title: mediaTitle.trim() || (isVideo ? "Project Video Demo" : "Project Asset"),
        description: mediaDesc.trim(),
        mediaType: isVideo ? "video" : "photo",
        url,
        fileSize: selectedFile.size,
        mimeType: selectedFile.type,
      });

      // 3. Log user activity in Firestore
      await logUserActivity(
        user.id,
        user.email,
        isVideo ? "upload_video" : "upload_photo",
        `Uploaded Project ${isVideo ? "Video" : "Asset"}`,
        `Added "${newMedia.title}" (${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)`,
      );

      toast.success(
        `${typeLabel === "video" ? "Video" : "Asset"} uploaded to your project library!`,
      );

      // Reset form
      setSelectedFile(null);
      setPreviewUrl(null);
      setMediaTitle("");
      setMediaDesc("");
      if (fileInputRef.current) fileInputRef.current.value = "";

      // Refresh list & activity
      const [updatedMedia, updatedActs] = await Promise.all([
        getUserMedia(user.id),
        getUserActivities(user.id),
      ]);
      setMediaList(updatedMedia);
      setActivities(updatedActs);
    } catch (err: unknown) {
      toast.error((err as Error)?.message || "Failed to upload media. Please try again.");
    } finally {
      setUploadingMedia(false);
      setUploadProgress(0);
    }
  }

  // Delete media item
  async function handleDeleteMedia(item: UserMediaItem) {
    if (!item.id) return;
    if (!confirm(`Are you sure you want to delete "${item.title}"?`)) return;

    try {
      await deleteUserMedia(item.id);
      await logUserActivity(
        user.id,
        user.email,
        "profile_update",
        `Deleted ${item.mediaType}`,
        `Removed "${item.title}" from project media`,
      );
      setMediaList((prev) => prev.filter((m) => m.id !== item.id));
      toast.success("Media deleted from library.");
    } catch {
      toast.error("Failed to delete media.");
    }
  }

  // Handle Avatar photo change
  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose a valid image file for your avatar.");
      return;
    }

    setUploadingAvatar(true);
    try {
      const url = await uploadPhotoOrVideo(file, { folder: "portfolio-uploads" });

      await syncUserProfile(
        {
          uid: user.id,
          email: user.email,
          displayName: user.user_metadata?.display_name,
          photoURL: url,
        },
        isSuperAdmin,
      );

      await logUserActivity(
        user.id,
        user.email,
        "upload_photo",
        "Updated Profile Avatar",
        "New avatar photo uploaded to client portal",
      );

      await refreshProfile();
      toast.success("Avatar photo updated!");
    } catch (err: unknown) {
      toast.error("Avatar upload failed: " + ((err as Error)?.message || "Unknown error"));
    } finally {
      setUploadingAvatar(false);
    }
  }

  // Save profile name
  async function handleUpdateProfile(e: React.FormEvent) {
    e.preventDefault();
    setUpdatingProfile(true);
    setSuccessMsg("");

    await logUserActivity(
      user.id,
      user.email,
      "profile_update",
      "Updated Display Name",
      `Display name set to: ${displayName}`,
    );

    await refreshProfile();
    setUpdatingProfile(false);
    setSuccessMsg("Profile information updated successfully!");

    const updatedActs = await getUserActivities(user.id);
    setActivities(updatedActs);
  }

  function getActivityIcon(type: UserActivity["type"]) {
    switch (type) {
      case "login":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "upload_photo":
        return <Camera className="w-4 h-4 text-amber-400" />;
      case "upload_video":
        return <Film className="w-4 h-4 text-cyan-400" />;
      case "inquiry":
        return <MessageSquare className="w-4 h-4 text-purple-400" />;
      case "profile_update":
        return <Settings className="w-4 h-4 text-blue-400" />;
      default:
        return <Activity className="w-4 h-4 text-primary" />;
    }
  }

  const avatarSrc = userProfile?.photoURL || user.user_metadata?.avatar_url;

  return (
    <div className="container-luxe py-12 max-w-6xl">
      {/* Profile Header Banner */}
      <div className="relative overflow-hidden edge-cut border border-border/80 bg-gradient-to-br from-card via-card/90 to-background p-8 mb-8 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            {/* User Avatar with live photo upload trigger */}
            <div className="relative group">
              <div className="w-20 h-20 rounded-full border-2 border-primary/60 bg-gradient-to-tr from-primary/20 to-card flex items-center justify-center text-primary font-bold text-3xl shadow-lg overflow-hidden">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={user.user_metadata?.display_name || "Avatar"}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>
                    {user.user_metadata?.display_name?.[0]?.toUpperCase() ||
                      user.email[0].toUpperCase()}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-primary-foreground shadow-md hover:scale-110 transition cursor-pointer"
                title="Upload new avatar photo"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
              />
            </div>

            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  {user.user_metadata?.display_name || user.email.split("@")[0]}
                </h1>
                {isSuperAdmin ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500/20 to-amber-600/30 text-amber-300 border border-amber-500/40 glow-gold">
                    <Shield className="w-3.5 h-3.5 text-amber-400" /> Super Admin
                  </span>
                ) : isStaff ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium uppercase bg-primary/20 text-primary border border-primary/30">
                    Staff Admin
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium uppercase bg-primary/10 text-primary border border-primary/30">
                    Client Partner
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                <span>{user.email}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Google Verified
                </span>
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground/80 mt-2">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Client ID: {user.id.substring(0, 12)}…
                </span>
                {userProfile?.createdAt && (
                  <span>Client since: {new Date(userProfile.createdAt).toLocaleDateString()}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {isStaff && (
              <Link
                to="/admin"
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 h-10 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-semibold text-xs uppercase tracking-wider glow-gold hover:opacity-90 transition"
              >
                <Shield className="w-4 h-4" /> Admin Console{" "}
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </Link>
            )}
            <button
              onClick={() => {
                signOut();
                navigate({ to: "/" });
              }}
              className="inline-flex items-center gap-2 px-4 h-10 edge-cut border border-border hover:border-destructive text-muted-foreground hover:text-destructive text-xs uppercase tracking-wider transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-border mb-8 gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab("media")}
          className={`pb-3 text-sm font-medium flex items-center gap-2 border-b-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === "media"
              ? "border-primary text-primary font-bold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <FolderKanban className="w-4 h-4" /> Project Media &amp; Assets ({mediaList.length})
        </button>
        <button
          onClick={() => setActiveTab("activity")}
          className={`pb-3 text-sm font-medium flex items-center gap-2 border-b-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === "activity"
              ? "border-primary text-primary font-bold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Activity className="w-4 h-4" /> Activity History ({activities.length})
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`pb-3 text-sm font-medium flex items-center gap-2 border-b-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === "settings"
              ? "border-primary text-primary font-bold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Settings className="w-4 h-4" /> Client Settings
        </button>
      </div>

      {/* TAB 1: Project Media Library */}
      {activeTab === "media" && (
        <div className="space-y-8">
          {/* Upload Widget */}
          <div className="edge-cut border border-border/80 bg-card p-6 md:p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/30 text-primary glow-gold">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold">Upload Project Media &amp; Demos</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Upload project screenshots, architecture wireframes, or demo recordings to your
                  private client workspace.
                </p>
              </div>
            </div>

            <form onSubmit={handleMediaUpload} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-6">
                {/* File Dropzone */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                    Media File (Images up to 20MB, Videos up to 100MB)
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-border/80 hover:border-primary/60 rounded-lg p-6 text-center cursor-pointer transition bg-background/50 hover:bg-background flex flex-col items-center justify-center min-h-[160px]"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />

                    {previewUrl ? (
                      <div className="relative w-full aspect-video max-h-36 rounded-md overflow-hidden bg-black/40 flex items-center justify-center border border-border/60">
                        {selectedFile?.type.startsWith("video/") ? (
                          <video
                            src={previewUrl}
                            className="w-full h-full object-contain"
                            autoPlay
                            muted
                            loop
                          />
                        ) : (
                          <img
                            src={previewUrl}
                            alt="Preview"
                            className="w-full h-full object-contain"
                          />
                        )}
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] bg-background/80 text-foreground font-mono">
                          {selectedFile?.name}
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-3 text-muted-foreground mb-2">
                          <ImageIcon className="w-6 h-6 text-primary" />
                          <span className="text-xs text-border">+</span>
                          <VideoIcon className="w-6 h-6 text-cyan-400" />
                        </div>
                        <p className="text-sm font-medium text-foreground">
                          Click to browse or drop project asset here
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Supports MP4, WebM, QuickTime MOV, JPG, PNG, WEBP
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Media Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">
                      Asset Title
                    </label>
                    <input
                      type="text"
                      required
                      value={mediaTitle}
                      onChange={(e) => setMediaTitle(e.target.value)}
                      placeholder="e.g. Dashboard Redesign Demo Clip"
                      className="w-full h-11 px-4 rounded-md bg-background border border-border focus:border-primary outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">
                      Notes / Milestone Description (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={mediaDesc}
                      onChange={(e) => setMediaDesc(e.target.value)}
                      placeholder="e.g. Milestone 2 user flow review, requested features, or UI notes..."
                      className="w-full p-3 rounded-md bg-background border border-border focus:border-primary outline-none text-sm resize-none"
                    />
                  </div>

                  {uploadingMedia && uploadProgress > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Uploading to project repository…</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={uploadingMedia || !selectedFile}
                    className="w-full h-11 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-semibold text-xs uppercase tracking-wider hover:opacity-90 glow-gold transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {uploadingMedia ? (
                      <span>Uploading Media…</span>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Upload Project Media</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Media Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" /> Your Project Assets (
                {mediaList.length})
              </h3>
              <span className="text-xs text-muted-foreground">
                Stored securely in your client repository
              </span>
            </div>

            {loadingMedia ? (
              <div className="p-12 text-center text-muted-foreground border border-border/50 rounded-lg">
                Loading your project media library…
              </div>
            ) : mediaList.length === 0 ? (
              <div className="p-12 text-center border border-border/50 edge-cut bg-card/40">
                <Film className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-60" />
                <p className="text-base font-semibold">No media uploaded yet</p>
                <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
                  Use the upload tool above to store mockups, screen recordings, and assets for your
                  web build.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediaList.map((item) => (
                  <div
                    key={item.id || item.createdAt}
                    className="edge-cut border border-border/70 bg-card overflow-hidden group hover:border-primary/60 transition shadow-md flex flex-col"
                  >
                    {/* Media Preview Container */}
                    <div className="relative aspect-video bg-black/60 overflow-hidden flex items-center justify-center">
                      {item.mediaType === "video" ? (
                        <>
                          <video
                            src={item.url}
                            className="w-full h-full object-cover"
                            preload="metadata"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition">
                            <button
                              onClick={() => setPreviewItem(item)}
                              className="p-3 rounded-full bg-primary/90 text-primary-foreground shadow-lg hover:scale-110 transition cursor-pointer"
                              title="Play Video"
                            >
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </button>
                          </div>
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/80 text-white flex items-center gap-1">
                            <VideoIcon className="w-3 h-3" /> Video Demo
                          </span>
                        </>
                      ) : (
                        <>
                          <img
                            src={item.url}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <button
                            onClick={() => setPreviewItem(item)}
                            className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer"
                          >
                            <span className="p-2 rounded-full bg-background/80 text-foreground">
                              <Eye className="w-4 h-4" />
                            </span>
                          </button>
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/80 text-white flex items-center gap-1">
                            <ImageIcon className="w-3 h-3" /> Image Asset
                          </span>
                        </>
                      )}

                      {/* Delete button */}
                      <button
                        onClick={() => handleDeleteMedia(item)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 hover:bg-destructive text-muted-foreground hover:text-destructive-foreground opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        title="Delete asset"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Meta info */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-sm line-clamp-1">{item.title}</h4>
                        {item.description && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground/70 pt-3 mt-3 border-t border-border/40">
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                        {item.fileSize && (
                          <span>{(item.fileSize / (1024 * 1024)).toFixed(1)} MB</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Activity History */}
      {activeTab === "activity" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-lg font-semibold">Your Project Activity History</h2>
            <span className="text-xs text-muted-foreground">Logged securely in Firestore</span>
          </div>

          {loadingActivities ? (
            <div className="p-8 text-center text-muted-foreground border border-border/50 rounded-lg">
              Loading activity history…
            </div>
          ) : activities.length === 0 ? (
            <div className="p-12 text-center border border-border/50 edge-cut bg-card/40">
              <Activity className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium">No activity recorded yet.</p>
              <p className="text-xs text-muted-foreground mt-1">
                Your sign-ins, project asset uploads, and service inquiries will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((act) => (
                <div
                  key={act.id || act.timestamp}
                  className="p-4 edge-cut border border-border/60 bg-card/60 hover:bg-card transition flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-full bg-secondary border border-border/80 mt-0.5">
                      {getActivityIcon(act.type)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">{act.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{act.description}</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-muted-foreground/70 whitespace-nowrap pt-1">
                    {new Date(act.timestamp).toLocaleString(undefined, {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Profile Settings */}
      {activeTab === "settings" && (
        <div className="max-w-xl edge-cut border border-border/80 bg-card p-6 md:p-8">
          <h2 className="font-display text-lg font-semibold mb-4">Client Portal Information</h2>
          {successMsg && (
            <div className="p-3 mb-4 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
              {successMsg}
            </div>
          )}
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Display Name
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="mt-1 w-full h-11 px-4 rounded-md bg-background border border-border focus:border-primary outline-none text-sm"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Google Email
              </label>
              <input
                type="email"
                disabled
                value={user.email}
                className="mt-1 w-full h-11 px-4 rounded-md bg-background/50 border border-border/50 text-muted-foreground text-sm cursor-not-allowed"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Portal Access Role
              </label>
              <div className="mt-1.5 flex gap-2 flex-wrap">
                {userProfile?.roles?.map((r) => (
                  <span
                    key={r}
                    className="px-2.5 py-1 text-xs uppercase tracking-wider rounded bg-secondary border border-border text-primary font-medium"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>
            <button
              disabled={updatingProfile}
              className="mt-4 px-6 h-11 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-semibold text-xs uppercase tracking-wider hover:opacity-90 glow-gold transition disabled:opacity-50 cursor-pointer"
            >
              {updatingProfile ? "Saving…" : "Save Changes"}
            </button>
          </form>
        </div>
      )}

      {/* Lightbox / Video Player Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-card border border-border/80 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex items-center justify-between border-b border-border/60">
              <h3 className="font-semibold text-base">{previewItem.title}</h3>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[70vh] bg-black flex items-center justify-center">
              {previewItem.mediaType === "video" ? (
                <video
                  src={previewItem.url}
                  controls
                  autoPlay
                  className="w-full max-h-[70vh] object-contain"
                />
              ) : (
                <img
                  src={previewItem.url}
                  alt={previewItem.title}
                  className="w-full max-h-[70vh] object-contain"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes("/assets/brand/abdi-xcode-banner.png")) {
                      target.src = "/assets/brand/abdi-xcode-banner.png";
                    }
                  }}
                />
              )}
            </div>

            {previewItem.description && (
              <div className="p-4 border-t border-border/60 bg-background/50">
                <p className="text-xs text-muted-foreground">{previewItem.description}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
