export type PlatformStat = {
  label: string;
  value: string;
  trend: string;
  helper: string;
};

export type PlatformActivity = {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  clinic: string;
  activity: string;
  module: string;
  severity: "Info" | "Warning" | "Critical";
  status: "Success" | "Pending" | "Failed";
  details: string;
};
