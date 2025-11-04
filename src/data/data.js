import { mockMembers } from "@/data/mockData";

export const getMonthlyJoined = async () => {
  return { members: mockMembers.filter(m => m.status === "Active") };
};

export const threeDayExpire = async () => {
  return { members: mockMembers.slice(0, 1) }; // ví dụ thôi
};

export const fourToSevenDaysExpire = async () => {
  return { members: mockMembers.slice(1, 2) };
};

export const expired = async () => {
  return { members: mockMembers.filter(m => m.status === "Inactive") };
};

export const inActiveMembers = async () => {
  return { members: mockMembers.filter(m => m.status === "Inactive") };
};
