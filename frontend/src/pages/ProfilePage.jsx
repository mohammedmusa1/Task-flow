import { useCallback, useEffect, useState } from "react";
import { Calendar, CheckCircle2, KeyRound, Mail, Save, Shield } from "lucide-react";
import { userService } from "../services/userService";
import { extractErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { AVATAR_PALETTE } from "../utils/constants";
import { formatDate, getInitials } from "../utils/formatters";
import { validatePassword } from "../utils/validators";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorState from "../components/common/ErrorState";

export default function ProfilePage() {
  const { setUser } = useAuth();
  const { notify } = useNotifications();

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [profileForm, setProfileForm] = useState({
    name: "",
    jobTitle: "",
    department: "",
    bio: "",
    avatarColor: AVATAR_PALETTE[0],
  });
  const [profileSaving, setProfileSaving] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordSaving, setPasswordSaving] = useState(false);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await userService.getProfile();
      setProfileData(data);
      setUser(data.user);
      setProfileForm({
        name: data.user.name || "",
        jobTitle: data.user.jobTitle || "",
        department: data.user.department || "",
        bio: data.user.bio || "",
        avatarColor: data.user.avatarColor || AVATAR_PALETTE[0],
      });
    } catch (err) {
      setError(extractErrorMessage(err, "Failed to load profile"));
    } finally {
      setLoading(false);
    }
  }, [setUser]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleProfileSave = async (event) => {
    event.preventDefault();
    if (!profileForm.name.trim() || profileForm.name.trim().length < 2) {
      notify.error("Validation error", "Name must be at least 2 characters.");
      return;
    }

    setProfileSaving(true);
    try {
      const updatedUser = await userService.updateProfile({
        name: profileForm.name.trim(),
        jobTitle: profileForm.jobTitle.trim(),
        department: profileForm.department.trim(),
        bio: profileForm.bio.trim(),
        avatarColor: profileForm.avatarColor,
      });
      setUser(updatedUser);
      setProfileData((prev) => (prev ? { ...prev, user: updatedUser } : prev));
      notify.success("Profile updated", "Your account details have been saved.");
    } catch (err) {
      notify.error("Update failed", extractErrorMessage(err));
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordSave = async (event) => {
    event.preventDefault();
    const errs = {};
    if (!passwordForm.currentPassword) {
      errs.currentPassword = "Current password is required";
    }
    const newPassErr = validatePassword(passwordForm.newPassword, {
      requireComplexity: true,
    });
    if (newPassErr) errs.newPassword = newPassErr;
    if (passwordForm.confirmPassword !== passwordForm.newPassword) {
      errs.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(errs).length > 0) {
      setPasswordErrors(errs);
      return;
    }

    setPasswordSaving(true);
    setPasswordErrors({});
    try {
      await userService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      notify.success("Password changed", "Your password was updated securely.");
    } catch (err) {
      notify.error(
        "Password update failed",
        extractErrorMessage(err, "Could not update password")
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading account profile..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadProfile} />;
  }

  const accountUser = profileData?.user;
  const accountStats = profileData?.accountStats || {};

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Profile & Account Settings
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          View your workspace identity, update personal details, and manage your password.
        </p>
      </div>

      {/* Account overview card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-sm"
              style={{ backgroundColor: profileForm.avatarColor }}
            >
              {getInitials(profileForm.name || accountUser?.name)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {accountUser?.name}
              </h3>
              <p className="text-sm text-slate-500">
                {accountUser?.jobTitle || "Member"} &middot;{" "}
                {accountUser?.department || "Engineering"}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  {accountUser?.email}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Joined {formatDate(accountUser?.createdAt)}
                </span>
                <span className="inline-flex items-center gap-1 capitalize">
                  <Shield className="h-3.5 w-3.5 text-indigo-500" />
                  {accountUser?.role || "member"}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-center sm:min-w-[260px]">
            <div>
              <p className="text-lg font-bold text-slate-900">
                {accountStats.totalTasks ?? 0}
              </p>
              <p className="text-[11px] font-medium text-slate-500">Tasks</p>
            </div>
            <div>
              <p className="text-lg font-bold text-emerald-600">
                {accountStats.completedTasks ?? 0}
              </p>
              <p className="text-[11px] font-medium text-slate-500">Completed</p>
            </div>
            <div>
              <p className="text-lg font-bold text-indigo-600">
                {accountStats.completionRate ?? 0}%
              </p>
              <p className="text-[11px] font-medium text-slate-500">Rate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Edit Profile Form */}
        <form
          onSubmit={handleProfileSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-7"
        >
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-semibold text-slate-900">
              Personal Information
            </h3>
            <p className="text-xs text-slate-500">
              Update your display name, role, and avatar color.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="prof-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                disabled
                value={accountUser?.email || ""}
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="prof-title"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Job Title
              </label>
              <input
                id="prof-title"
                type="text"
                value={profileForm.jobTitle}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, jobTitle: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="prof-dept"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Department
              </label>
              <input
                id="prof-dept"
                type="text"
                value={profileForm.department}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, department: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prof-bio"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Bio
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={profileForm.bio}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, bio: e.target.value }))
              }
              placeholder="Briefly describe your focus areas..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Avatar Accent Color
            </span>
            <div className="flex flex-wrap gap-2.5">
              {AVATAR_PALETTE.map((color) => {
                const selected = profileForm.avatarColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Select color ${color}`}
                    onClick={() =>
                      setProfileForm((p) => ({ ...p, avatarColor: color }))
                    }
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform ${
                      selected ? "scale-110 ring-2 ring-slate-900 ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {selected && (
                      <CheckCircle2 className="h-4 w-4 text-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" loading={profileSaving}>
              <Save className="h-4 w-4" />
              Save Profile
            </Button>
          </div>
        </form>

        {/* Change Password Form */}
        <form
          onSubmit={handlePasswordSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-5"
        >
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-semibold text-slate-900">
              Change Password
            </h3>
            <p className="text-xs text-slate-500">
              Use at least 8 characters with letters and numbers.
            </p>
          </div>

          <div>
            <label
              htmlFor="pw-current"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Current Password
            </label>
            <input
              id="pw-current"
              type="password"
              autoComplete="current-password"
              value={passwordForm.currentPassword}
              onChange={(e) => {
                setPasswordForm((p) => ({
                  ...p,
                  currentPassword: e.target.value,
                }));
                if (passwordErrors.currentPassword) {
                  setPasswordErrors((p) => ({ ...p, currentPassword: "" }));
                }
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {passwordErrors.currentPassword && (
              <p className="mt-1 text-xs text-rose-600">
                {passwordErrors.currentPassword}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pw-new"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              New Password
            </label>
            <input
              id="pw-new"
              type="password"
              autoComplete="new-password"
              value={passwordForm.newPassword}
              onChange={(e) => {
                setPasswordForm((p) => ({ ...p, newPassword: e.target.value }));
                if (passwordErrors.newPassword) {
                  setPasswordErrors((p) => ({ ...p, newPassword: "" }));
                }
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {passwordErrors.newPassword && (
              <p className="mt-1 text-xs text-rose-600">
                {passwordErrors.newPassword}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pw-confirm"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Confirm New Password
            </label>
            <input
              id="pw-confirm"
              type="password"
              autoComplete="new-password"
              value={passwordForm.confirmPassword}
              onChange={(e) => {
                setPasswordForm((p) => ({
                  ...p,
                  confirmPassword: e.target.value,
                }));
                if (passwordErrors.confirmPassword) {
                  setPasswordErrors((p) => ({ ...p, confirmPassword: "" }));
                }
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {passwordErrors.confirmPassword && (
              <p className="mt-1 text-xs text-rose-600">
                {passwordErrors.confirmPassword}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="secondary" loading={passwordSaving}>
              <KeyRound className="h-4 w-4" />
              Update Password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
